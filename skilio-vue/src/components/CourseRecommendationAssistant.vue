<template>
  <div class="floating-chat-window" 
       :style="{ left: position.x + 'px', top: position.y + 'px' }"
       @click.stop>
    <!-- 可拖拽的头部 -->
    <div class="chat-header" 
         @mousedown="startDrag"
         @touchstart="startDrag">
      <div class="header-content">
        <div class="assistant-info">
          <div class="assistant-avatar">🤖</div>
          <div class="assistant-details">
            <h3>Skilio 智能学习助手</h3>
            <p>专业的技能学习和课程推荐专家</p>
          </div>
        </div>
        <div class="header-actions">
          <button class="minimize-btn" @click="minimizeWindow" title="最小化">
            <span>—</span>
          </button>
          <button class="close-btn" @click="closeWindow" title="关闭">
            <span>×</span>
          </button>
        </div>
      </div>
    </div>
    
    <!-- 聊天消息区域 -->
    <div class="chat-messages" ref="messagesContainer">
      <div v-for="(message, index) in messages" :key="index" class="message" :class="message.type">
        <div class="message-content">
          <div v-if="message.type === 'user'" class="user-message">
            {{ message.content }}
          </div>
          <div v-else class="assistant-message">
            <div v-if="message.isStreaming" class="streaming-indicator">
              <span class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </span>
              <span class="streaming-text">正在思考中...</span>
            </div>
            <div v-html="renderMarkdown(message.content)" class="markdown-content"></div>
          </div>
        </div>
        <div class="message-time">
          {{ formatTime(message.timestamp) }}
        </div>
      </div>
    </div>
    
    <!-- 输入区域 -->
    <div class="chat-input">
      <div class="input-container">
        <textarea
          v-model="inputMessage"
          @keydown.enter.prevent="handleEnter"
          placeholder="请输入您想学习的技能或课程需求..."
          rows="1"
          ref="textareaRef"
          :disabled="isLoading"
          @input="adjustTextareaHeight"
        ></textarea>
        <button 
          @click="sendMessage" 
          :disabled="!inputMessage.trim() || isLoading"
          class="send-button"
        >
          <span v-if="isLoading" class="loading-spinner"></span>
          <span v-else>发送</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import MarkdownIt from 'markdown-it'

// 定义 emit 事件
const emit = defineEmits(['close', 'minimize'])

// 初始化 markdown 解析器
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
})

// 响应式数据
const messages = ref([])
const inputMessage = ref('')
const isLoading = ref(false)
const messagesContainer = ref(null)
const textareaRef = ref(null)
const chatId = ref('')

// 拖拽相关状态
const isDragging = ref(false)
const position = ref({ x: 0, y: 0 })
const dragOffset = ref({ x: 0, y: 0 })

// 初始化位置
const initializePosition = () => {
  // 获取窗口尺寸
  const windowWidth = window.innerWidth
  const windowHeight = window.innerHeight
  
  // 悬浮窗尺寸
  const windowWidth_float = 500
  const windowHeight_float = 600
  
  // 默认位置：右下角，留出一些边距
  position.value = {
    x: Math.max(20, windowWidth - windowWidth_float - 20),
    y: Math.max(20, windowHeight - windowHeight_float - 20)
  }
}

// 开始拖拽
const startDrag = (event) => {
  isDragging.value = true
  
  const clientX = event.type === 'touchstart' ? event.touches[0].clientX : event.clientX
  const clientY = event.type === 'touchstart' ? event.touches[0].clientY : event.clientY
  
  dragOffset.value = {
    x: clientX - position.value.x,
    y: clientY - position.value.y
  }
  
  // 添加全局事件监听
  document.addEventListener('mousemove', handleDrag)
  document.addEventListener('mouseup', stopDrag)
  document.addEventListener('touchmove', handleDrag, { passive: false })
  document.addEventListener('touchend', stopDrag)
  
  // 防止文本选择
  document.body.style.userSelect = 'none'
  event.preventDefault()
}

// 处理拖拽
const handleDrag = (event) => {
  if (!isDragging.value) return
  
  const clientX = event.type === 'touchmove' ? event.touches[0].clientX : event.clientX
  const clientY = event.type === 'touchmove' ? event.touches[0].clientY : event.clientY
  
  let newX = clientX - dragOffset.value.x
  let newY = clientY - dragOffset.value.y
  
  // 边界限制
  const windowWidth = window.innerWidth
  const windowHeight = window.innerHeight
  const windowWidth_float = 500
  const windowHeight_float = 600
  
  newX = Math.max(0, Math.min(newX, windowWidth - windowWidth_float))
  newY = Math.max(0, Math.min(newY, windowHeight - windowHeight_float))
  
  position.value = { x: newX, y: newY }
  
  if (event.type === 'touchmove') {
    event.preventDefault()
  }
}

