<template>
  <div class="main-content">
    <div class="container">
      <div class="message-container">
        <!-- 消息列表 -->
        <div class="message-list" :class="{ 'hidden': isMobileAndChatActive }">
          <div class="message-search">
            <div class="search-input">
              <el-icon>
                <Search />
              </el-icon>
              <input type="text" placeholder="搜索联系人...">
            </div>
          </div>

          <el-tabs v-model="activeTab" class="message-tabs">
            <el-tab-pane label="全部消息" name="all"></el-tab-pane>
            <el-tab-pane label="未读消息" name="unread"></el-tab-pane>
          </el-tabs>

          <div class="conversation-list">
            <div v-for="conversation in filteredConversations" :key="conversation.id" class="conversation-item"
              :class="{ 'active': activeConversation && activeConversation.id === conversation.id }"
              @click="selectConversation(conversation)">
              <el-avatar :size="50" :src="conversation.avatar" class="conversation-avatar"></el-avatar>
              <div class="conversation-info">
                <div class="conversation-header">
                  <div class="conversation-name">{{ conversation.name }}</div>
                  <div class="conversation-time">{{ conversation.time }}</div>
                </div>
                <div class="conversation-preview">
                  {{ conversation.lastMessage }}
                </div>
              </div>
              <div v-if="conversation.unreadCount" class="conversation-badge">
                {{ conversation.unreadCount }}
              </div>
            </div>
          </div>
        </div>

        <!-- 聊天窗口 -->
        <div class="chat-window" :class="{ 'active': isMobileAndChatActive }" v-if="activeConversation">
          <div class="chat-header">
            <div class="chat-user">
              <div class="chat-back" @click="backToList" v-if="isMobile">
                <el-icon>
                  <ArrowLeft />
                </el-icon>
              </div>
              <el-avatar :size="40" :src="activeConversation.avatar" class="chat-user-avatar"></el-avatar>
              <div class="chat-user-info">
                <div class="chat-user-name">{{ activeConversation.name }}</div>
                <div class="chat-user-status">在线</div>
              </div>
            </div>
            <div class="chat-actions">
              <div class="chat-action">
                <el-icon>
                  <Phone />
                </el-icon>
              </div>
              <div class="chat-action">
                <el-icon>
                  <VideoCamera />
                </el-icon>
              </div>
              <div class="chat-action">
                <el-icon>
                  <InfoFilled />
                </el-icon>
              </div>
            </div>
          </div>

          <div class="chat-messages" ref="chatMessagesRef">
            <div class="message-date">
              <span>今天 {{ currentTime }}</span>
            </div>

            <div v-for="(message, index) in messages" :key="index" :class="['message-item', message.type]">
              <el-avatar :size="36" :src="message.type === 'sent' ? userAvatar : activeConversation.avatar"
                class="message-avatar"></el-avatar>
              <div class="message-content">
                <div class="message-bubble">
                  {{ message.content }}
                </div>
                <div class="message-time">{{ message.time }}</div>
              </div>
            </div>
          </div>

          <div class="chat-input">
            <div class="input-container">
              <div class="input-actions">
                <div class="input-action">
                  <el-icon>
                    <ChatRound />
                  </el-icon>
                </div>
                <div class="input-action">
                  <el-icon>
                    <Paperclip />
                  </el-icon>
                </div>
              </div>
              <el-input v-model="newMessage" class="message-input" type="textarea" :rows="1" autosize
                placeholder="输入消息..." @keypress.enter.prevent="sendMessage"></el-input>
              <el-button class="send-button" circle type="primary" @click="sendMessage">
                <el-icon>
                  <Position />
                </el-icon>
              </el-button>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div class="empty-state" v-if="!activeConversation && conversations.length === 0">
          <el-icon class="empty-icon">
            <ChatDotRound />
          </el-icon>
          <div class="empty-title">暂无消息</div>
          <div class="empty-description">选择一个联系人开始聊天，或者去匹配页面寻找新的技能交流者</div>
          <el-button type="primary" class="start-button" @click="goToMatch">开始匹配</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  Search,
  ArrowLeft,
  Phone,
  VideoCamera,
  InfoFilled,
  Paperclip,
  Position,
  ChatDotRound,
  ChatRound
} from '@element-plus/icons-vue'

defineOptions({
  name: 'MessagesPage'
})

const router = useRouter()
const activeTab = ref('all')
const isMobile = ref(window.innerWidth <= 768)
const isMobileAndChatActive = ref(false)
const newMessage = ref('')
const chatMessagesRef = ref<HTMLElement | null>(null)
const userAvatar = 'https://randomuser.me/api/portraits/men/32.jpg'

