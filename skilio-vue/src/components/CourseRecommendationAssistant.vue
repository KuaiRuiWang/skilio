<template>
  <div
    v-if="visible"
    ref="floatingWindow"
    class="floating-window"
    :style="windowStyle"
  >
    <!-- 标题栏 -->
    <div class="window-header" @mousedown="startDrag">
      <div class="window-title">课程推荐助手</div>
      <div class="window-controls">
        <button class="control-btn minimize-btn" @click="minimize">−</button>
        <button class="control-btn close-btn" @click="close">×</button>
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="window-content">
      <!-- 聊天消息区域 -->
      <div ref="messagesContainer" class="messages-container">
        <div
          v-for="(message, index) in messages"
          :key="index"
          :class="['message', message.type]"
        >
          <div class="message-content">
            <div v-if="message.type === 'user'" class="user-message">
              {{ message.content }}
            </div>
            <div v-else class="ai-message">
              <div class="ai-avatar">🤖</div>
              <div class="ai-text">
                <div v-if="message.isTyping">
                  <span v-html="formatMessage(message.displayContent)"></span>
                  <span class="typing-cursor">|</span>
                </div>
                <div v-else v-html="formatMessage(message.content)"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 输入区域 -->
      <div class="input-container">
        <input
          v-model="inputMessage"
          type="text"
          placeholder="请输入您的问题..."
          class="message-input"
          @keypress.enter="sendMessage"
          :disabled="isLoading"
        />
        <button
          class="send-btn"
          @click="sendMessage"
          :disabled="isLoading || !inputMessage.trim()"
        >
          <span v-if="isLoading">发送中...</span>
          <span v-else>发送</span>
        </button>
        <button
          class="test-btn"
          @click="testStreamEffect"
          :disabled="isLoading"
        >
          测试
        </button>
      </div>
    </div>

    <!-- 调整大小的拖拽点 -->
    <div class="resize-handles">
      <div class="resize-handle resize-se" @mousedown="(e) => startResize('se', e)"></div>
      <div class="resize-handle resize-s" @mousedown="(e) => startResize('s', e)"></div>
      <div class="resize-handle resize-e" @mousedown="(e) => startResize('e', e)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'

interface Message {
  type: 'user' | 'ai'
  content: string
  displayContent: string
  isTyping: boolean
  timestamp: number
}

// 定义事件
const emit = defineEmits<{
  close: []
}>()

// 路由器
const router = useRouter()

// 响应式数据
const visible = ref(true)
const floatingWindow = ref<HTMLElement>()
const messagesContainer = ref<HTMLElement>()
const inputMessage = ref('')
const isLoading = ref(false)
const messages = ref<Message[]>([])

// 窗口位置和大小
const windowState = reactive({
  x: 100,
  y: 100,
  width: 500,
  height: 600,
  isDragging: false,
  isResizing: false,
  resizeDirection: '',
  dragStartX: 0,
  dragStartY: 0,
  startX: 0,
  startY: 0,
  startWidth: 0,
  startHeight: 0
})

// 计算窗口样式
const windowStyle = computed(() => ({
  left: `${windowState.x}px`,
  top: `${windowState.y}px`,
  width: `${windowState.width}px`,
  height: `${windowState.height}px`
}))

// 拖拽功能
const startDrag = (e: MouseEvent) => {
  // 排除控制按钮、输入区域和消息区域
  if ((e.target as HTMLElement).closest('.window-controls') || 
      (e.target as HTMLElement).closest('.input-container') ||
      (e.target as HTMLElement).closest('.messages-container') ||
      (e.target as HTMLElement).closest('.resize-handles')) return
  
  windowState.isDragging = true
  windowState.dragStartX = e.clientX - windowState.x
  windowState.dragStartY = e.clientY - windowState.y
  
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
  e.preventDefault()
}

const onDrag = (e: MouseEvent) => {
  if (!windowState.isDragging) return
  
  windowState.x = e.clientX - windowState.dragStartX
  windowState.y = e.clientY - windowState.dragStartY
  
  // 边界检查
  windowState.x = Math.max(0, Math.min(window.innerWidth - windowState.width, windowState.x))
  windowState.y = Math.max(0, Math.min(window.innerHeight - windowState.height, windowState.y))
}

const stopDrag = () => {
  windowState.isDragging = false
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
}

