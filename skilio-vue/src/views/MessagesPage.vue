<template>
  <div class="messages-container">
    <!-- 左侧用户列表 -->
    <div class="user-list">
      <div class="user-list-header">
        <h2>消息列表</h2>
      </div>
      <div class="user-list-search">
        <el-input v-model="searchQuery" placeholder="搜索联系人" prefix-icon="Search" clearable />
      </div>
      <div class="user-list-content">
        <div v-for="session in filteredSessions" :key="session.id"
          :class="['user-item', { active: currentSession && currentSession.id === session.id }]"
          @click="selectSession(session)">
          <el-avatar :size="40" :src="session.targetAvatar" />
          <div class="user-info">
            <div class="user-name-time">
              <span class="user-name">{{ session.targetName }}</span>
              <span class="message-time">{{ session.time }}</span>
            </div>
            <div class="last-message-container">
              <p class="last-message">{{ session.lastMessage }}</p>
              <el-badge v-if="session.unreadCount > 0" :value="session.unreadCount" class="unread-badge" />
            </div>
          </div>
          <div v-if="session.unreadCount > 0" class="unread-dot"></div>
        </div>
        <div v-if="chatSessions.length === 0" class="no-messages">
          <el-empty description="暂无消息" />
        </div>
      </div>
    </div>

    <!-- 右侧聊天区域 -->
    <div class="chat-area">
      <template v-if="currentSession">
        <!-- 聊天头部 -->
        <div class="chat-header">
          <div class="chat-user-info">
            <el-avatar :size="40" :src="currentSession.targetAvatar" />
            <h3>{{ currentSession.targetName }}</h3>
          </div>
        </div>

        <!-- 课程信息显示区域 -->
        <div v-if="currentSession.courseInfo" class="course-info-container">
          <!-- 当课程类型是"我能教"时，非课程创建者（学习者）看到付款按钮 -->
          <div
            v-if="currentSession.courseInfo.isTeaching === 1 && String(currentSession.courseInfo.userId) !== String(currentUserId)"
            class="course-info my-course-info">
            <div class="course-details">
              <span class="course-name">{{ currentSession.courseInfo.courseName }}</span>
              <span class="skill-coins">{{ currentSession.courseInfo.skillCoins }} 技能币</span>
            </div>
            <el-button type="primary" size="small" @click="goToPayment">
              去付款
            </el-button>
          </div>
          <!-- 当课程类型是"想学习"时，显示课程信息但不显示付款按钮（因为当前用户是教授者） -->
          <div v-if="currentSession.courseInfo.isTeaching === 0" class="course-info target-course-info">
            <div class="course-details">
              <span class="course-name">{{ currentSession.courseInfo.courseName }}</span>
              <span class="skill-coins">{{ currentSession.courseInfo.skillCoins }} 技能币</span>
            </div>
          </div>
        </div>

        <!-- 聊天消息区域 -->
        <div class="chat-messages" ref="messagesContainer" @scroll="handleScroll">
          <div v-if="messages.length === 0" class="no-messages-yet">
            <el-empty description="暂无聊天记录" />
          </div>
          <div v-else>
            <!-- 加载更多按钮 -->
            <div v-if="hasMoreMessages" class="load-more-container">
              <el-button v-if="!loading" type="text" @click="loadMoreMessages">加载更多</el-button>
              <el-loading v-else :text="'加载中...'" />
            </div>
            <!-- 添加日期分割线 -->
            <div v-for="(messageGroup, index) in processedMessages" :key="`group-${index}`">
              <!-- 日期分割线 -->
              <div v-if="messageGroup.showDivider" class="date-divider">
                <span class="date-text">{{ formatMessageDate(messageGroup.message.createTime) }}</span>
              </div>
              <!-- 消息气泡 -->
              <div
                :class="['message', { 'message-sent': messageGroup.message.userId === currentUserId, 'message-received': messageGroup.message.userId !== currentUserId }]">
                <el-avatar v-if="messageGroup.message.userId !== currentUserId" :size="36"
                  :src="currentSession.targetAvatar" class="message-avatar" />
                <div class="message-content">
                  <div class="message-text">{{ messageGroup.message.message }}</div>
                  <div class="message-time">{{ formatMessageTime(messageGroup.message.createTime) }}</div>
                </div>
                <el-avatar v-if="messageGroup.message.userId === currentUserId" :size="36" :src="currentUserAvatar"
                  class="message-avatar" />
              </div>
            </div>
          </div>
        </div>

        <!-- 消息输入区域 -->
        <div class="chat-input-area">
          <el-input v-model="messageInput" type="textarea" :rows="3" placeholder="请输入消息..." resize="none"
            @keyup.enter="sendMessage" />
          <el-button type="primary" @click="sendMessage" :disabled="!messageInput.trim()">
            发送
          </el-button>
        </div>
      </template>

      <div v-else class="no-chat-selected">
        <el-empty description="请选择一个联系人开始聊天" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ... existing code ... */

/* 课程信息容器样式 */
.course-info-container {
  padding: 10px 15px;
  border-bottom: 1px solid #e6e6e6;
  background-color: #f8f9fa;
}

.course-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  background-color: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.my-course-info {
  margin-left: auto;
  margin-right: 50px;
  max-width: 60%;
}

.target-course-info {
  margin-right: auto;
  margin-left: 50px;
  max-width: 60%;
}

.course-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.course-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.skill-coins {
  font-size: 12px;
  color: #ff6b4a;
  font-weight: 500;
}

