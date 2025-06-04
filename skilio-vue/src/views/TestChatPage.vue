<template>
  <div class="test-chat-container">
    <h1 class="page-title">WebSocket 聊天测试</h1>

    <div class="chat-test-content">
      <!-- 用户1 -->
      <div class="user-panel">
        <div class="user-header">
          <h2>用户1</h2>
          <div class="status" :class="{ connected: user1Connected, disconnected: !user1Connected }">
            {{ user1Connected ? '已连接' : '未连接' }}
          </div>
        </div>

        <div class="user-input-area">
          <div class="user-id-input">
            <el-input v-model="user1Id" placeholder="输入用户ID" class="id-input" />
            <el-button type="primary" @click="connectUser(1)" :disabled="user1Connected">连接</el-button>
            <el-button type="danger" @click="disconnectUser(1)" :disabled="!user1Connected">断开</el-button>
          </div>

          <div class="message-input">
            <el-input v-model="user1Message" placeholder="输入消息内容" class="message-input-field"
              :disabled="!user1Connected" @keyup.enter="sendMessage(1)" />
            <el-button type="primary" @click="sendMessage(1)" :disabled="!user1Connected || !user1Message.trim()">
              发送
            </el-button>
          </div>
        </div>

        <div class="chat-log" ref="user1ChatLog">
          <div v-for="(msg, index) in user1Messages" :key="`user1-${index}`" :class="['message', msg.type]">
            {{ msg.content }}
          </div>
        </div>
      </div>

      <!-- 用户2 -->
      <div class="user-panel">
        <div class="user-header">
          <h2>用户2</h2>
          <div class="status" :class="{ connected: user2Connected, disconnected: !user2Connected }">
            {{ user2Connected ? '已连接' : '未连接' }}
          </div>
        </div>

        <div class="user-input-area">
          <div class="user-id-input">
            <el-input v-model="user2Id" placeholder="输入用户ID" class="id-input" />
            <el-button type="primary" @click="connectUser(2)" :disabled="user2Connected">连接</el-button>
            <el-button type="danger" @click="disconnectUser(2)" :disabled="!user2Connected">断开</el-button>
          </div>

          <div class="message-input">
            <el-input v-model="user2Message" placeholder="输入消息内容" class="message-input-field"
              :disabled="!user2Connected" @keyup.enter="sendMessage(2)" />
            <el-button type="primary" @click="sendMessage(2)" :disabled="!user2Connected || !user2Message.trim()">
              发送
            </el-button>
          </div>
        </div>

        <div class="chat-log" ref="user2ChatLog">
          <div v-for="(msg, index) in user2Messages" :key="`user2-${index}`" :class="['message', msg.type]">
            {{ msg.content }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'

// 用户数据
const user1Id = ref('')
const user2Id = ref('')
const user1Message = ref('')
const user2Message = ref('')
const user1Connected = ref(false)
const user2Connected = ref(false)
const user1Socket = ref<WebSocket | null>(null)
const user2Socket = ref<WebSocket | null>(null)
const user1ChatLog = ref<HTMLElement | null>(null)
const user2ChatLog = ref<HTMLElement | null>(null)

// 消息记录
interface ChatMessage {
  content: string
  type: 'sent' | 'received' | 'system'
}

const user1Messages = ref<ChatMessage[]>([])
const user2Messages = ref<ChatMessage[]>([])

// WebSocket服务器URL
const wsBaseUrl = 'ws://localhost:8080/webSocket'

// 连接用户
const connectUser = (userNum: number) => {
  const userId = userNum === 1 ? user1Id.value : user2Id.value

  if (!userId.trim()) {
    ElMessage.warning(`请输入用户${userNum}的ID`)
    return
  }

  // 构建WebSocket URL
  const wsUrl = `${wsBaseUrl}/${userId}`

  // 添加系统消息
  addMessage(userNum, `尝试连接: ${wsUrl}`, 'system')

  try {
    // 创建WebSocket连接
    const socket = new WebSocket(wsUrl)

    // 保存Socket引用
    if (userNum === 1) {
      user1Socket.value = socket
    } else {
      user2Socket.value = socket
    }

    // 连接打开时
    socket.onopen = () => {
      if (userNum === 1) {
        user1Connected.value = true
      } else {
        user2Connected.value = true
      }
      addMessage(userNum, '已连接到WebSocket服务器', 'system')
    }

    // 接收消息时
    socket.onmessage = (event) => {
      console.log(`用户${userNum}收到消息:`, event.data)
      addMessage(userNum, `收到原始消息: ${event.data}`, 'system')

      try {
        // 尝试解析JSON
        const data = JSON.parse(event.data)
        console.log(`用户${userNum}解析的消息数据:`, data)

        if (data.status === "processed") {
          // 服务器处理确认消息
          addMessage(userNum, `服务器确认: ${JSON.stringify(data)}`, 'system')
        } else if (data.fromUserId) {
          // 来自其他用户的消息
          const fromUserId = data.fromUserId

          // 尝试解析content字段是否包含JSON
          let content = data.content
          try {
            // 检查content是否是字符串形式的JSON
            if (typeof content === 'string' && content.startsWith('{') && content.endsWith('}')) {
              const contentObj = JSON.parse(content)
              if (contentObj.content) {
                content = contentObj.content
              }
            }
          } catch (e) {
            console.error('解析content字段失败:', e)
          }

          addMessage(userNum, `${fromUserId} 说: ${content}`, 'received')
        } else if (data.toUserId) {
          // 可能是转发的原始消息
          let content = data.content

          // 尝试获取真正的消息内容
          try {
            if (typeof content === 'string' && content.startsWith('{') && content.endsWith('}')) {
              const contentObj = JSON.parse(content)
              if (contentObj.content) {
                content = contentObj.content
              }
            }
          } catch (e) {
            console.error('解析content字段失败:', e)
          }

          addMessage(userNum, `消息发送成功: ${content}`, 'system')
        } else {
          // 其他JSON消息
          addMessage(userNum, `收到其他消息: ${JSON.stringify(data)}`, 'system')
        }
      } catch (e) {
        // 非JSON格式
        console.error(`用户${userNum}消息解析错误:`, e)
        addMessage(userNum, `收到非JSON消息: ${event.data}`, 'received')
      }
    }

    // 连接关闭时
    socket.onclose = () => {
      if (userNum === 1) {
        user1Connected.value = false
        user1Socket.value = null
      } else {
        user2Connected.value = false
        user2Socket.value = null
      }
      addMessage(userNum, '已断开与WebSocket服务器的连接', 'system')
    }

    // 连接错误时
    socket.onerror = (error) => {
      if (userNum === 1) {
        user1Connected.value = false
      } else {
        user2Connected.value = false
      }
      addMessage(userNum, 'WebSocket连接错误', 'system')
      console.error(`用户${userNum} WebSocket错误:`, error)
    }
  } catch (error) {
    console.error(`创建用户${userNum}的WebSocket连接失败:`, error)
    addMessage(userNum, `创建WebSocket连接失败: ${error instanceof Error ? error.message : String(error)}`, 'system')
  }
}

// 断开连接
const disconnectUser = (userNum: number) => {
  const socket = userNum === 1 ? user1Socket.value : user2Socket.value
  if (socket) {
    socket.close()
    addMessage(userNum, '手动断开连接', 'system')
  }
}

// 发送消息
const sendMessage = (fromUserNum: number) => {
  const fromSocket = fromUserNum === 1 ? user1Socket.value : user2Socket.value
  const toUserNum = fromUserNum === 1 ? 2 : 1
  const toUserId = fromUserNum === 1 ? user2Id.value : user1Id.value
  const messageInput = fromUserNum === 1 ? user1Message : user2Message
  const messageContent = messageInput.value.trim()

  if (!fromSocket || fromSocket.readyState !== WebSocket.OPEN) {
    ElMessage.warning('WebSocket未连接')
    return
  }

  if (!messageContent) {
    ElMessage.warning('请输入消息内容')
    return
  }

  if (!toUserId.trim()) {
    ElMessage.warning(`请输入接收者(用户${toUserNum})的ID`)
    return
  }

  // 直接发送消息内容，不再使用JSON格式
  console.log(`用户${fromUserNum}发送消息:`, messageContent)

  try {
    fromSocket.send(messageContent)
    addMessage(fromUserNum, messageContent, 'sent')
    messageInput.value = ''
  } catch (e) {
    console.error(`用户${fromUserNum}发送消息错误:`, e)
    ElMessage.error(`发送消息失败: ${e instanceof Error ? e.message : String(e)}`)
  }
}

// 添加消息到聊天记录
const addMessage = (userNum: number, message: string, type: 'sent' | 'received' | 'system') => {
  const messages = userNum === 1 ? user1Messages : user2Messages
  const chatLog = userNum === 1 ? user1ChatLog : user2ChatLog

  // 添加时间戳
  const now = new Date()
  const timestamp = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`

  // 根据消息类型格式化
  let formattedMessage = ''
  if (type === 'system') {
    formattedMessage = `[${timestamp}] ${message}`
  } else if (type === 'sent') {
    formattedMessage = `${message} [${timestamp}]`
  } else {
    formattedMessage = `[${timestamp}] ${message}`
  }

  // 添加到消息列表
  messages.value.push({
    content: formattedMessage,
    type
  })

  // 滚动到底部
  nextTick(() => {
    if (chatLog.value) {
      chatLog.value.scrollTop = chatLog.value.scrollHeight
    }
  })
}

// 组件卸载时清理WebSocket连接
onUnmounted(() => {
  if (user1Socket.value) {
    user1Socket.value.close()
  }
  if (user2Socket.value) {
    user2Socket.value.close()
  }
})
</script>

<style scoped>
.test-chat-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  text-align: center;
  margin-bottom: 30px;
}

.chat-test-content {
  display: flex;
  gap: 20px;
}

.user-panel {
  flex: 1;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  height: 80vh;
}

.user-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  border-bottom: 1px solid #dcdfe6;
  background-color: #f5f7fa;
}

.user-header h2 {
  margin: 0;
}

.status {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 14px;
}

.status.connected {
  background-color: #67c23a;
  color: white;
}

.status.disconnected {
  background-color: #f56c6c;
  color: white;
}

.user-input-area {
  padding: 15px;
  border-bottom: 1px solid #dcdfe6;
}

.user-id-input {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.id-input {
  flex: 1;
}

.message-input {
  display: flex;
  gap: 10px;
}

.message-input-field {
  flex: 1;
}

.chat-log {
  flex: 1;
  padding: 15px;
  overflow-y: auto;
  background-color: #f9f9f9;
}

.message {
  margin-bottom: 10px;
  padding: 8px 12px;
  border-radius: 4px;
  max-width: 80%;
  word-break: break-word;
}

.message.sent {
  background-color: #ecf5ff;
  margin-left: auto;
  text-align: right;
}

.message.received {
  background-color: white;
  margin-right: auto;
  border-left: 3px solid #409eff;
}

.message.system {
  background-color: #f4f4f5;
  color: #909399;
  font-size: 12px;
  width: 100%;
  max-width: 100%;
}

@media (max-width: 768px) {
  .chat-test-content {
    flex-direction: column;
  }

  .user-panel {
    height: 50vh;
  }
}
</style>