// 获取当前时间
const now = new Date()
const currentTime = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`

// 对话数据
const conversations = ref([
  {
    id: 1,
    name: '陈小明',
    avatar: 'https://randomuser.me/api/portraits/women/33.jpg',
    lastMessage: '请问什么时候可以开始学习Vue.js呢？',
    time: '10:30',
    unreadCount: 0
  },
  {
    id: 2,
    name: '王前端',
    avatar: 'https://randomuser.me/api/portraits/men/52.jpg',
    lastMessage: '我想深入学习Vue框架，希望能学习到项目实战经验',
    time: '昨天',
    unreadCount: 2
  },
  {
    id: 3,
    name: '李设计',
    avatar: 'https://randomuser.me/api/portraits/women/55.jpg',
    lastMessage: '我想了解一下UI设计的学习路径，可以帮我规划一下吗？',
    time: '周一',
    unreadCount: 0
  },
  {
    id: 4,
    name: '吴老师',
    avatar: 'https://randomuser.me/api/portraits/men/88.jpg',
    lastMessage: '吉他课程还要继续吗？我可以安排下一次课程的时间。',
    time: '上周',
    unreadCount: 1
  },
  {
    id: 5,
    name: '张摄影',
    avatar: 'https://randomuser.me/api/portraits/women/76.jpg',
    lastMessage: '摄影课程的反馈很好，谢谢你的认真学习！',
    time: '2周前',
    unreadCount: 0
  }
])

// 根据标签筛选对话
const filteredConversations = computed(() => {
  if (activeTab.value === 'all') {
    return conversations.value
  } else {
    return conversations.value.filter(conversation => conversation.unreadCount > 0)
  }
})

// 当前选中的对话
const activeConversation = ref(conversations.value[0])

// 聊天消息
const messages = ref([
  {
    type: 'received',
    content: '你好，我看了你的Vue.js前端开发课程很感兴趣，可以详细介绍一下吗？',
    time: '10:15'
  },
  {
    type: 'sent',
    content: '你好！这个课程主要包括Vue.js基础概念、组件化开发、Vue Router、Vuex等核心内容，适合零基础或有一定前端基础的学习者。',
    time: '10:20'
  },
  {
    type: 'sent',
    content: '课程结束后，你将能够独立开发Vue.js前端应用，并具备阅读和理解Vue相关文档和代码的能力。',
    time: '10:22'
  },
  {
    type: 'received',
    content: '听起来很不错！我是计算机专业大二学生，对前端开发很感兴趣，但没有实际项目经验。这个课程适合我吗？',
    time: '10:25'
  },
  {
    type: 'sent',
    content: '非常适合！我会从基础讲起，课程中还包括一个实战项目，可以帮助你积累项目经验。你有HTML/CSS/JS基础吗？',
    time: '10:28'
  },
  {
    type: 'received',
    content: '有一些基础，学过HTML和CSS，JavaScript掌握得不是很深入。请问什么时候可以开始学习Vue.js呢？',
    time: '10:30'
  }
])

// 监听窗口大小变化
window.addEventListener('resize', () => {
  isMobile.value = window.innerWidth <= 768
})

// 选择对话
const selectConversation = (conversation: any) => {
  activeConversation.value = conversation

  // 清除未读消息数
  if (conversation.unreadCount > 0) {
    conversation.unreadCount = 0
  }

  // 在移动设备上显示聊天窗口
  if (isMobile.value) {
    isMobileAndChatActive.value = true
  }

  // 滚动到最新消息
  scrollToBottom()
}

// 返回列表（移动设备）
const backToList = () => {
  isMobileAndChatActive.value = false
}

// 发送消息
const sendMessage = () => {
  if (!newMessage.value.trim()) return

  const time = getCurrentTime()

  // 添加新消息
  messages.value.push({
    type: 'sent',
    content: newMessage.value,
    time
  })

  // 更新对话列表中的最后一条消息
  if (activeConversation.value) {
    activeConversation.value.lastMessage = newMessage.value
    activeConversation.value.time = '刚刚'
  }

  // 清空输入框
  newMessage.value = ''

  // 滚动到底部
  scrollToBottom()

  // 模拟自动回复
  setTimeout(() => {
    messages.value.push({
      type: 'received',
      content: '好的，我明白了！我会尽快回复你。',
      time
    })

    // 更新对话列表中的最后一条消息
    if (activeConversation.value) {
      activeConversation.value.lastMessage = '好的，我明白了！我会尽快回复你。'
      activeConversation.value.time = '刚刚'
    }

    // 滚动到底部
    scrollToBottom()
  }, 1000)
}

// 获取当前时间
const getCurrentTime = () => {
  const now = new Date()
  return `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`
}

// 滚动到底部
const scrollToBottom = async () => {
  await nextTick()
  if (chatMessagesRef.value) {
    chatMessagesRef.value.scrollTop = chatMessagesRef.value.scrollHeight
  }
}

// 跳转到匹配页面
const goToMatch = () => {
  router.push('/match')
}

// 监听消息变化，自动滚动到底部
watch(messages, () => {
  scrollToBottom()
})

onMounted(() => {
  // 初始化时滚动到底部
  scrollToBottom()
})
</script>

<style scoped>
/* 消息页面容器 */
.message-container {
  display: flex;
  height: calc(100vh - 150px);
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

/* 消息列表 */
.message-list {
  width: 300px;
  border-right: 1px solid #eee;
  display: flex;
  flex-direction: column;
}

.message-search {
  padding: 12px;
  border-bottom: 1px solid #eee;
}

.search-input {
  display: flex;
  align-items: center;
  background-color: #f5f7fa;
  border-radius: 20px;
  padding: 8px 15px;
}

.search-input input {
  flex: 1;
  border: none;
  background-color: transparent;
  outline: none;
  font-size: 14px;
  margin-left: 10px;
}

/* 消息标签页 */
.message-tabs {
  border-bottom: 1px solid #eee;
}

:deep(.el-tabs__header) {
  margin: 5px;
}

:deep(.el-tabs__nav-wrap::after) {
  display: none;
}

:deep(.el-tabs__item) {
  flex: 1;
  text-align: center;
  height: 40px;
  line-height: 40px;
}

.conversation-list {
  flex: 1;
  overflow-y: auto;
}

.conversation-item {
  display: flex;
  padding: 15px;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
  transition: background-color 0.3s;
}

.conversation-item:hover,
.conversation-item.active {
  background-color: #f8faff;
}

.conversation-info {
  flex: 1;
  min-width: 0;
  margin-left: 15px;
}

.conversation-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
}

.conversation-name {
  font-weight: 600;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.conversation-time {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
}

.conversation-preview {
  font-size: 14px;
  color: #666;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.conversation-badge {
  min-width: 18px;
  height: 18px;
  background-color: #ff6b4a;
  color: white;
  border-radius: 9px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 10px;
  font-weight: bold;
}

/* 聊天窗口 */
.chat-window {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-top: 80px;
}

.chat-header {
  padding: 15px;
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chat-user {
  display: flex;
  align-items: center;
}

.chat-back {
  margin-right: 10px;
  font-size: 18px;
  cursor: pointer;
}

.chat-user-info {
  display: flex;
  flex-direction: column;
  margin-left: 15px;
}

.chat-user-name {
  font-weight: 600;
  color: #333;
}

.chat-user-status {
  font-size: 12px;
  color: #52c41a;
}

.chat-actions {
  display: flex;
  gap: 15px;
}

.chat-action {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f7fa;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.chat-action:hover {
  background-color: #eef1ff;
  color: #4a6bff;
}

.chat-messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f5f7fa;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.message-date {
  text-align: center;
  margin: 10px 0;
  font-size: 12px;
  color: #999;
}

.message-date span {
  background-color: rgba(0, 0, 0, 0.05);
  padding: 3px 10px;
  border-radius: 10px;
}

.message-item {
  display: flex;
  gap: 15px;
  max-width: 70%;
}

.message-item.received {
  align-self: flex-start;
}

.message-item.sent {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.message-content {
  display: flex;
  flex-direction: column;
}

.message-bubble {
  padding: 12px 15px;
  border-radius: 18px;
  font-size: 15px;
  line-height: 1.5;
  position: relative;
  margin-bottom: 5px;
}

.message-item.received .message-bubble {
  background-color: white;
  color: #333;
  border-bottom-left-radius: 5px;
}

.message-item.sent .message-bubble {
  background-color: #4a6bff;
  color: white;
  border-bottom-right-radius: 5px;
}

.message-time {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
  align-self: flex-end;
}

.message-item.received .message-time {
  align-self: flex-start;
}

.chat-input {
  padding: 15px;
  border-top: 1px solid #eee;
}

.input-container {
  display: flex;
  align-items: center;
  gap: 15px;
}

.input-actions {
  display: flex;
  gap: 10px;
}

.input-action {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f7fa;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.input-action:hover {
  background-color: #eef1ff;
  color: #4a6bff;
}

.message-input {
  flex: 1;
}

:deep(.el-textarea__inner) {
  border-radius: 20px;
  padding: 10px 15px;
  resize: none;
  max-height: 100px;
  min-height: 40px;
}

.send-button {
  width: 40px;
  height: 40px;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #999;
  padding: 20px;
  text-align: center;
  flex: 1;
}

.empty-icon {
  font-size: 60px;
  margin-bottom: 20px;
  color: #ddd;
}

.empty-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #666;
}

.empty-description {
  font-size: 14px;
  margin-bottom: 20px;
}

.start-button {
  border-radius: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .message-container {
    flex-direction: column;
    height: calc(100vh - 140px);
  }

  .message-list {
    width: 100%;
    height: 100%;
    margin-top: 100px;
  }

  .message-list.hidden {
    display: none;
  }

  .chat-window {
    display: none;
  }

  .chat-window.active {
    display: flex;
  }
}

/* 修复头像显示问题 */
.conversation-avatar,
.chat-user-avatar,
.message-avatar {
  border-radius: 50%;
  object-fit: cover;
  overflow: hidden;
  flex-shrink: 0;
}

:deep(.el-avatar) {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  background-color: #eee;
  object-fit: cover;
}

:deep(.el-avatar img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>