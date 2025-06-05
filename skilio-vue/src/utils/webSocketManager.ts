import { ref } from 'vue'

interface WebSocketMessage {
  toUserId: number | string
  fromUserId?: number | string
  content: string
  status?: string
  timestamp?: number
}

class WebSocketManager {
  private socket: WebSocket | null = null
  private userId: string | null = null
  private baseUrl: string
  private reconnectAttempts: number = 0
  private maxReconnectAttempts: number = 5
  private reconnectDelay: number = 3000
  private reconnectTimer: number | null = null
  private messageListeners: ((message: WebSocketMessage) => void)[] = []
  private statusListeners: ((status: 'connected' | 'disconnected' | 'error') => void)[] = []
  private pendingMessages: WebSocketMessage[] = []
  private connecting: boolean = false

  constructor(baseUrl: string = 'ws://localhost:8080') {
    this.baseUrl = baseUrl
  }

  /**
   * 连接WebSocket服务器
   * @param userId 用户ID
   * @returns Promise<boolean> 连接成功返回true，否则返回false
   */
  connect(userId: string): Promise<boolean> {
    if (!userId) {
      console.error('WebSocket连接失败：用户ID不能为空')
      return Promise.reject(new Error('用户ID不能为空'))
    }

    // 如果已经连接且用户ID相同，直接返回成功
    if (this.isConnected() && this.userId === userId) {
      return Promise.resolve(true)
    }

    // 如果已经在连接中，返回
    if (this.connecting) {
      return Promise.reject(new Error('WebSocket正在连接中'))
    }

    // 标记为连接中
    this.connecting = true

    // 如果已经有连接，先断开
    if (this.socket) {
      this.disconnect()
    }

    // 保存用户ID
    this.userId = userId

    // 构建WebSocket URL
    const wsUrl = `${this.baseUrl}/webSocket/${userId}`

    return new Promise((resolve, reject) => {
      try {
        console.log(`尝试WebSocket连接：${wsUrl}`)
        this.socket = new WebSocket(wsUrl)

        // 连接成功
        this.socket.onopen = () => {
          console.log('WebSocket连接成功')
          this.reconnectAttempts = 0
          this.connecting = false
          this.notifyStatusChange('connected')

          // 发送等待中的消息
          this.sendPendingMessages()

          resolve(true)
        }

        // 接收消息
        this.socket.onmessage = (event) => {
          try {
            console.log('收到WebSocket消息:', event.data)
            let messageData: WebSocketMessage = {
              toUserId: '',
              content: ''
            }

            // 首先尝试将消息作为纯文本内容处理
            const messageContent = event.data;

            try {
              // 尝试解析JSON
              const data = JSON.parse(event.data)

              // 处理新的消息格式
              if (typeof data === 'object') {
                // 如果消息中有content字段且是对象，尝试解析
                if (data.content && typeof data.content === 'string' && data.content.startsWith('{')) {
                  try {
                    const contentObj = JSON.parse(data.content)
                    if (contentObj.toUserId && contentObj.content) {
                      // 新格式的消息，内容嵌套在content字段内
                      messageData = {
                        toUserId: contentObj.toUserId,
                        content: contentObj.content,
                        fromUserId: data.fromUserId
                      }
                    } else {
                      // 无法识别的格式，保持原样
                      messageData = data
                    }
                  } catch (e) {
                    // 解析内部content失败，保持原样
                    messageData = data
                  }
                } else {
                  // 常规消息格式
                  messageData = data
                }
              } else {
                // 非对象格式，可能是直接的文本消息
                messageData = {
                  content: messageContent,
                  toUserId: this.userId || '',
                  fromUserId: 'unknown'
                }
              }
            } catch (e) {
              // 解析JSON失败，说明是纯文本消息
              console.log('收到纯文本消息:', messageContent)
              messageData = {
                content: messageContent,
                toUserId: this.userId || '',
                fromUserId: 'unknown'
              }
            }

            // 通知消息监听器
            this.notifyMessageListeners(messageData)
          } catch (error) {
            console.error('处理WebSocket消息时发生错误:', error)
          }
        }

        // 连接关闭
        this.socket.onclose = (event) => {
          console.log('WebSocket连接关闭:', event.code, event.reason)
          this.socket = null
          this.connecting = false
          this.notifyStatusChange('disconnected')

          // 尝试重连（如果不是主动关闭）
          if (this.userId && this.reconnectAttempts < this.maxReconnectAttempts && event.code !== 1000) {
            this.scheduleReconnect()
          }
        }

        // 连接错误
        this.socket.onerror = (error) => {
          console.error('WebSocket连接错误:', error)
          this.connecting = false
          this.notifyStatusChange('error')
          reject(new Error('WebSocket连接错误'))
        }
      } catch (error) {
        console.error('创建WebSocket连接时发生错误:', error)
        this.connecting = false
        reject(error)
      }
    })
  }

  /**
   * 断开WebSocket连接
   */
  disconnect(): void {
    if (this.socket) {
      try {
        // 取消所有重连计时器
        if (this.reconnectTimer !== null) {
          window.clearTimeout(this.reconnectTimer)
          this.reconnectTimer = null
        }

        // 正常关闭连接
        this.socket.close(1000, '用户主动断开连接')
        this.socket = null
        this.userId = null
        this.connecting = false
        console.log('WebSocket连接已断开')
      } catch (error) {
        console.error('断开WebSocket连接时发生错误:', error)
      }
    }
  }