// 停止拖拽
const stopDrag = () => {
  isDragging.value = false
  
  // 移除全局事件监听
  document.removeEventListener('mousemove', handleDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchmove', handleDrag)
  document.removeEventListener('touchend', stopDrag)
  
  // 恢复文本选择
  document.body.style.userSelect = ''
}

// 窗口大小改变时调整位置
const handleResize = () => {
  const windowWidth = window.innerWidth
  const windowHeight = window.innerHeight
  const windowWidth_float = 500
  const windowHeight_float = 600
  
  // 确保悬浮窗不超出边界
  position.value.x = Math.max(0, Math.min(position.value.x, windowWidth - windowWidth_float))
  position.value.y = Math.max(0, Math.min(position.value.y, windowHeight - windowHeight_float))
}

// 生成聊天ID
const generateChatId = () => {
  return 'chat_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
}

// 初始化聊天ID
onMounted(() => {
  chatId.value = generateChatId()
  initializePosition()
  
  // 监听窗口大小变化
  window.addEventListener('resize', handleResize)
  
  // 添加欢迎消息
  addMessage('assistant', `👋 您好！我是 Skilio 智能学习助手，专业的技能学习和课程推荐专家。

我可以帮助您：
- 🎯 **课程推荐与查询**：根据您的需求推荐合适的技能课程
- 📚 **学习路径规划**：制定个性化的学习计划
- 📊 **技能评估与建议**：分析您的技能水平，提供针对性建议
- 🔗 **学习资源整合**：整合各类优质学习资源

请告诉我您想学习什么技能，或者有什么具体的学习需求？`)
})

// 清理事件监听
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  stopDrag() // 确保清理拖拽事件
})

// 添加消息
const addMessage = (type, content, isStreaming = false) => {
  messages.value.push({
    type,
    content,
    timestamp: new Date(),
    isStreaming
  })
  scrollToBottom()
}

// 更新最后一条消息
const updateLastMessage = (content, isStreaming = false) => {
  if (messages.value.length > 0) {
    const lastMessage = messages.value[messages.value.length - 1]
    lastMessage.content = content
    lastMessage.isStreaming = isStreaming
  }
}