// 调整大小功能
const startResize = (direction: string, e: MouseEvent) => {
  e.preventDefault()
  e.stopPropagation()
  
  windowState.isResizing = true
  windowState.resizeDirection = direction
  windowState.startX = windowState.x
  windowState.startY = windowState.y
  windowState.startWidth = windowState.width
  windowState.startHeight = windowState.height
  
  document.addEventListener('mousemove', onResize)
  document.addEventListener('mouseup', stopResize)
}

const onResize = (e: MouseEvent) => {
  if (!windowState.isResizing) return
  
  const deltaX = e.clientX - windowState.startX
  const deltaY = e.clientY - windowState.startY
  
  if (windowState.resizeDirection.includes('e')) {
    windowState.width = Math.max(400, windowState.startWidth + deltaX)
  }
  if (windowState.resizeDirection.includes('s')) {
    windowState.height = Math.max(300, windowState.startHeight + deltaY)
  }
}

const stopResize = () => {
  windowState.isResizing = false
  document.removeEventListener('mousemove', onResize)
  document.removeEventListener('mouseup', stopResize)
}

// 窗口控制
const minimize = () => {
  // 可以实现最小化逻辑
  console.log('最小化窗口')
}

const close = () => {
  visible.value = false
  emit('close')
}

// 发送消息
const sendMessage = async () => {
  if (!inputMessage.value.trim() || isLoading.value) return
  
  const userMessage: Message = {
    type: 'user',
    content: inputMessage.value.trim(),
    displayContent: '',
    isTyping: false,
    timestamp: Date.now()
  }
  
  messages.value.push(userMessage)
  const messageToSend = inputMessage.value.trim()
  inputMessage.value = ''
  isLoading.value = true
  
  // 滚动到底部
  await nextTick()
  scrollToBottom()
  
  try {
    await streamChatResponse(messageToSend)
  } catch (error) {
    console.error('发送消息失败:', error)
    const errorMessage: Message = {
      type: 'ai',
      content: '抱歉，服务暂时不可用，请稍后再试。',
      displayContent: '抱歉，服务暂时不可用，请稍后再试。',
      isTyping: false,
      timestamp: Date.now()
    }
    messages.value.push(errorMessage)
  } finally {
    isLoading.value = false
    await nextTick()
    scrollToBottom()
  }
}

// 解析和格式化数据
const parseAndFormatData = (content: string): string => {
  // 解析 searchCategoryByName 结果
  const categoryMatch = content.match(/Step \d+: 工具 searchCategoryByName 完成了它的任务！结果: (\[.*?\])/s)
  if (categoryMatch) {
    try {
      const categories = JSON.parse(categoryMatch[1])
      if (categories.length > 0) {
        return `🎯 找到相关分类：**${categories[0].categoryName}**`
      }
    } catch (e) {
      console.error('解析分类数据失败:', e)
    }
  }
  
  // 解析 searchCoursesByCategoryId 结果
  const coursesMatch = content.match(/Step \d+: 工具 searchCoursesByCategoryId 完成了它的任务！结果: (\[.*?\])/s)
  if (coursesMatch) {
    try {
      // 使用自定义解析器处理大整数ID
      const coursesText = coursesMatch[1]
      console.log('原始课程数据:', coursesText)
      
      // 先将大整数ID转换为字符串，避免精度丢失
      const coursesTextWithStringIds = coursesText.replace(/"id":(\d{16,})/g, '"id":"$1"')
      console.log('处理后的课程数据:', coursesTextWithStringIds)
      
      const courses = JSON.parse(coursesTextWithStringIds)
      if (courses.length > 0) {
        let result = `📚 为您推荐以下 **${courses[0].categoryName}** 课程：\n\n`
        
        courses.forEach((course: any, index: number) => {
          console.log(`课程${index + 1} ID:`, course.id, typeof course.id)
          result += `📖 **${index + 1}. ${course.courseName}**\n`
          result += `![课程封面](${course.imageUrl})\n`
          result += `📝 描述：${course.description}\n`
          result += `💰 价格：${course.skillcoinPrice} Skillcoins\n`
          result += `🔗 [查看课程详情](#course-${course.id})\n\n`
        })
        
        return result
      }
    } catch (e) {
      console.error('解析课程数据失败:', e)
    }
  }
  
  // 解析思考完成
  if (content.includes('Step') && content.includes('思考完成')) {
    return '✅ 推荐完成！您可以点击上方课程链接查看详情，或继续询问其他问题。'
  }
  
  // 如果是纯技术步骤信息，返回空字符串（过滤掉）
  if (content.match(/^Step \d+: 工具 \w+ 完成了它的任务！结果:/)) {
    return '' // 这些信息已经被上面的解析函数处理了
  }
  
  // 返回原内容（如果不匹配任何模式）
  return content
}

