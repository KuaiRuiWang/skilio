// 单例WebSocket客户端
let instance = null;

class WebSocketClient {
  constructor(options = {}) {
    // 如果已经有实例，直接返回
    if (instance) {
      console.log('WebSocket实例已存在，返回现有实例');
      return instance;
    }
    
    this.url = options.url || '';
    this.protocols = options.protocols || [];
    this.header = this.getAuthHeader(options.header || {});
    this.reconnectInterval = options.reconnectInterval || 5000; // 重连间隔时间
    this.maxReconnectAttempts = options.maxReconnectAttempts || 5; // 最大重连次数
    this.reconnectAttempts = 0;
    this.socketTask = null;
    this.isConnected = false;
    this.messageQueue = [];
    this.callbacks = {
      onOpen: [],
      onClose: [],
      onError: [],
      onMessage: []
    };
    
    // 将当前实例保存为单例
    instance = this;
  }

  // 静态方法，获取实例
  static getInstance(options = {}) {
    if (!instance) {
      instance = new WebSocketClient(options);
    } else if (options.url && options.url !== instance.url) {
      // 如果URL变化，关闭旧连接并创建新连接
      console.log('WebSocket URL变化，重新创建连接');
      instance.close();
      instance.url = options.url;
      instance.connect();
    }
    return instance;
  }

  // 获取带认证信息的请求头
  getAuthHeader(header = {}) {
    try {
      // 从本地存储中获取 token
      const token = uni.getStorageSync('token');
      if (token) {
        // 添加 token 到请求头
        return {
          ...header,
          'Authorization': `Bearer ${token}`
        };
      }
    } catch (e) {
      console.error('获取token失败:', e);
    }
    return header;
  }

  // 连接 WebSocket
  connect() {
    if (this.socketTask) {
      console.log('WebSocket已连接，避免重复连接');
      return;
    }

    // 重新获取带有最新token的请求头
    this.header = this.getAuthHeader(this.header);
    console.log('正在连接WebSocket:', this.url);
    console.log('WebSocket请求头:', this.header);
    
    this.socketTask = uni.connectSocket({
      url: this.url,
      protocols: this.protocols,
      header: this.header,
      success: () => {
        console.log('WebSocket 连接成功');
      },
      fail: (err) => {
        console.error('WebSocket 连接失败', err);
        this.handleError(err);
      }
    });

    this.bindEvents();
  }

  // 绑定事件
  bindEvents() {
    this.socketTask.onOpen(() => {
      console.log('WebSocket 已连接');
      this.isConnected = true;
      this.reconnectAttempts = 0;
      this.flushMessageQueue();
      this.callbacks.onOpen.forEach(callback => callback());
    });

    this.socketTask.onClose((res) => {
      console.log('WebSocket 已关闭', res);
      this.isConnected = false;
      this.socketTask = null;
      this.handleClose();
    });

    this.socketTask.onError((err) => {
      console.error('WebSocket 错误', err);
      this.handleError(err);
    });

    this.socketTask.onMessage((res) => {
      console.log('收到WebSocket消息:', res.data);
      if (typeof res.data === 'string') {
        console.log('消息类型: string');
        console.log('消息内容:', res.data);
      } else {
        console.log('消息类型:', typeof res.data);
        console.log('消息内容:', JSON.stringify(res.data));
      }
      this.callbacks.onMessage.forEach(callback => callback(res.data));
    });
  }

  // 发送消息
  send(data) {
    if (!this.isConnected) {
      this.messageQueue.push(data);
      return;
    }

    this.socketTask.send({
      data: data,
      success: () => {
        console.log('消息发送成功');
      },
      fail: (err) => {
        console.error('消息发送失败', err);
        this.handleError(err);
      }
    });
  }

  // 关闭连接
  close() {
    if (this.socketTask) {
      this.socketTask.close({
        success: () => {
          console.log('WebSocket 已关闭');
        },
        fail: (err) => {
          console.error('WebSocket 关闭失败', err);
        }
      });
      this.socketTask = null;
    }
    this.isConnected = false;
  }

  // 处理错误
  handleError(err) {
    console.error('WebSocket错误详情:', err);
    this.callbacks.onError.forEach(callback => callback(err));
    this.reconnect();
  }

  // 处理关闭
  handleClose() {
    this.callbacks.onClose.forEach(callback => callback());
    this.reconnect();
  }

  // 重连
  reconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`尝试重新连接 (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval);
    } else {
      console.error('达到最大重连次数，停止重连');
      this.callbacks.onError.forEach(callback => callback(new Error('达到最大重连次数')));
    }
  }

  // 清空消息队列
  flushMessageQueue() {
    while (this.messageQueue.length > 0) {
      const message = this.messageQueue.shift();
      this.send(message);
    }
  }

  // 注册回调函数
  onOpen(callback) {
    this.callbacks.onOpen.push(callback);
    // 如果已经连接，直接执行回调
    if (this.isConnected) {
      callback();
    }
    return this;
  }

  onClose(callback) {
    this.callbacks.onClose.push(callback);
    return this;
  }

  onError(callback) {
    this.callbacks.onError.push(callback);
    return this;
  }

  onMessage(callback) {
    this.callbacks.onMessage.push(callback);
    return this;
  }
  
  // 检查连接状态
  connectionStatus() {
    return {
      isConnected: this.isConnected,
      attempts: this.reconnectAttempts,
      maxAttempts: this.maxReconnectAttempts
    };
  }
  
  // 重置回调
  resetCallbacks() {
    this.callbacks = {
      onOpen: [],
      onClose: [],
      onError: [],
      onMessage: []
    };
    return this;
  }
}

export default WebSocketClient; 