/* 调整聊天区域的高度以适应课程信息区域 */
.chat-messages {
  height: calc(100% - 180px);
  /* 调整高度以适应课程信息区域 */
}
</style>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import {
  getChatSessions,
  getChatHistory,
  sendChatMessage,
  markMessagesAsRead,
  type ChatSession as ApiChatSession,
  getChatSessionByUserId
} from '../api/chat'
import { useUserStore } from '../stores/user'
import { useRouter, useRoute } from 'vue-router'
import { webSocketManager, wsConnected } from '../utils/webSocketManager'

// 类型定义
interface CourseInfo {
  courseId: string
  courseName: string
  skillCoins: number
  isTeaching: number // 0 表示想学习，1 表示我能教
  userId: string // 添加课程创建者的用户ID
}

interface ChatSession extends ApiChatSession {
  courseInfo?: CourseInfo
  targetId: string
  targetName: string
  targetAvatar: string
  bio?: string // 添加用户简介字段
  lastMessage: string
  unreadCount: number
  updateTime: string
  time: string
}

interface ChatMessage {
  id: number
  sessionId: number
  userId: number | string
  toUserId: number | string
  message: string
  createTime: string
}

// 获取用户存储和路由
const userStore = useUserStore()
const router = useRouter()
const route = useRoute()