// 流式聊天响应
const streamChatResponse = async (message: string) => {
  const aiMessage: Message = {
    type: 'ai',
    content: '',
    displayContent: '',
    isTyping: true,
    timestamp: Date.now()
  }
  
  console.log('创建AI消息:', aiMessage)
  
  messages.value.push(aiMessage)
  await nextTick()
  scrollToBottom()
  
  // 启动独立的打字机效果
  const messageIndex = messages.value.length - 1
  startTypingEffect(messageIndex)
  
  try {
    console.log('开始发送请求到后端:', message)
    const response = await fetch(`http://localhost:8123/ai/manus/chat?message=${encodeURIComponent(message)}`)
    
    console.log('收到响应，状态码:', response.status)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const reader = response.body?.getReader()
    const decoder = new TextDecoder()
    
    if (!reader) {
      throw new Error('无法获取响应流')
    }
    
    console.log('开始读取流式数据')
    let buffer = ''
    
    while (true) {
      const { done, value } = await reader.read()
      
      if (done) break
      
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''
      
      for (const line of lines) {
        if (line.startsWith('data:')) {
          const data = line.slice(5).trim() // 移除 'data:' 前缀
          
          // 调试信息
          console.log('收到数据:', data)
          
          // 跳过空数据和结束标记
          if (!data || data === '[DONE]') continue
          
          // 解析和格式化数据
          console.log('准备解析数据:', data)
          
          const formattedData = parseAndFormatData(data)
          
          // 如果解析后的数据为空，跳过
          if (!formattedData.trim()) {
            console.log('解析后数据为空，跳过')
            continue
          }
          
          console.log('格式化后的数据:', formattedData)
          
          // 获取当前消息的索引
          const messageIndex = messages.value.length - 1
          console.log('当前消息索引:', messageIndex, '消息总数:', messages.value.length)
          
          if (messageIndex < 0) {
            console.error('消息索引无效!')
            continue
          }
          
          // 将格式化后的数据添加到内容缓冲区
          if (formattedData.trim() === '') {
            // 空行处理
            console.log('处理空行')
            messages.value[messageIndex].content += '\n'
          } else {
            // 有内容的行
            const newContent = formattedData + '\n'
            console.log('添加格式化内容到缓冲区:', newContent)
            messages.value[messageIndex].content += newContent
          }
        }
      }
    }
    
    // 等待打字机效果完成
    const messageIndex = messages.value.length - 1
    if (messageIndex >= 0) {
      await waitForTypingComplete(messageIndex)
      messages.value[messageIndex].isTyping = false
    }
    
  } catch (error) {
    console.error('流式响应错误:', error)
    
    // 如果后端不可用，使用模拟数据演示流式效果
    console.log('使用模拟数据演示流式效果')
    await simulateStreamResponse(aiMessage, message)
  }
}