// 发送消息
const sendMessage = async () => {
  if (!inputMessage.value.trim() || isLoading.value) return

  const userMessage = inputMessage.value.trim()
  addMessage('user', userMessage)
  inputMessage.value = ''
  isLoading.value = true

  // 重置textarea高度
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
  }

  // 添加助手消息占位符
  addMessage('assistant', '', true)

  try {
    const response = await fetch(`/ai-api/ai/manus/chat?message=${encodeURIComponent(userMessage)}&chatId=${chatId.value}`, {
      method: 'GET',
      headers: {
        'Accept': 'text/plain',
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let accumulatedContent = ''

    while (true) {
      const { done, value } = await reader.read()
      
      if (done) break

      const chunk = decoder.decode(value, { stream: true })
      accumulatedContent += chunk
      
      // 更新最后一条消息
      updateLastMessage(accumulatedContent, true)
      scrollToBottom()
    }

    // 流式传输完成，移除加载状态
    updateLastMessage(accumulatedContent, false)

  } catch (error) {
    console.error('发送消息失败:', error)
    updateLastMessage('抱歉，发生了错误，请稍后重试。如果问题持续存在，请检查网络连接或联系技术支持。', false)
  } finally {
    isLoading.value = false
  }
}

// 处理回车键
const handleEnter = (event) => {
  if (event.shiftKey) {
    // Shift + Enter 换行
    return
  }
  sendMessage()
}

// 自动调整textarea高度
const adjustTextareaHeight = () => {
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
    textareaRef.value.style.height = Math.min(textareaRef.value.scrollHeight, 100) + 'px'
  }
}

// 渲染 Markdown
const renderMarkdown = (content) => {
  if (!content) return ''
  return md.render(content)
}

// 格式化时间
const formatTime = (timestamp) => {
  return timestamp.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

// 关闭悬浮窗
const closeWindow = () => {
  emit('close')
}

// 最小化悬浮窗
const minimizeWindow = () => {
  emit('minimize')
}
</script>

<style scoped>
.floating-chat-window {
  position: fixed;
  width: 500px;
  height: 600px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 9999;
  animation: slideInUp 0.3s ease-out;
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.chat-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 16px 20px;
  border-radius: 16px 16px 0 0;
  cursor: move;
  user-select: none;
}

.chat-header:hover {
  cursor: move;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.assistant-info {
  display: flex;
  align-items: center;
  gap: 12px;
  pointer-events: none; /* 防止拖拽时选中文本 */
}

.assistant-avatar {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.assistant-details h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.assistant-details p {
  margin: 2px 0 0 0;
  font-size: 12px;
  opacity: 0.9;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.minimize-btn,
.close-btn {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.2s ease;
  pointer-events: auto; /* 确保按钮可以点击 */
}

.minimize-btn:hover,
.close-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: #f8fafc;
}

.message {
  margin-bottom: 16px;
  animation: fadeInUp 0.3s ease-out;
}

.message.user {
  display: flex;
  justify-content: flex-end;
}

.message.assistant {
  display: flex;
  justify-content: flex-start;
}

.message-content {
  max-width: 80%;
  position: relative;
}

.user-message {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 12px 16px;
  border-radius: 16px 16px 4px 16px;
  font-size: 14px;
  line-height: 1.4;
  word-wrap: break-word;
}

.assistant-message {
  background: white;
  padding: 16px;
  border-radius: 16px 16px 16px 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
}

.streaming-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  color: #667eea;
}

.typing-dots {
  display: inline-flex;
  gap: 3px;
}

.typing-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #667eea;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-dots span:nth-child(1) { animation-delay: -0.32s; }
.typing-dots span:nth-child(2) { animation-delay: -0.16s; }

.streaming-text {
  font-size: 12px;
  color: #667eea;
}

.markdown-content {
  line-height: 1.5;
  color: #2d3748;
  font-size: 14px;
}

.markdown-content h1,
.markdown-content h2,
.markdown-content h3 {
  color: #1a202c;
  margin-top: 16px;
  margin-bottom: 8px;
  font-size: 16px;
}

.markdown-content ul,
.markdown-content ol {
  padding-left: 16px;
  margin: 8px 0;
}

.markdown-content li {
  margin-bottom: 4px;
}

.markdown-content code {
  background: #f1f5f9;
  padding: 2px 4px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #e53e3e;
  font-size: 13px;
}

.markdown-content pre {
  background: #f1f5f9;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
  border: 1px solid #e2e8f0;
  font-size: 13px;
}

.markdown-content blockquote {
  border-left: 3px solid #667eea;
  padding-left: 12px;
  margin: 12px 0;
  color: #4a5568;
  font-style: italic;
}

.markdown-content p {
  margin: 8px 0;
}

.message-time {
  font-size: 11px;
  color: #a0aec0;
  margin-top: 4px;
}

.message.user .message-time {
  text-align: right;
}

.message.assistant .message-time {
  text-align: left;
}

.chat-input {
  padding: 16px;
  background: white;
  border-top: 1px solid #e2e8f0;
  border-radius: 0 0 16px 16px;
}

.input-container {
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

textarea {
  flex: 1;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 14px;
  resize: none;
  min-height: 40px;
  max-height: 100px;
  transition: all 0.2s ease;
  font-family: inherit;
  line-height: 1.4;
}

textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
}

textarea:disabled {
  background: #f7fafc;
  cursor: not-allowed;
}

.send-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 70px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.send-button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.send-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes typing {
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 移动端适配 */
@media (max-width: 768px) {
  .floating-chat-window {
    width: calc(100vw - 20px);
    height: calc(100vh - 40px);
    max-width: 400px;
    max-height: 600px;
  }
  
  .chat-header {
    padding: 12px 16px;
  }
  
  .assistant-details h3 {
    font-size: 14px;
  }
  
  .assistant-details p {
    font-size: 11px;
  }
  
  .message-content {
    max-width: 85%;
  }
  
  .chat-messages {
    padding: 12px;
  }
  
  .chat-input {
    padding: 12px;
  }
  
  .input-container {
    gap: 8px;
  }
  
  textarea {
    padding: 10px 12px;
    font-size: 14px;
  }
  
  .send-button {
    padding: 10px 16px;
    font-size: 13px;
    min-width: 60px;
    height: 36px;
  }
}

/* 滚动条样式 */
.chat-messages::-webkit-scrollbar {
  width: 4px;
}

.chat-messages::-webkit-scrollbar-track {
  background: transparent;
}

.chat-messages::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 2px;
}

.chat-messages::-webkit-scrollbar-thumb:hover {
  background: #a0aec0;
}
</style>