  /**
   * 发送消息
   * @param message 消息内容
   * @returns Promise<boolean> 发送成功返回true，否则返回false
   */
  sendMessage(message: WebSocketMessage): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
        reject(new Error('WebSocket未连接'));
        return;
      }

      try {
        // 发送消息
        this.socket.send(message.content);
        console.log('WebSocket消息已发送:', message);
        resolve(true);
      } catch (error) {
        console.error('发送WebSocket消息失败:', error);
        reject(error);
      }
    });
  }

  /**
   * 检查WebSocket是否已连接
   * @returns boolean
   */
  isConnected(): boolean {
    return this.socket !== null && this.socket.readyState === WebSocket.OPEN
  }

  /**
   * 添加消息监听器
   * @param listener 监听器函数
   */
  addMessageListener(listener: (message: WebSocketMessage) => void): void {
    if (!this.messageListeners.includes(listener)) {
      this.messageListeners.push(listener)
    }
  }

  /**
   * 移除消息监听器
   * @param listener 监听器函数
   */
  removeMessageListener(listener: (message: WebSocketMessage) => void): void {
    const index = this.messageListeners.indexOf(listener)
    if (index !== -1) {
      this.messageListeners.splice(index, 1)
    }
  }

  /**
   * 添加状态监听器
   * @param listener 监听器函数
   */
  addStatusListener(listener: (status: 'connected' | 'disconnected' | 'error') => void): void {
    if (!this.statusListeners.includes(listener)) {
      this.statusListeners.push(listener)
    }
  }

  /**
   * 移除状态监听器
   * @param listener 监听器函数
   */
  removeStatusListener(listener: (status: 'connected' | 'disconnected' | 'error') => void): void {
    const index = this.statusListeners.indexOf(listener)
    if (index !== -1) {
      this.statusListeners.splice(index, 1)
    }
  }

  /**
   * 安排重新连接
   * @private
   */
  private scheduleReconnect(): void {
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer)
    }

    this.reconnectAttempts++
    const delay = this.reconnectDelay * Math.pow(1.5, this.reconnectAttempts - 1)
    console.log(`WebSocket计划在${delay}ms后重新连接，尝试次数：${this.reconnectAttempts}/${this.maxReconnectAttempts}`)

    this.reconnectTimer = window.setTimeout(() => {
      if (this.userId) {
        console.log(`WebSocket正在重新连接...`)
        this.connect(this.userId).catch(error => {
          console.error('WebSocket重新连接失败:', error)
        })
      }
    }, delay)
  }

  /**
   * 发送等待中的消息
   * @private
   */
  private sendPendingMessages(): void {
    if (this.pendingMessages.length > 0 && this.isConnected()) {
      console.log(`发送${this.pendingMessages.length}条等待中的消息`)

      // 复制并清空等待队列
      const messagesToSend = [...this.pendingMessages]
      this.pendingMessages = []

      // 逐个发送消息
      messagesToSend.forEach(message => {
        this.sendMessage(message).catch(error => {
          console.error('发送等待消息失败:', error)
          // 如果发送失败，重新添加到队列
          this.pendingMessages.push(message)
        })
      })
    }
  }

  /**
   * 通知所有消息监听器
   * @param message 消息内容
   * @private
   */
  private notifyMessageListeners(message: WebSocketMessage): void {
    this.messageListeners.forEach(listener => {
      try {
        listener(message)
      } catch (error) {
        console.error('调用WebSocket消息监听器时发生错误:', error)
      }
    })
  }

  /**
   * 通知所有状态监听器
   * @param status 连接状态
   * @private
   */
  private notifyStatusChange(status: 'connected' | 'disconnected' | 'error'): void {
    this.statusListeners.forEach(listener => {
      try {
        listener(status)
      } catch (error) {
        console.error('调用WebSocket状态监听器时发生错误:', error)
      }
    })
  }

  /**
   * 处理接收到的WebSocket消息
   * @param event WebSocket消息事件
   */
  private handleMessage(event: MessageEvent) {
    try {
      const data = JSON.parse(event.data);
      console.log('收到WebSocket消息:', data);

      // 通知所有监听器
      this.messageListeners.forEach(listener => {
        try {
          listener(data);
        } catch (error) {
          console.error('消息监听器处理失败:', error);
        }
      });
    } catch (error) {
      console.warn('WebSocket消息解析失败，尝试作为纯文本处理:', event.data);
      // 如果JSON解析失败，将消息作为纯文本处理
      this.messageListeners.forEach(listener => {
        try {
          listener({
            type: 'chat',
            content: event.data,
            timestamp: Date.now()
          });
        } catch (error) {
          console.error('消息监听器处理失败:', error);
        }
      });
    }
  }

  /**
   * 清理所有资源
   */
  cleanup(): void {
    // 清理重连定时器
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }

    // 关闭WebSocket连接
    if (this.socket) {
      this.socket.close(1000, 'Cleanup')
      this.socket = null
    }

    // 清理所有监听器
    this.messageListeners = []
    this.statusListeners = []
    this.pendingMessages = []

    // 重置状态
    this.connecting = false
    this.reconnectAttempts = 0
    this.userId = null
  }
}

// 创建单例实例
const webSocketManager = new WebSocketManager()

// 创建响应式连接状态
const wsConnected = ref(false)
webSocketManager.addStatusListener((status) => {
  wsConnected.value = status === 'connected'
})

export {
  webSocketManager,
  wsConnected,
  type WebSocketMessage
} 