// 模拟流式响应（用于测试）
const simulateStreamResponse = async (aiMessage: Message, userMessage: string) => {
  const mockResponses = [
    '为了给您提供最合适的课程推荐，我首先需要了解您具体想学习的设计类型。',
    '',
    '比如，平面设计、室内设计、时装设计等。请您告诉我更详细的信息。',
    '',
    '如果暂时无法提供更多细节，我将为您搜索一些通用的设计课程。',
    '',
    '📚 为您推荐以下 **设计与创意** 课程：',
    '',
    '📖 **1. Photoshop高级技巧**',
    '📝 描述：掌握Photoshop的高级功能，提升设计水平',
    '💰 价格：150 Skillcoins',
    '[查看课程详情](#course-12345)',
    '',
    '📖 **2. AI插画设计**',
    '📝 描述：使用AI工具进行创意插画设计',
    '💰 价格：180 Skillcoins',
    '[查看课程详情](#course-12346)',
    '',
    '📖 **3. 动效设计实战**',
    '📝 描述：使用After Effects制作动效设计',
    '💰 价格：200 Skillcoins',
    '[查看课程详情](#course-12347)',
    '',
    '✅ 推荐完成！您可以点击上方课程链接查看详情，或继续询问其他问题。'
  ]
  
  console.log('开始模拟流式响应')
  
  for (const line of mockResponses) {
    console.log('处理行:', line)
    
    if (line.trim() === '') {
      // 空行处理
      aiMessage.content += '\n'
      aiMessage.displayContent = (aiMessage.displayContent || '') + '\n'
      await new Promise(resolve => setTimeout(resolve, 300))
      await nextTick()
      scrollToBottom()
    } else {
      // 有内容的行
      const newContent = line + '\n'
      aiMessage.content += newContent
      
      // 逐字符显示打字机效果
      for (let i = 0; i < newContent.length; i++) {
        aiMessage.displayContent = (aiMessage.displayContent || '') + newContent[i]
        await new Promise(resolve => setTimeout(resolve, 50))
        await nextTick()
        scrollToBottom()
      }
      
      // 行间停顿
      await new Promise(resolve => setTimeout(resolve, 200))
    }
  }
  
  console.log('模拟流式响应完成')
  // 完成打字机效果
  aiMessage.isTyping = false
}

// 智能打字机效果 - 独立运行，动态调整速度
const startTypingEffect = (messageIndex: number) => {
  console.log('启动打字机效果，消息索引:', messageIndex)
  
  const typeContent = async () => {
    while (messages.value[messageIndex]?.isTyping) {
      const currentMessage = messages.value[messageIndex]
      if (!currentMessage) break
      
      const targetContent = currentMessage.content
      const displayedContent = currentMessage.displayContent || ''
      
      // 如果显示内容已经追上目标内容，等待更多数据
      if (displayedContent.length >= targetContent.length) {
        await new Promise(resolve => setTimeout(resolve, 100))
        continue
      }
      
      // 计算打字速度 - 根据待显示内容的长度动态调整（超快速度）
      const remainingChars = targetContent.length - displayedContent.length
      let typingSpeed = 12 // 默认速度（从25ms减少到12ms）
      
      if (remainingChars > 100) {
        typingSpeed = 3 // 内容很多时超快速度（从10ms减少到3ms）
      } else if (remainingChars > 50) {
        typingSpeed = 8 // 中等内容时快速（从18ms减少到8ms）
      } else if (remainingChars < 10) {
        typingSpeed = 20 // 内容快结束时稍慢速度（从40ms减少到20ms）
      }
      
      // 显示下一个字符
      const nextChar = targetContent[displayedContent.length]
      currentMessage.displayContent = displayedContent + nextChar
      
      console.log(`打字机: 显示字符 "${nextChar}", 速度: ${typingSpeed}ms, 进度: ${displayedContent.length + 1}/${targetContent.length}`)
      
      await nextTick()
      scrollToBottom()
      await new Promise(resolve => setTimeout(resolve, typingSpeed))
    }
    
    console.log('打字机效果完成')
  }
  
  // 异步启动打字机效果
  typeContent()
}