// 从用户存储中获取当前用户ID
const currentUserId = ref<string>(userStore.user ? String(userStore.user.id) : '')
const currentUserAvatar = ref<string>(userStore.user?.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png')
const searchQuery = ref('')
const chatSessions = ref<ChatSession[]>([])
const currentSession = ref<ChatSession | null>(null)
const messages = ref<ChatMessage[]>([])
const messageInput = ref('')
const messagesContainer = ref<HTMLElement | null>(null)
const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(20)
const totalMessages = ref(0)
const totalSessions = ref(0)
const hasMoreMessages = ref(false) // 是否有更多消息可加载

// WebSocket连接状态管理
const wsInitialized = ref(false)

// WebSocket消息监听器
const handleWebSocketMessage = (message: any) => {
  console.log('收到实时消息:', message)

  try {
    // 解析接收到的消息
    let fromUserId: string = ''
    let content: string = ''

    // 优先从message.fromUserId获取发送者ID
    if (message.fromUserId) {
      fromUserId = String(message.fromUserId)
      content = String(message.content || '')
    } else if (typeof message.content === 'string') {
      // 尝试解析"用户ID 消息内容"格式（向后兼容）
      const parts = message.content.split(' ')
      if (parts.length >= 2 && /^\d+$/.test(parts[0])) {
        fromUserId = parts[0]
        content = parts.slice(1).join(' ')
      } else {
        content = message.content
        fromUserId = 'unknown'
      }
    } else {
      content = String(message.content || '')
      fromUserId = 'unknown'
    }

    if (!content.trim()) {
      console.warn('收到空消息，忽略')
      return
    }

    // 忽略自己发送的消息（避免重复显示）
    if (fromUserId === currentUserId.value) {
      console.log('忽略自己发送的消息')
      return
    }

    // 创建新消息对象
    const newMessage: ChatMessage = {
      id: Date.now() + Math.random(), // 确保唯一ID
      sessionId: currentSession.value?.id || 0,
      userId: fromUserId,
      toUserId: currentUserId.value,
      message: content,
      createTime: new Date().toISOString()
    }

    // 如果当前选中的会话是发送者的会话，添加到当前消息列表
    if (currentSession.value && currentSession.value.targetId === fromUserId) {
      messages.value.push(newMessage)

      // 滚动到最新消息
      nextTick(() => {
        scrollToBottom()
      })

      // 标记为已读（因为用户正在查看这个会话）
      markAsRead(currentSession.value.id)
    } else {
      // 更新对应会话的未读消息数
      const sessionIndex = chatSessions.value.findIndex(s => s.targetId === fromUserId)
      if (sessionIndex !== -1) {
        chatSessions.value[sessionIndex].unreadCount = (chatSessions.value[sessionIndex].unreadCount || 0) + 1
        chatSessions.value[sessionIndex].lastMessage = content
        chatSessions.value[sessionIndex].time = '刚刚'
        chatSessions.value[sessionIndex].updateTime = new Date().toISOString()

        // 将这个会话移到列表顶部
        const session = chatSessions.value[sessionIndex]
        chatSessions.value.splice(sessionIndex, 1)
        chatSessions.value.unshift(session)
      } else {
        // 如果没有找到对应会话，需要创建一个新的会话（这种情况下可能需要重新加载会话列表）
        console.log('收到来自新用户的消息，重新加载会话列表')
        loadChatSessions()
      }
    }

    // 更新导航栏未读消息数
    updateNavbarUnreadCount()

  } catch (error) {
    console.error('处理WebSocket消息时发生错误:', error)
  }
}

// WebSocket状态监听器
const handleWebSocketStatusChange = (status: 'connected' | 'disconnected' | 'error') => {
  console.log('WebSocket状态变化:', status)

  if (status === 'connected') {
    console.log('实时消息推送已启用')
  } else if (status === 'disconnected') {
    console.log('实时消息推送已断开，消息将通过API发送')
  } else if (status === 'error') {
    console.warn('WebSocket连接出现错误')
  }
}

// 初始化WebSocket连接
const initializeWebSocket = async () => {
  if (!currentUserId.value || wsInitialized.value) {
    return
  }

  try {
    console.log('初始化WebSocket连接, 用户ID:', currentUserId.value)

    // 添加消息监听器和状态监听器
    webSocketManager.addMessageListener(handleWebSocketMessage)
    webSocketManager.addStatusListener(handleWebSocketStatusChange)

    // 尝试连接WebSocket
    const connected = await webSocketManager.connect(currentUserId.value)
    if (connected) {
      console.log('WebSocket连接成功')
      wsInitialized.value = true
    } else {
      console.warn('WebSocket连接失败')
    }
  } catch (error) {
    console.error('初始化WebSocket失败:', error)
  }
}

// 清理WebSocket连接
const cleanupWebSocket = () => {
  if (wsInitialized.value) {
    console.log('清理WebSocket连接')
    webSocketManager.removeMessageListener(handleWebSocketMessage)
    webSocketManager.removeStatusListener(handleWebSocketStatusChange)
    wsInitialized.value = false
  }
}

// 加载会话列表
const loadChatSessions = async () => {
  if (!(await checkUserLogin())) return

  try {
    loading.value = true
    console.log('开始加载会话列表...')

    // 调用API获取会话列表
    const chatSessionsData = await getChatSessions(String(currentUserId.value))
    console.log('获取到的原始会话数据:', chatSessionsData)

    // API已经处理了响应，直接使用返回的数组
    if (Array.isArray(chatSessionsData)) {
      // 处理重复用户的会话，按targetId分组
      const sessionMap = new Map<string, ChatSession>()

      // 读取本地存储的已读状态
      const readStatusKey = `chat_read_status_${currentUserId.value}`
      const existingStatusStr = localStorage.getItem(readStatusKey)
      const readStatus = existingStatusStr ? JSON.parse(existingStatusStr) : {}

      // 读取本地存储的课程信息
      const chatSessionsInfo = localStorage.getItem('chatSessionsInfo')
      const courseInfoMap = chatSessionsInfo ? JSON.parse(chatSessionsInfo) : {}

      // 遍历所有会话，保留每个targetId最新的会话
      chatSessionsData.forEach(session => {
        console.log('处理会话:', session)
        const existingSession = sessionMap.get(session.targetId)

        // 如果不存在该用户的会话，或者当前会话比已存在的更新，则更新Map
        if (!existingSession || new Date(session.updateTime) > new Date(existingSession.updateTime)) {
          // 检查本地存储中的已读状态
          const readTimestamp = readStatus[session.targetId]
          if (readTimestamp) {
            const lastMessageTimestamp = new Date(session.updateTime).getTime()
            // 如果已读时间戳大于等于最后消息时间戳，则标记为已读
            if (readTimestamp >= lastMessageTimestamp) {
              session.unreadCount = 0
            }
          }

          // 尝试添加课程信息
          if (courseInfoMap[session.targetId]) {
            const courseInfo = courseInfoMap[session.targetId].courseInfo
            // 确保 isTeaching 的值正确（type === 1 表示"我能教"，type === 2 表示"想学习"）
            if (courseInfo) {
              (session as ChatSession).courseInfo = {
                ...courseInfo,
                // 如果是从"想学习"的课程进入，isTeaching 应该为 false
                isTeaching: courseInfo.isTeaching
              }
            }
          }

          sessionMap.set(session.targetId, session as ChatSession)
        } else if (existingSession) {
          // 如果存在旧会话，合并未读消息数
          existingSession.unreadCount += session.unreadCount
        }
      })

      // 将Map转换回数组并按updateTime排序
      const mergedSessions = Array.from(sessionMap.values())
      mergedSessions.sort((a, b) =>
        new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime()
      )

      chatSessions.value = mergedSessions
      totalSessions.value = mergedSessions.length
      console.log('处理后的会话列表:', chatSessions.value)

      // 计算总未读消息数并更新导航栏
      updateNavbarUnreadCount()
    } else {
      console.error('会话列表返回格式错误:', chatSessionsData)
      ElMessage.error('获取会话列表失败，请稍后再试')
      chatSessions.value = []
    }

    // 如果没有会话，显示提示
    if (chatSessions.value.length === 0) {
      console.log('暂无聊天会话')
    }
  } catch (error) {
    console.error('加载会话列表失败:', error)
    ElMessage.error('加载会话列表失败，请稍后再试')
    chatSessions.value = []
  } finally {
    loading.value = false
  }
}

// 检查用户是否已登录
const checkUserLogin = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录后再查看消息')
    router.push('/login?redirect=/messages')
    return false
  }

  try {
    // 确保用户信息已加载
    const user = await userStore.ensureUserInfo()

    if (user && user.id) {
      // 更新当前用户ID和头像
      const previousUserId = currentUserId.value
      if (!currentUserId.value) {
        currentUserId.value = String(user.id)
      }
      if (!currentUserAvatar.value && user.avatarUrl) {
        currentUserAvatar.value = user.avatarUrl
      }

      // 如果用户ID发生变化，重新初始化WebSocket
      if (previousUserId !== String(user.id)) {
        cleanupWebSocket()
        await initializeWebSocket()
      } else if (!wsInitialized.value) {
        // 如果WebSocket未初始化，进行初始化
        await initializeWebSocket()
      }

      return true
    } else {
      console.warn('无法获取用户信息，请重新登录')
      ElMessage.warning('无法获取用户信息，请重新登录')
      router.push('/login?redirect=/messages')
      return false
    }
  } catch (error) {
    console.error('检查用户登录状态失败:', error)
    return false
  }
}

