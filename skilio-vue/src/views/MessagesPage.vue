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
            <template v-for="(message, index) in messages" :key="message.id">
              <!-- 日期分割线 -->
              <div v-if="shouldShowDateDivider(message, index)" class="date-divider">
                <span class="date-text">{{ formatMessageDate(message.createTime) }}</span>
              </div>
              <!-- 消息气泡 -->
              <div
                :class="['message', { 'message-sent': message.userId === currentUserId, 'message-received': message.userId !== currentUserId }]">
                <el-avatar v-if="message.userId !== currentUserId" :size="36" :src="currentSession.targetAvatar"
                  class="message-avatar" />
                <div class="message-content">
                  <div class="message-text">{{ message.message }}</div>
                  <div class="message-time">{{ formatMessageTime(message.createTime) }}</div>
                </div>
                <el-avatar v-if="message.userId === currentUserId" :size="36" :src="currentUserAvatar"
                  class="message-avatar" />
              </div>
            </template>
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

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { ElMessage } from 'element-plus'
import {
  getChatSessions,
  getChatHistory,
  sendChatMessage,
  markMessagesAsRead,
  isSessionRead,
  saveReadStatus,
  type ChatSession as ApiChatSession
} from '../api/chat'
import { useUserStore } from '../stores/user'
import { useRouter, useRoute } from 'vue-router'

// 类型定义
interface ChatSession extends ApiChatSession { }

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

// 监听用户登录状态
watch(() => userStore.user, (newUser) => {
  if (newUser) {
    currentUserId.value = String(newUser.id)
    currentUserAvatar.value = newUser.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
    // 如果用户登录了且当前没有会话列表，加载会话列表
    if (chatSessions.value.length === 0) {
      loadChatSessions()
    }
  }
}, { immediate: true })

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
      if (!currentUserId.value) {
        currentUserId.value = String(user.id)
      }
      if (!currentUserAvatar.value && user.avatarUrl) {
        currentUserAvatar.value = user.avatarUrl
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

    // 调用API发送消息
    await sendChatMessage({
      type: 'text', // 默认为文本类型
      fromUserId: String(currentUserId.value),
      toUserId: currentSession.value.targetId,
      content: content
    })
  } catch (error) {
    console.error('发送消息失败:', error)
    ElMessage.error('发送消息失败，请稍后再试')
  }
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

// 加载会话列表
const loadChatSessions = async () => {
  if (!(await checkUserLogin())) return

  try {
    loading.value = true

    // 调用API获取会话列表
    const chatSessionsData = await getChatSessions(String(currentUserId.value))

    // API已经处理了响应，直接使用返回的数组
    if (Array.isArray(chatSessionsData)) {
      // 处理重复用户的会话，按targetId分组
      const sessionMap = new Map<string, ChatSession>()

      // 读取本地存储的已读状态
      const readStatusKey = `chat_read_status_${currentUserId.value}`;
      const existingStatusStr = localStorage.getItem(readStatusKey);
      const readStatus = existingStatusStr ? JSON.parse(existingStatusStr) : {};

      // 遍历所有会话，保留每个targetId最新的会话
      chatSessionsData.forEach(session => {
        const existingSession = sessionMap.get(session.targetId)

        // 如果不存在该用户的会话，或者当前会话比已存在的更新，则更新Map
        if (!existingSession || new Date(session.updateTime) > new Date(existingSession.updateTime)) {
          // 检查本地存储中的已读状态
          const readTimestamp = readStatus[session.targetId];
          if (readTimestamp) {
            const lastMessageTimestamp = new Date(session.updateTime).getTime();
            // 如果已读时间戳大于等于最后消息时间戳，则标记为已读
            if (readTimestamp >= lastMessageTimestamp) {
              session.unreadCount = 0;
            }
          }

          sessionMap.set(session.targetId, session)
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
      console.log('已加载并合并会话列表:', chatSessions.value)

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

// 监听新消息
const setupMessageListener = () => {
  // 这里应该设置WebSocket或轮询来接收新消息
  // 示例代码：
  /*
  socket.on('new_message', (data) => {
    // 如果是当前会话的消息，直接添加到消息列表
    if (currentSession.value && data.sessionId === currentSession.value.id) {
      messages.value.push({
        id: data.id,
        sessionId: data.sessionId,
        userId: data.fromUserId,
        toUserId: data.toUserId,
        message: data.content,
        createTime: data.createTime
      })
      scrollToBottom()
      markAsRead(data.sessionId)
    }
    
    // 查找是否存在与该用户的会话
    const targetId = data.fromUserId === currentUserId.value ? data.toUserId : data.fromUserId
    let sessionIndex = chatSessions.value.findIndex(s => s.id === data.sessionId)
    
    if (sessionIndex !== -1) {
      // 如果找到了会话
      const session = chatSessions.value[sessionIndex]
      
      // 如果不是当前会话，增加未读计数
      if (!currentSession.value || currentSession.value.id !== data.sessionId) {
        session.unreadCount++
        // 更新导航栏未读消息数
        updateNavbarUnreadCount(1)
      }
      
      session.lastMessage = data.content
      session.time = '刚刚'
      session.updateTime = data.createTime
      
      // 检查是否存在相同targetId的其他会话
      const duplicateSessions = chatSessions.value.filter(
        (s, i) => s.targetId === session.targetId && i !== sessionIndex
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
  })
  */
}

// 监听当前会话变化，自动滚动到底部
watch(messages, () => {
  nextTick(() => {
    scrollToBottom()
  })
})

// 根据targetUserId查找并选中对应的会话
const findAndSelectSessionByTargetId = async (targetId: string) => {
  if (!targetId || chatSessions.value.length === 0) return false

  const session = chatSessions.value.find(s => s.targetId === targetId)
  if (session) {
    await selectSession(session)
    return true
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

        // 加载会话列表
        await loadChatSessions()
        setupMessageListener()

        // 检查路由查询参数是否包含targetUserId
        const targetUserId = route.query.targetUserId as string
        if (targetUserId) {
          // 尝试查找并选中对应的会话
          const found = await findAndSelectSessionByTargetId(targetUserId)
          if (!found) {
            // 如果没有找到对应的会话，可能是因为会话列表还没有加载完成
            // 添加一个监听器，在会话列表变化时再次尝试查找
            const unwatch = watch(chatSessions, async () => {
              const found = await findAndSelectSessionByTargetId(targetUserId)
              if (found) {
                // 找到会话后，移除监听器
                unwatch()
                // 初始滚动到底部
                await nextTick()
                initialScrollToBottom()
              }
            })
          } else {
            // 初始滚动到底部
            await nextTick()
            initialScrollToBottom()
          }
        }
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
</style>