// 等待打字机效果完成
const waitForTypingComplete = async (messageIndex: number) => {
  console.log('等待打字机效果完成...')
  
  while (messages.value[messageIndex]?.isTyping) {
    const currentMessage = messages.value[messageIndex]
    if (!currentMessage) break
    
    const targetContent = currentMessage.content
    const displayedContent = currentMessage.displayContent || ''
    
    // 如果显示内容已经追上目标内容，结束等待
    if (displayedContent.length >= targetContent.length) {
      // 确保最后的内容完全显示
      currentMessage.displayContent = targetContent
      await nextTick()
      scrollToBottom()
      break
    }
    
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  
  console.log('打字机效果等待完成')
}

// 备用的打字机效果函数（如果需要的话）
const typewriterEffect = async (message: Message, newContent: string) => {
  const delay = 20
  
  for (let i = 0; i < newContent.length; i++) {
    message.displayContent = (message.displayContent || '') + newContent[i]
    await new Promise(resolve => setTimeout(resolve, delay))
  }
}

// 滚动到底部
const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

// 测试流式效果
const testStreamEffect = async () => {
  if (isLoading.value) return
  
  console.log('=== 开始测试流式效果 ===')
  isLoading.value = true
  
  // 创建一个新的AI消息
  const newMessage: Message = {
    type: 'ai',
    content: '',
    displayContent: '开始测试...',
    isTyping: true,
    timestamp: Date.now()
  }
  
  console.log('创建消息:', newMessage)
  
  // 添加到消息列表
  messages.value.push(newMessage)
  console.log('当前消息数量:', messages.value.length)
  
  await nextTick()
  scrollToBottom()
  
  // 获取刚添加的消息的引用
  const messageIndex = messages.value.length - 1
  
  // 启动智能打字机效果
  startTypingEffect(messageIndex)
  
  // 模拟分批次添加内容（模拟后端流式返回）
  const testTexts = [
    '这是一个智能打字机效果测试。',
    '它会根据内容长度动态调整显示速度。',
    '当内容很多时会加快速度，',
    '当内容较少时会放慢速度，',
    '让用户体验更加自然流畅。'
  ]
  
  for (let i = 0; i < testTexts.length; i++) {
    console.log(`添加第${i + 1}段内容:`, testTexts[i])
    
    // 模拟后端返回数据的延迟
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // 添加内容到缓冲区
    messages.value[messageIndex].content += testTexts[i] + '\n'
    
    console.log('当前缓冲区内容长度:', messages.value[messageIndex].content.length)
  }
  
  // 等待打字机效果完成
  await waitForTypingComplete(messageIndex)
  
  // 完成打字机效果
  messages.value[messageIndex].isTyping = false
  isLoading.value = false
  console.log('=== 测试完成 ===')
}

// 处理课程链接点击
const handleCourseClick = (courseId: string) => {
  console.log('点击课程，ID:', courseId)
  try {
    // 跳转到discover路由的课程详情页面，添加type和title参数
    router.push(`/discover/${courseId}?type=1&title=课程详情`)
    console.log('成功跳转到课程详情页面:', `/discover/${courseId}?type=1&title=课程详情`)
    
    // 跳转成功后关闭推荐助手窗口
    close()
  } catch (error) {
    console.error('跳转失败:', error)
    // 如果路由跳转失败，显示提示
    alert(`跳转失败，请稍后再试\n课程ID: ${courseId}`)
  }
}

// 将函数暴露到全局作用域，以便在HTML中调用
;(window as any).handleCourseClick = handleCourseClick

// 格式化消息内容，支持基本的Markdown和课程链接
const formatMessage = (content: string) => {
  if (!content) return ''
  
  let formatted = content
    // 移除图片标记，只保留alt文本
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '')
    // 处理课程标题 📖 **1. 课程名称**
    .replace(/📖\s*\*\*(\d+\.\s*[^*]+)\*\*/g, '<div class="course-item"><span class="course-title">📖 $1</span>')
    // 处理粗体 **text**
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // 处理课程链接 [查看课程详情](#course-id)
    .replace(/\[查看课程详情\]\(#course-([^)]+)\)/g, '<a href="#" class="course-link" data-course-id="$1" onclick="handleCourseClick(\'$1\')">🔗 查看课程详情</a></div>')
    // 处理价格信息
    .replace(/💰\s*价格：(\d+(?:\.\d+)?)\s*Skillcoins?/g, '<div class="course-info"><span class="price">💰 价格：$1 Skillcoins</span></div>')
    // 处理描述信息
    .replace(/📝\s*描述：([^\n]+)/g, '<div class="course-info"><span class="description">📝 描述：$1</span></div>')
    // 处理emoji和特殊符号
    .replace(/🎯/g, '<span class="emoji">🎯</span>')
    .replace(/📚/g, '<span class="emoji">📚</span>')
    .replace(/✅/g, '<span class="emoji">✅</span>')
    // 处理换行 (最后处理)
    .replace(/\n/g, '<br>')
  
  return formatted
}

// 生命周期
onMounted(() => {
  // 添加欢迎消息
  const welcomeMessage: Message = {
    type: 'ai',
    content: '您好！我是课程推荐助手，很高兴为您服务。请告诉我您想了解什么课程？',
    displayContent: '您好！我是课程推荐助手，很高兴为您服务。请告诉我您想了解什么课程？',
    isTyping: false,
    timestamp: Date.now()
  }
  messages.value.push(welcomeMessage)
})

onUnmounted(() => {
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('mousemove', onResize)
  document.removeEventListener('mouseup', stopResize)
})
</script>

<style scoped>
.floating-window {
  position: fixed;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  border: 1px solid #e1e5e9;
  z-index: 9999;
  overflow: hidden;
  user-select: none;
  backdrop-filter: blur(10px);
  min-width: 400px;
  min-height: 300px;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
}

.window-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: move;
  border-radius: 12px 12px 0 0;
}

.window-title {
  font-weight: 600;
  font-size: 14px;
}

.window-controls {
  display: flex;
  gap: 8px;
}

.control-btn {
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  transition: all 0.2s;
}

.minimize-btn {
  background: #ffc107;
  color: #333;
}

.minimize-btn:hover {
  background: #ffb300;
}

.close-btn {
  background: #dc3545;
  color: white;
}

.close-btn:hover {
  background: #c82333;
}

.window-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: #f8f9fa;
  min-height: 0;
  max-height: 100%;
}