// 监听用户登录状态
watch(() => userStore.user, async (newUser) => {
  if (newUser) {
    currentUserId.value = String(newUser.id)
    currentUserAvatar.value = newUser.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'

    // 初始化WebSocket连接
    await initializeWebSocket()

    // 如果用户登录了且当前没有会话列表，加载会话列表
    if (chatSessions.value.length === 0) {
      loadChatSessions()
    }
  }
}, { immediate: true })

// 监听路由参数变化
watch(
  () => route.query.targetUserId,
  async (newTargetUserId) => {
    if (newTargetUserId && typeof newTargetUserId === 'string') {
      console.log('路由参数targetUserId变化:', newTargetUserId)
      // 确保用户已登录
      if (await checkUserLogin()) {
        // 确保会话列表已加载
        if (chatSessions.value.length === 0) {
          await loadChatSessions()
        }
        // 尝试查找或创建会话
        await findAndSelectSessionByTargetId(newTargetUserId)
      }
    }
  },
  { immediate: true } // 立即执行一次
)

// 计算属性：过滤会话列表
const filteredSessions = computed(() => {
  if (!searchQuery.value) return chatSessions.value

  return chatSessions.value.filter(session =>
    session.targetName.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// 选择会话
const selectSession = async (session: ChatSession) => {
  if (!(await checkUserLogin())) return

  currentSession.value = session
  await loadMessages(session.id)

  // 如果有未读消息，标记为已读
  if (session.unreadCount > 0) {
    await markAsRead(session.id)
    // 更新导航栏未读消息数
    updateNavbarUnreadCount()
  }
}

// 加载消息
const loadMessages = async (sessionId: number) => {
  if (!(await checkUserLogin())) return

  try {
    loading.value = true
    // 重置分页
    currentPage.value = 1

    if (!currentSession.value) return

    // 调用API获取消息历史
    const result = await getChatHistory(
      String(currentUserId.value),
      currentSession.value.targetId,
      currentPage.value,
      pageSize.value
    )

    // 更新总消息数
    totalMessages.value = result.total

    // 转换API返回的消息格式为本地使用的格式
    // 确保消息按时间正序排列（旧消息在前，新消息在后）
    const sortedMessages = result.records
      .map(msg => ({
        id: msg.id,
        sessionId: sessionId,
        userId: msg.fromUserId,
        toUserId: msg.toUserId,
        message: msg.content,
        createTime: msg.createTime
      }))
      .sort((a, b) => new Date(a.createTime).getTime() - new Date(b.createTime).getTime())

    messages.value = sortedMessages

    // 更新是否有更多消息可加载
    updateHasMoreMessages()

    // 滚动到最新消息
    await nextTick()
    initialScrollToBottom()
  } catch (error) {
    console.error('加载消息失败:', error)
    ElMessage.error('加载消息失败，请稍后再试')
  } finally {
    loading.value = false
  }
}

// 发送消息
const sendMessage = async (event?: KeyboardEvent) => {
  // 如果是键盘事件且不是精确的Enter键（可能是Shift+Enter），则不发送
  if (event && event.type === 'keyup' && (event.shiftKey || event.ctrlKey || event.altKey || event.metaKey)) {
    return;
  }

  // 如果是键盘事件，阻止默认行为（避免换行）
  if (event && event.type === 'keyup') {
    event.preventDefault();
  }

  if (!(await checkUserLogin())) return

  if (!messageInput.value.trim() || !currentSession.value) return

  try {
    const content = messageInput.value.trim()

    // 创建本地消息对象
    const newMessage: ChatMessage = {
      id: Date.now(), // 临时ID，实际应由后端生成
      sessionId: currentSession.value.id,
      userId: currentUserId.value,
      toUserId: currentSession.value.targetId,
      message: content,
      createTime: new Date().toISOString()
    }

    // 先添加到本地消息列表
    messages.value.push(newMessage)

    // 清空输入框
    messageInput.value = ''

    // 滚动到底部
    await nextTick()
    scrollToBottom()

    // 更新会话列表中的最后一条消息
    updateSessionLastMessage(currentSession.value.id, content)

    // 尝试通过WebSocket发送消息
    if (wsConnected.value && wsInitialized.value) {
      try {
        // 使用新的消息格式：接收者ID + 空格 + 消息内容
        const wsMessage = `${currentSession.value.targetId} ${content}`
        await webSocketManager.sendMessage({
          toUserId: currentSession.value.targetId,
          content: wsMessage
        })
        console.log('通过WebSocket发送消息成功')
      } catch (error) {
        console.error('通过WebSocket发送消息失败，回退到API:', error)
        // WebSocket发送失败，回退到API
        await sendViaApi(content)
      }
    } else {
      console.log('WebSocket未连接或未初始化，使用API发送消息')
      // WebSocket未连接或未初始化，使用API
      await sendViaApi(content)

      // 尝试重新初始化WebSocket连接
      if (!wsInitialized.value && currentUserId.value) {
        console.log('尝试重新初始化WebSocket连接')
        try {
          await initializeWebSocket()
        } catch (error) {
          console.error('重新初始化WebSocket失败:', error)
        }
      }
    }
  } catch (error) {
    console.error('发送消息失败:', error)
    ElMessage.error('发送消息失败，请稍后再试')
  }
}

// 通过API发送消息
const sendViaApi = async (content: string) => {
  if (!currentSession.value) return;

  await sendChatMessage({
    type: 'text', // 默认为文本类型
    fromUserId: String(currentUserId.value),
    toUserId: currentSession.value.targetId,
    content: content
  })
}

// 更新会话最后一条消息
const updateSessionLastMessage = (sessionId: number, message: string) => {
  const index = chatSessions.value.findIndex(s => s.id === sessionId)
  if (index !== -1) {
    const session = chatSessions.value[index]

    // 更新会话信息
    session.lastMessage = message
    session.time = '刚刚'
    session.updateTime = new Date().toISOString()

    // 检查是否存在相同targetId的其他会话
    const duplicateSessions = chatSessions.value.filter(
      (s, i) => s.targetId === session.targetId && i !== index
    )

    // 如果存在重复会话，将其从列表中移除
    if (duplicateSessions.length > 0) {
      // 合并未读消息数
      duplicateSessions.forEach(dupSession => {
        session.unreadCount += dupSession.unreadCount
      })

      // 从会话列表中移除重复会话
      chatSessions.value = chatSessions.value.filter(
        s => s.targetId !== session.targetId || s.id === session.id
      )
    }

    // 将当前会话移到顶部
    chatSessions.value = chatSessions.value.filter(s => s.id !== session.id)
    chatSessions.value.unshift(session)
  }
}

// 标记消息为已读
const markAsRead = async (sessionId: number) => {
  if (!(await checkUserLogin())) return

  try {
    if (!currentSession.value) return

    // 调用API标记为已读
    await markMessagesAsRead(
      String(currentUserId.value),
      currentSession.value.targetId
    )

    // 更新本地状态
    const index = chatSessions.value.findIndex(s => s.id === sessionId)
    if (index !== -1) {
      // 保存之前的未读数量
      const previousUnread = chatSessions.value[index].unreadCount
      // 设置未读数为0
      chatSessions.value[index].unreadCount = 0

      // 更新导航栏未读消息总数
      updateNavbarUnreadCount(-previousUnread)

      // 手动保存已读状态到本地存储
      const readStatusKey = `chat_read_status_${currentUserId.value}`;
      const existingStatusStr = localStorage.getItem(readStatusKey);
      const readStatus = existingStatusStr ? JSON.parse(existingStatusStr) : {};

      // 更新特定目标用户的已读状态
      readStatus[currentSession.value.targetId] = Date.now();

      // 保存回本地存储
      localStorage.setItem(readStatusKey, JSON.stringify(readStatus));
      console.log(`已保存用户${currentUserId.value}与用户${currentSession.value.targetId}的会话已读状态`);
    }
  } catch (error) {
    console.error('标记已读失败:', error)
  }
}

// 更新导航栏未读消息数
const updateNavbarUnreadCount = (change: number = 0) => {
  try {
    // 获取localStorage中存储的导航栏信息
    const navbarInfoStr = localStorage.getItem('navbarInfo')
    if (navbarInfoStr) {
      const navbarInfo = JSON.parse(navbarInfoStr)

      if (change !== 0) {
        // 如果提供了变化值，按变化更新
        navbarInfo.unreadMessageCount = Math.max(0, (navbarInfo.unreadMessageCount || 0) + change)
      } else {
        // 否则重新计算总未读数
        navbarInfo.unreadMessageCount = chatSessions.value.reduce((total, session) => total + session.unreadCount, 0)
      }

      // 保存更新后的导航栏信息
      localStorage.setItem('navbarInfo', JSON.stringify(navbarInfo))

      // 触发自定义事件，通知NavBar组件更新
      window.dispatchEvent(new CustomEvent('unread-messages-updated', {
        detail: { unreadCount: navbarInfo.unreadMessageCount }
      }))
    }
  } catch (error) {
    console.error('更新导航栏未读消息数失败:', error)
  }
}

// 滚动到底部
const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

// 初始滚动到底部
const initialScrollToBottom = () => {
  if (messagesContainer.value) {
    // 延迟一点执行滚动，确保DOM已经更新
    setTimeout(() => {
      messagesContainer.value!.scrollTop = messagesContainer.value!.scrollHeight
    }, 100)
  }
}

// 加载更多历史消息
const loadMoreMessages = async () => {
  if (!(await checkUserLogin()) || loading.value || currentPage.value * pageSize.value >= totalMessages.value) return

  try {
    loading.value = true
    currentPage.value++

    if (!currentSession.value) return

    // 记住当前滚动位置和高度
    const scrollContainer = messagesContainer.value
    const oldScrollHeight = scrollContainer ? scrollContainer.scrollHeight : 0
    const oldScrollTop = scrollContainer ? scrollContainer.scrollTop : 0

    // 调用API获取更多历史消息
    const result = await getChatHistory(
      String(currentUserId.value),
      currentSession.value.targetId,
      currentPage.value,
      pageSize.value
    )

    // 转换并添加新消息到现有消息列表前面
    if (result.records.length > 0) {
      const oldMessages = [...messages.value]

      const newMessages = result.records
        .map(msg => ({
          id: msg.id,
          sessionId: currentSession.value!.id,
          userId: msg.fromUserId,
          toUserId: msg.toUserId,
          message: msg.content,
          createTime: msg.createTime
        }))
        .sort((a, b) => new Date(a.createTime).getTime() - new Date(b.createTime).getTime())

      // 合并消息并保持时间顺序
      messages.value = [...newMessages, ...oldMessages]

      // 更新是否有更多消息可加载
      updateHasMoreMessages()

      // 在DOM更新后调整滚动位置
      await nextTick()

      // 保持相对滚动位置
      if (scrollContainer) {
        const newScrollHeight = scrollContainer.scrollHeight
        const heightDifference = newScrollHeight - oldScrollHeight
        scrollContainer.scrollTop = oldScrollTop + heightDifference
      }
    }
  } catch (error) {
    console.error('加载更多消息失败:', error)
    ElMessage.error('加载更多消息失败，请稍后再试')
  } finally {
    loading.value = false
  }
}

// 格式化消息时间
const formatMessageTime = (timeString: string) => {
  const date = new Date(timeString)
  const now = new Date()

  // 今天的消息只显示时间
  if (date.toDateString() === now.toDateString()) {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }

  // 昨天的消息显示"昨天 时间"
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (date.toDateString() === yesterday.toDateString()) {
    return `昨天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`
  }

  // 其他显示完整日期
  return date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }) + ' ' +
    date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

// 根据targetUserId查找并选中对应的会话
const findAndSelectSessionByTargetId = async (targetId: string) => {
  console.log('尝试查找会话，targetId:', targetId)
  console.log('当前会话列表:', chatSessions.value)

  if (!targetId) {
    console.log('targetId为空')
    return false
  }

  try {
    // 1. 首先尝试从现有会话列表中查找
    let session = chatSessions.value.find(s => s.targetId === targetId)

    // 2. 如果没有找到会话，尝试创建新会话
    if (!session) {
      console.log('未找到现有会话，尝试创建新会话')
      const newSession = await getChatSessionByUserId(targetId, currentUserId.value)

      // 从本地存储获取课程信息
      const chatSessionsInfo = localStorage.getItem('chatSessionsInfo')
      if (chatSessionsInfo) {
        const sessionsInfo = JSON.parse(chatSessionsInfo)
        if (sessionsInfo[targetId]) {
          const courseInfo = sessionsInfo[targetId].courseInfo
          if (courseInfo) {
            console.log('找到课程信息:', courseInfo)
            newSession.courseInfo = courseInfo
          }
        }
      }

      // 将新会话添加到会话列表的最前面
      chatSessions.value = [newSession, ...chatSessions.value]
      session = newSession
    } else {
      // 如果找到了现有会话，也要检查是否需要更新课程信息
      const chatSessionsInfo = localStorage.getItem('chatSessionsInfo')
      if (chatSessionsInfo) {
        const sessionsInfo = JSON.parse(chatSessionsInfo)
        if (sessionsInfo[targetId]) {
          const courseInfo = sessionsInfo[targetId].courseInfo
          if (courseInfo) {
            console.log('更新现有会话的课程信息:', courseInfo)
            session.courseInfo = courseInfo
          }
        }
      }
    }

    if (session) {
      console.log('找到或创建了会话:', session)
      await selectSession(session)
      return true
    }
  } catch (error) {
    console.error('查找或创建会话失败:', error)
    ElMessage.error('无法创建聊天会话，请稍后再试')
  }

  return false
}

// 组件挂载时加载数据
onMounted(async () => {
  // 如果用户已登录，尝试加载会话列表
  if (userStore.isLoggedIn) {
    try {
      // 确保用户信息已加载
      const user = await userStore.ensureUserInfo()

      if (user && user.id) {
        currentUserId.value = String(user.id)
        currentUserAvatar.value = user.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'

        // 初始化WebSocket连接
        await initializeWebSocket()

        // 加载会话列表
        await loadChatSessions()

        // 不需要在这里处理targetUserId，因为watch会处理
      } else {
        console.warn('无法获取用户信息，请重新登录')
        ElMessage.warning('无法获取用户信息，请重新登录')
        router.push('/login?redirect=/messages')
      }
    } catch (error) {
      console.error('加载用户信息失败:', error)
      ElMessage.error('加载用户信息失败，请稍后再试')
    }
  } else {
    console.log('用户未登录，请先登录')
  }
})

// 添加日期分割线功能
const shouldShowDateDivider = (message: ChatMessage, index: number) => {
  if (index === 0) return true;
  const prevMessage = messages.value[index - 1];
  const prevDate = new Date(prevMessage.createTime).toDateString();
  const currDate = new Date(message.createTime).toDateString();
  return prevDate !== currDate;
}

// 格式化消息日期
const formatMessageDate = (timeString: string) => {
  const date = new Date(timeString)
  const now = new Date()

  // 今天的消息只显示日期
  if (date.toDateString() === now.toDateString()) {
    return '今天'
  }

  // 昨天的消息显示"昨天"
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (date.toDateString() === yesterday.toDateString()) {
    return '昨天'
  }

  // 其他显示完整日期
  return date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
}

// 检查是否有更多消息可加载
const updateHasMoreMessages = () => {
  hasMoreMessages.value = totalMessages.value > messages.value.length
}

// 处理滚动事件
const handleScroll = () => {
  if (!messagesContainer.value) return

  // 如果滚动到顶部且有更多消息，可以自动加载更多
  if (messagesContainer.value.scrollTop < 50 && hasMoreMessages.value && !loading.value) {
    loadMoreMessages()
  }
}

// 组件卸载时断开WebSocket连接
onUnmounted(() => {
  // 清理WebSocket连接和监听器
  cleanupWebSocket()

  // 如果WebSocket已连接，断开连接
  if (wsConnected.value) {
    webSocketManager.removeMessageListener(handleWebSocketMessage)
    webSocketManager.disconnect()
  }
})

// 添加计算属性处理消息和日期分割线
const processedMessages = computed(() => {
  return messages.value.map((message, index) => {
    return {
      message,
      showDivider: shouldShowDateDivider(message, index)
    }
  })
})

// 跳转到支付页面
const goToPayment = () => {
  if (currentSession.value?.courseInfo) {
    // 跳转到预约页面，使用与技能详情页相同的参数格式
    router.push({
      path: '/booking',
      query: {
        id: currentSession.value.courseInfo.courseId,
        courseName: encodeURIComponent(currentSession.value.courseInfo.courseName),
        skillCoins: currentSession.value.courseInfo.skillCoins,
        teacherName: currentSession.value.targetName,
        teacherAvatar: currentSession.value.targetAvatar,
        teacherBio: currentSession.value.bio || '',
        actionType: 'learn' // 因为这里是学习者支付，所以固定为learn
      }
    })
  }
}

// 初始化WebSocket连接
const initWebSocket = async () => {
  if (!currentUserId.value) return

  try {
    // 连接WebSocket
    await webSocketManager.connect(currentUserId.value)
    console.log('WebSocket连接成功')

    // 添加消息监听器
    webSocketManager.addMessageListener(handleWebSocketMessage)
  } catch (error) {
    console.error('WebSocket连接失败:', error)
  }
}

// 处理WebSocket消息
const handleWebSocketMessage = (message: any) => {
  console.log('收到WebSocket消息:', message)

  // 解析消息内容
  let fromUserId: string = ''
  let content: string = ''

  // 尝试解析消息格式
  if (typeof message.content === 'string') {
    // 尝试从消息内容中提取发送者ID和实际内容
    const parts = message.content.split(' ')
    if (parts.length >= 2) {
      // 第一部分可能是发送者ID
      fromUserId = message.fromUserId || parts[0]
      // 剩余部分是实际消息内容
      content = parts.slice(1).join(' ')
    } else {
      // 无法拆分，使用原始内容
      fromUserId = message.fromUserId || 'unknown'
      content = message.content
    }
  } else {
    // 非字符串消息，可能是直接的对象
    fromUserId = message.fromUserId || 'unknown'
    content = JSON.stringify(message.content)
  }

  // 如果消息不是当前用户发送的，则处理
  if (fromUserId && fromUserId !== currentUserId.value) {
    // 查找或创建与该用户的会话
    const existingSession = chatSessions.value.find(s => s.targetId === fromUserId)

    if (existingSession) {
      // 更新现有会话的最后消息
      existingSession.lastMessage = content
      existingSession.time = '刚刚'
      existingSession.updateTime = new Date().toISOString()
      existingSession.unreadCount += 1

      // 如果当前正在查看该会话，则添加消息并标记为已读
      if (currentSession.value && currentSession.value.targetId === fromUserId) {
        // 创建新消息对象
        const newMessage = {
          id: Date.now(),
          sessionId: currentSession.value.id,
          userId: fromUserId,
          toUserId: currentUserId.value,
          message: content,
          createTime: new Date().toISOString()
        }

        // 添加到消息列表
        messages.value.push(newMessage)

        // 滚动到底部
        nextTick(() => {
          scrollToBottom()
        })

        // 标记为已读
        markAsRead(currentSession.value.id)
      } else {
        // 更新导航栏未读消息数
        updateNavbarUnreadCount(1)
      }

      // 将该会话移到顶部
      const sessionIndex = chatSessions.value.findIndex(s => s.targetId === fromUserId)
      if (sessionIndex > 0) {
        const session = chatSessions.value.splice(sessionIndex, 1)[0]
        chatSessions.value.unshift(session)
      }
    } else {
      // 如果不存在会话，可以考虑刷新会话列表
      loadChatSessions()
    }
  }
}
</script>

<style scoped>
.messages-container {
  display: flex;
  height: calc(100vh - 60px);
  margin-top: 60px;
  background-color: #f5f7fa;
  overflow: hidden;
  /* 防止整体出现滚动条 */
}

/* 左侧用户列表样式 */
.user-list {
  width: 300px;
  border-right: 1px solid #e6e6e6;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  /* 防止整体出现滚动条 */
}

.user-list-header {
  padding: 15px;
  border-bottom: 1px solid #e6e6e6;
}

.user-list-header h2 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.user-list-search {
  padding: 10px 15px;
  border-bottom: 1px solid #e6e6e6;
}

.user-list-content {
  flex: 1;
  overflow-y: auto;
  scrollbar-width: thin;
  /* 细滚动条 */
  scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
  /* 滚动条颜色 */
}

/* 自定义滚动条样式 */
.user-list-content::-webkit-scrollbar {
  width: 4px;
}

.user-list-content::-webkit-scrollbar-track {
  background: transparent;
}

.user-list-content::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

.user-item {
  display: flex;
  align-items: center;
  padding: 15px;
  cursor: pointer;
  transition: background-color 0.2s;
  border-bottom: 1px solid #f0f0f0;
  position: relative;
  /* 为未读标记添加定位上下文 */
}

.user-item:hover {
  background-color: #f5f7fa;
}

.user-item.active {
  background-color: #ecf5ff;
}

.user-info {
  margin-left: 12px;
  flex: 1;
  overflow: hidden;
}

.user-name-time {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.user-name {
  font-weight: 500;
  color: #333;
  font-size: 15px;
}

.message-time {
  font-size: 12px;
  color: #999;
}

.last-message-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.last-message {
  font-size: 13px;
  color: #666;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px;
}

/* 未读消息样式 */
.unread-badge {
  margin-left: 5px;
  background-color: #ff6b4a;
  color: white;
  font-size: 12px;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  transition: all 0.3s ease;
}

/* 未读标记点 */
.unread-dot {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #ff6b4a;
}

.no-messages {
  padding: 20px;
  text-align: center;
}

/* 右侧聊天区域样式 */
.chat-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  overflow: hidden;
  /* 防止整体出现滚动条 */
  height: 100%;
  /* 确保占满整个高度 */
}

.chat-header {
  padding: 12px 15px;
  border-bottom: 1px solid #e6e6e6;
  background-color: #fff;
  flex-shrink: 0;
  /* 防止头部被压缩 */
}

.chat-user-info {
  display: flex;
  align-items: center;
}

.chat-user-info h3 {
  margin: 0 0 0 12px;
  font-size: 16px;
  color: #333;
}

.chat-messages {
  flex: 1;
  padding: 15px;
  overflow-y: auto;
  background-color: #f5f7fa;
  scrollbar-width: thin;
  /* 细滚动条 */
  scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
  /* 滚动条颜色 */
  display: flex;
  flex-direction: column;
  height: calc(100% - 130px);
  /* 减去头部和输入区域的高度 */
  justify-content: flex-start;
  /* 确保消息从顶部开始排列 */
}

/* 自定义聊天区域滚动条样式 */
.chat-messages::-webkit-scrollbar {
  width: 4px;
}

.chat-messages::-webkit-scrollbar-track {
  background: transparent;
}

.chat-messages::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

/* 添加日期分割线样式 */
.date-divider {
  text-align: center;
  margin: 10px 0;
  position: relative;
}

.date-divider::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 40%;
  height: 1px;
  background-color: #e0e0e0;
}

.date-divider::after {
  content: '';
  position: absolute;
  right: 0;
  top: 50%;
  width: 40%;
  height: 1px;
  background-color: #e0e0e0;
}

.date-text {
  display: inline-block;
  padding: 0 10px;
  background-color: #f5f7fa;
  position: relative;
  z-index: 1;
  font-size: 12px;
  color: #999;
}

.no-messages-yet {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.message {
  display: flex;
  margin-bottom: 15px;
  align-items: flex-start;
  max-width: 100%;
}

.message-sent {
  flex-direction: row-reverse;
  justify-content: flex-start;
}

.message-avatar {
  margin: 0 10px;
  flex-shrink: 0;
}

.message-content {
  max-width: 65%;
  display: flex;
  flex-direction: column;
  word-break: break-word;
  overflow-wrap: break-word;
}

.message-text {
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 14px;
  word-break: break-word;
  overflow-wrap: break-word;
  white-space: pre-wrap;
  max-width: 100%;
}

.message-sent .message-text {
  background-color: #409eff;
  color: white;
  border-top-right-radius: 0;
}

.message-received .message-text {
  background-color: #fff;
  color: #333;
  border-top-left-radius: 0;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.message-time {
  font-size: 12px;
  color: #999;
  margin-top: 5px;
}

.chat-input-area {
  padding: 10px 15px;
  border-top: 1px solid #e6e6e6;
  background-color: #fff;
  display: flex;
  align-items: flex-end;
  min-height: 60px;
  /* 确保输入区域有最小高度 */
  max-height: 120px;
  /* 限制最大高度 */
  flex-shrink: 0;
  /* 防止输入区域被压缩 */
}

.chat-input-area .el-input {
  flex: 1;
  margin-right: 10px;
  max-height: 120px;
  /* 限制输入框最大高度 */
}

.chat-input-area .el-button {
  height: 40px;
  width: 80px;
}

.no-chat-selected {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f7fa;
  color: #909399;
}

/* 响应式设计优化 */
@media (max-width: 768px) {
  .messages-container {
    flex-direction: column;
    overflow: hidden;
  }

  .user-list {
    width: 100%;
    height: 40%;
    border-right: none;
    border-bottom: 1px solid #e6e6e6;
    min-height: 200px;
    /* 确保在小屏幕上有足够的高度 */
    max-height: 40vh;
    /* 限制最大高度 */
  }

  .chat-area {
    height: 60%;
    min-height: 300px;
    /* 确保在小屏幕上有足够的高度 */
  }
}

@media (max-width: 480px) {
  .user-actions {
    flex-direction: column;
    width: 100%;
  }

  .action-btn {
    max-width: 100%;
    width: 100%;
  }
}

.message-sent .message-content {
  align-items: flex-end;
}

.message-received .message-content {
  align-items: flex-start;
}

.load-more-container {
  text-align: center;
  padding: 10px 0;
  margin-bottom: 10px;
}

.load-more-container .el-button {
  font-size: 13px;
  color: #909399;
}

.load-more-container .el-loading {
  margin: 0 auto;
}

.course-info {
  display: flex;
  align-items: center;
  margin-left: 12px;
}

.course-name {
  font-weight: 500;
  color: #333;
  font-size: 15px;
  margin-right: 10px;
}

.skill-coins {
  font-size: 13px;
  color: #666;
  margin-right: 10px;
}
</style>