.message {
  margin-bottom: 16px;
}

.message-content {
  display: flex;
  align-items: flex-start;
}

.user-message {
  background: #007bff;
  color: white;
  padding: 12px 16px;
  border-radius: 18px 18px 4px 18px;
  max-width: 85%;
  margin-left: auto;
  word-wrap: break-word;
  word-break: break-word;
  overflow-wrap: break-word;
  font-size: 14px;
  line-height: 1.4;
}

.ai-message {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 95%;
  width: 100%;
}

.ai-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.ai-text {
  background: white;
  padding: 12px 16px;
  border-radius: 18px 18px 18px 4px;
  border: 1px solid #e1e5e9;
  word-wrap: break-word;
  word-break: break-word;
  overflow-wrap: break-word;
  font-size: 14px;
  line-height: 1.4;
  position: relative;
  max-width: 100%;
}



.list-number {
  font-weight: bold;
  color: #007bff;
}

.course-item {
  margin: 12px 0;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #007bff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.price {
  color: #28a745;
  font-weight: 600;
  background: #e8f5e8;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
}

.description {
  color: #6c757d;
  font-style: italic;
}

.course-link {
  color: #007bff;
  text-decoration: none;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 4px;
  background: #e3f2fd;
  border: 1px solid #bbdefb;
  display: inline-block;
  margin: 2px 0;
  transition: all 0.2s;
}

.course-link:hover {
  background: #bbdefb;
  text-decoration: none;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 123, 255, 0.2);
}

.emoji {
  font-size: 16px;
  margin-right: 4px;
}

.course-title {
  color: #2c3e50;
  font-size: 15px;
  margin-bottom: 6px;
  display: block;
}

.course-info {
  margin: 4px 0;
  font-size: 13px;
  line-height: 1.5;
}

.typing-cursor {
  animation: blink 1s infinite;
  color: #007bff;
  font-weight: bold;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.input-container {
  padding: 16px;
  background: white;
  border-top: 1px solid #e1e5e9;
  display: flex;
  gap: 8px;
  user-select: text;
  pointer-events: auto;
}

.message-input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #e1e5e9;
  border-radius: 24px;
  outline: none;
  font-size: 14px;
  transition: border-color 0.2s;
  user-select: text;
  pointer-events: auto;
  z-index: 1;
}

.message-input:focus {
  border-color: #007bff;
}

.message-input:disabled {
  background: #f8f9fa;
  cursor: not-allowed;
}

.send-btn {
  padding: 12px 20px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 24px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.2s;
  white-space: nowrap;
}

.send-btn:hover:not(:disabled) {
  background: #0056b3;
}

.send-btn:disabled {
  background: #6c757d;
  cursor: not-allowed;
}

.test-btn {
  padding: 12px 16px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 24px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.2s;
  white-space: nowrap;
}

.test-btn:hover:not(:disabled) {
  background: #218838;
}

.test-btn:disabled {
  background: #6c757d;
  cursor: not-allowed;
}

.resize-handles {
  position: absolute;
}

.resize-handle {
  position: absolute;
  background: transparent;
}

.resize-se {
  bottom: 0;
  right: 0;
  width: 12px;
  height: 12px;
  cursor: se-resize;
}

.resize-s {
  bottom: 0;
  left: 12px;
  right: 12px;
  height: 4px;
  cursor: s-resize;
}

.resize-e {
  top: 12px;
  bottom: 12px;
  right: 0;
  width: 4px;
  cursor: e-resize;
}

/* 滚动条样式 */
.messages-container::-webkit-scrollbar {
  width: 6px;
}

.messages-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.messages-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.messages-container::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style> 