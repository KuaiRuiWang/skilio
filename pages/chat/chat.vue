<template>
  <view class="chat-container">
    <!-- 聊天消息列表 -->
    <scroll-view 
      class="message-list" 
      scroll-y 
      :scroll-into-view="scrollToMessage" 
      @scrolltoupper="loadMoreMessages"
      scroll-with-animation
      ref="messageScroll"
    >
      <!-- 课程信息卡片 -->
      <view class="course-card" v-if="chatInfo.courseId && !courseInfo.loading">
        <view class="course-card-content">
          <!-- 课程图片 -->
          <image 
            class="course-image" 
            :src="courseInfo.imageUrl || '/static/placeholder.png'" 
            mode="aspectFill"
          ></image>
          
          <!-- 课程信息 -->
          <view class="course-info">
            <text class="course-name">{{ courseInfo.courseName || chatInfo.courseName }}</text>
            <view class="course-meta">
              <text class="course-category">{{ courseInfo.categoryName }}</text>
              <text class="course-price" v-if="courseInfo.skillcoinPrice > 0">{{ courseInfo.skillcoinPrice }} 技能币</text>
              <text class="course-price-free" v-else>免费</text>
            </view>
            <text class="course-teacher">
              <text class="teacher-label">教师:</text> 
              <text class="teacher-name">{{ teacherName }}</text>
            </text>
          </view>
          
          <!-- 按钮区域 -->
          <view class="course-buttons">
            <!-- 发起教学按钮 - 仅在当前用户是教师且课程类型为教授时显示 -->
            <view class="start-teaching-btn" v-if="courseInfo.isTeacher && (courseInfo.type === 1 || courseInfo.courseType === 1)" @click="startTeaching">
              <text class="btn-text">发起教学</text>
            </view>
            
            <!-- 查看按钮 -->
            <view class="view-course-btn" @click="viewCourseDetail">
              <text class="btn-text">查看</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 课程信息加载中 -->
      <view class="course-card-loading" v-else-if="courseInfo.loading">
        <text>加载课程信息...</text>
      </view>
      
      <!-- 加载更多提示 -->
      <view class="loading-more" v-if="isLoading">
        <text>加载更多消息...</text>
      </view>
      
      <!-- 消息列表 -->
      <view 
        class="message-item" 
        v-for="(msg, index) in messages" 
        :key="index"
        :id="`msg-${index}`"
      >
        <!-- 时间分割线 -->
        <view class="time-divider" v-if="showTimeDivider(index)">
          <text class="time-text">{{ formatChatTime(msg.time) }}</text>
        </view>
        
        <!-- 消息气泡 -->
        <view class="message-content" :class="{ 'message-self': msg.isSelf, 'message-system': msg.isSystem }">
          <!-- 头像 - 系统消息不显示头像 -->
          <image 
            v-if="!msg.isSystem && !msg.isInvitation"
            class="avatar" 
            :src="msg.isSelf ? userInfo.avatar : chatInfo.avatar" 
            mode="aspectFill"
          ></image>
          
          <!-- 消息内容 -->
          <view v-if="!msg.isInvitation" class="bubble" :class="{ 'bubble-self': msg.isSelf, 'bubble-system': msg.isSystem }">
            <text class="message-text" :class="{ 'system-text': msg.isSystem }">{{ msg.content }}</text>
          </view>
          
          <!-- 教学邀请卡片 -->
          <view v-else class="invitation-card" :class="{ 'cancelled': msg.invitationStatus === 'cancelled', 'teaching': msg.invitationStatus === 'teaching' }">
            <view class="invitation-header">
              <text class="invitation-title">🎓 教学邀请</text>
              <text class="invitation-status" 
                :class="{ 
                  'status-cancelled': msg.invitationStatus === 'cancelled',
                  'status-teaching': msg.invitationStatus === 'teaching',
                  'status-active': msg.invitationData.meetingCode
                }"
              >
                {{ 
                  msg.invitationStatus === 'cancelled' ? '已取消' : 
                  msg.invitationData.meetingCode ? '授课进行中' :
                  msg.invitationStatus === 'teaching' ? '等待视频会议' : 
                  '待确认' 
                }}
              </text>
            </view>
            
            <view class="invitation-course-info">
              <image 
                class="invitation-course-image" 
                :src="msg.invitationData.course?.imageUrl || '/static/placeholder.png'" 
                mode="aspectFill"
              ></image>
              <view class="invitation-course-details">
                <text class="invitation-course-name">{{ msg.invitationData.course?.courseName || '未知课程' }}</text>
                <text class="invitation-course-price">{{ msg.invitationData.course?.skillcoinPrice || 0 }} 技能币</text>
              </view>
            </view>
            
            <view class="invitation-order-info">
              <view class="invitation-info-item">
                <text class="invitation-info-label">订单编号:</text>
                <text class="invitation-info-value">{{ msg.invitationData.order?.id || '暂无' }}</text>
              </view>
              <view class="invitation-info-item">
                <text class="invitation-info-label">创建时间:</text>
                <text class="invitation-info-value">{{ formatOrderTime(msg.invitationData.order?.createTime) }}</text>
              </view>
              <view class="invitation-info-item">
                <text class="invitation-info-label">课程描述:</text>
                <text class="invitation-info-value description">{{ msg.invitationData.course?.description || '暂无课程描述' }}</text>
              </view>
              <!-- 添加视频密钥显示，仅在授课中状态显示 -->
              <view class="invitation-info-item" v-if="msg.invitationStatus === 'teaching' && msg.invitationData.videoKey">
                <text class="invitation-info-label">视频密钥:</text>
                <text class="invitation-info-value video-key">{{ msg.invitationData.videoKey }}</text>
              </view>
              <!-- 添加会议码显示 -->
              <view class="invitation-info-item" v-if="msg.invitationData.meetingCode">
                <text class="invitation-info-label">会议号:</text>
                <text class="invitation-info-value meeting-code">{{ msg.invitationData.meetingCode }}</text>
              </view>
            </view>
            
            <!-- 操作按钮 - 只有接收方能看到，且只在未取消和未授课状态下显示 -->
            <view class="invitation-actions" v-if="!msg.isSender && !courseInfo.isTeacher && msg.invitationStatus !== 'cancelled' && msg.invitationStatus !== 'teaching'">
              <view class="invitation-action-btn cancel-btn" @click="handleCancelReservation(msg)">
                <text>取消预约</text>
              </view>
              <view class="invitation-action-btn confirm-btn" @click="handleAcceptLectures(msg)">
                <text>确认授课</text>
              </view>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 底部空白区域，防止最后的消息被输入框遮挡 -->
      <view class="message-bottom-space"></view>
    </scroll-view>
    
    <!-- 底部输入框 -->
    <view class="input-area">
      <view class="input-box">
        <input 
          class="message-input" 
          v-model="inputMessage" 
          placeholder="请输入消息..." 
          confirm-type="send"
          @confirm="handleSendMessage"
          :focus="inputFocus"
        />
        <view class="emoji-button" @click="toggleEmojiPanel">
          <text class="iconfont">😀</text>
        </view>
      </view>
      <view class="send-button" @click="handleSendMessage">
        <text>发送</text>
      </view>
    </view>

    <!-- 表情面板 -->
    <view class="emoji-panel" v-if="showEmojiPanel">
      <scroll-view scroll-y class="emoji-container">
        <view class="emoji-grid">
          <view 
            class="emoji-item" 
            v-for="(emoji, index) in emojiList" 
            :key="index"
            @click="insertEmoji(emoji)"
          >
            <text>{{ emoji }}</text>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, onMounted, computed, nextTick } from 'vue';
import { onLoad, onShow, onUnload } from '@dcloudio/uni-app';
import WebSocketClient from '@/utils/websocket.js';
import config from '@/config/index.js';
import { sendMessage, getUnreadChatRecords, markAsRead, createSessions, inviteCustomer, cancelReservation, acceptLectures } from '@/api/chat.js';
import { getCourseById } from '@/api/course.js';

// 聊天信息
const chatInfo = reactive({
  id: '',
  name: '',
  avatar: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png',
  toUserId: '',
  courseId: '',
  courseName: ''
});

// 用户信息
const userInfo = reactive({
  id: 'self',
  name: '我',
  avatar: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/shuijiao.jpg'
});

// 课程信息
const courseInfo = reactive({
  id: '',
  userId: '',
  userName: '',
  avatarUrl: '',
  categoryName: '',
  courseName: '',
  description: '',
  imageUrl: '',
  skillcoinPrice: 0,
  loading: false,
  error: null,
  type: 1,
  courseType: 1,
  isTeacher: false
});

// 计算属性：教师名称
const teacherName = computed(() => {
  // 尝试多种可能的字段名
  return courseInfo.userName || 
         courseInfo.teacherName || 
         (courseInfo.teacher && courseInfo.teacher.name) || 
         chatInfo.name || 
         '未知教师';
});

// 消息列表
const messages = ref([]);
const inputMessage = ref('');
const scrollToMessage = ref('');
const isLoading = ref(false);
const messageInput = ref(null);
const inputFocus = ref(true);
const showEmojiPanel = ref(false);
const wsClient = ref(null);
const currentUserId = ref(null);

// 表情列表
const emojiList = [
  '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇',
  '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚',
  '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩',
  '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣',
  '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬',
  '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗',
  '🤔', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬', '🙄', '😯',
  '😦', '😧', '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '🤐',
  '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕', '🤑', '🤠', '👍'
];

// 获取本地存储的聊天记录
const getLocalMessages = () => {
  try {
    const localMessages = uni.getStorageSync(`chat_messages_${chatInfo.id}`);
    if (localMessages) {
      return JSON.parse(localMessages);
    }
  } catch (e) {
    console.error('获取本地聊天记录失败:', e);
  }
  return [];
};

// 保存聊天记录到本地
const saveLocalMessages = () => {
  try {
    // 添加调试信息
    const invitationCount = messages.value.filter(msg => msg.isInvitation).length;
    console.log(`准备保存 ${messages.value.length} 条消息，其中包含 ${invitationCount} 条邀请消息`);
    
    // 如果有邀请消息，检查第一条邀请消息
    if (invitationCount > 0) {
      const invitationMsg = messages.value.find(msg => msg.isInvitation);
      console.log('准备保存的邀请消息示例:', JSON.stringify(invitationMsg));
    }
    
    uni.setStorageSync(`chat_messages_${chatInfo.id}`, JSON.stringify(messages.value));
    console.log(`聊天 ${chatInfo.id} 的消息已保存到本地缓存`);
    
    // 验证保存结果
    const savedMessages = uni.getStorageSync(`chat_messages_${chatInfo.id}`);
    if (savedMessages) {
      const parsedMessages = JSON.parse(savedMessages);
      const savedInvitationCount = parsedMessages.filter(msg => msg.isInvitation).length;
      console.log(`验证: 已保存 ${parsedMessages.length} 条消息，其中包含 ${savedInvitationCount} 条邀请消息`);
    }
  } catch (e) {
    console.error('保存聊天记录失败:', e);
  }
};

// 加载未读消息
const loadUnreadMessages = async () => {
  try {
    // 查看本地是否已标记为已读
    const chatItem = uni.getStorageSync('chat_list') || '[]';
    const chatList = JSON.parse(chatItem);
    const currentChat = chatList.find(item => String(item.id) === String(chatInfo.id));
    
    // 如果本地聊天列表显示没有未读消息，则直接标记为已读而不加载
    if (currentChat && currentChat.unread === 0) {
      console.log('消息已在message页面标记为已读，仍然调用markAsRead以确保后端状态一致');
      // 添加10秒延迟
      console.log('将在10秒后标记消息为已读');
      setTimeout(async () => {
        try {
          await markAsRead(chatInfo.id);
          console.log('消息已标记为已读（10秒延迟后）');
        } catch (error) {
          console.error('标记消息为已读失败:', error);
        }
      }, 10000);
      return;
    }
    
    // 先获取未读消息
    const res = await getUnreadChatRecords(chatInfo.id);
    if (res && res.code === 1 && res.data && res.data.length > 0) {
      // 获取最后一条本地消息的时间，用于去重
      const localMessages = getLocalMessages();
      const lastLocalMessageTime = localMessages.length > 0 
        ? localMessages[localMessages.length - 1].time 
        : 0;
      
      console.log(`获取到${res.data.length}条未读消息`);
      
      const unreadMessages = res.data.map(msg => {
        // 将后端返回的LocalDateTime字符串转换为时间戳
        let msgTime;
        try {
          // 尝试解析后端返回的时间格式
          msgTime = new Date(msg.createTime).getTime();
          if (isNaN(msgTime)) {
            // 如果解析失败，可能是因为格式问题，尝试标准格式转换
            const dateStr = msg.createTime.replace(' ', 'T');
            msgTime = new Date(dateStr).getTime();
          }
        } catch (e) {
          console.error('解析消息时间失败:', e);
          msgTime = Date.now(); // 使用当前时间作为默认值
        }
        
        return {
          id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          content: msg.message,
          time: msgTime,
          isSelf: false,
          fromUserId: msg.userId || null
        };
      });
      
      console.log('处理后的未读消息:', unreadMessages);
      
      // 检查消息是否已经存在于本地，防止重复添加
      const newMessages = unreadMessages.filter(newMsg => {
        // 检查最近20条本地消息
        const recentLocalMessages = localMessages.slice(-20);
        
        // 检查是否已存在相同内容和发送者的消息
        const isDuplicate = recentLocalMessages.some(localMsg => {
          const contentMatches = localMsg.content === newMsg.content;
          const senderMatches = localMsg.fromUserId === newMsg.fromUserId;
          // 允许30秒内的时间差
          const timeClose = Math.abs(localMsg.time - newMsg.time) < 30000;
          
          return contentMatches && senderMatches && timeClose;
        });
        
        return !isDuplicate;
      });
      
      if (newMessages.length === 0) {
        console.log('所有未读消息已通过WebSocket接收，无需重复添加');
      } else {
        console.log(`添加${newMessages.length}条新未读消息，过滤掉${unreadMessages.length - newMessages.length}条重复消息`);
        // 添加到消息列表
        messages.value = [...messages.value, ...newMessages];
        saveLocalMessages();
        
        // 滚动到最新消息
        nextTick(() => {
          scrollToBottom();
        });
      }
      
      // 标记为已读 - 添加10秒延迟
      console.log('将在10秒后标记消息为已读');
      setTimeout(async () => {
        try {
          await markAsRead(chatInfo.id);
          console.log('消息已标记为已读（10秒延迟后）');
          
          // 更新本地缓存的未读计数
          if (currentChat) {
            currentChat.unread = 0;
            uni.setStorageSync('chat_list', JSON.stringify(chatList));
            console.log('本地未读计数已更新为0');
          }
        } catch (error) {
          console.error('标记消息为已读失败:', error);
        }
      }, 10000);
    } else {
      console.log('没有未读消息或获取失败');
      // 仍然标记为已读以确保状态一致，添加10秒延迟
      console.log('将在10秒后标记消息为已读（确保状态一致）');
      setTimeout(async () => {
        try {
          await markAsRead(chatInfo.id);
          console.log('消息已标记为已读（10秒延迟后）');
        } catch (error) {
          console.error('标记消息为已读失败:', error);
        }
      }, 10000);
    }
  } catch (err) {
    console.error('加载未读消息失败:', err);
    // 出错时也尝试标记为已读，确保状态一致性，添加10秒延迟
    console.log('出错后将在10秒后标记消息为已读');
    setTimeout(async () => {
      try {
        await markAsRead(chatInfo.id);
        console.log('消息已标记为已读（出错恢复，10秒延迟后）');
      } catch (markError) {
        console.error('标记为已读失败:', markError);
      }
    }, 10000);
  }
};

// 加载聊天记录
const loadChatHistory = async () => {
  // 获取当前用户ID
  const userId = uni.getStorageSync('userInfo')?.id;
  currentUserId.value = userId;
  
  // 从本地加载消息
  const localMessages = getLocalMessages();
  if (localMessages && localMessages.length > 0) {
    console.log('原始本地消息:', JSON.stringify(localMessages));
    
    // 转换消息格式，确保正确设置isSelf属性
    messages.value = localMessages.map(msg => {
      // 明确判断消息是否由自己发送 - 如果有fromUserId则通过比较确定，否则使用已存储的isSelf值
      const isSelf = msg.fromUserId ? String(msg.fromUserId) === String(currentUserId.value) : Boolean(msg.isSelf);
      
      // 创建基本消息对象，保留所有原有属性
      const newMsg = {
        id: msg.id || `msg-${Date.now()}`,
        content: msg.content,
        time: msg.time,
        isSelf: isSelf,
        fromUserId: msg.fromUserId,
        // 保留特殊消息属性
        isSystem: msg.isSystem || false,
        isInvitation: msg.isInvitation || false,
        isSender: msg.isSender || false,
        invitationData: msg.invitationData || null,
        invitationStatus: msg.invitationStatus || 'pending'
      };
      
      // 检查是否是邀请消息，输出调试信息
      if (msg.isInvitation || msg.content === '教学邀请卡片') {
        console.log('检测到邀请消息:', msg);
        
        // 确保订单状态和状态设置一致
        if (newMsg.invitationData && newMsg.invitationData.order) {
          // 根据order.status修正invitationStatus
          if (newMsg.invitationData.order.status === 2) {
            newMsg.invitationStatus = 'teaching';
          } else if (newMsg.invitationData.order.status === 0) {
            newMsg.invitationStatus = 'cancelled';
          }
          
          // 如果没有videoKey但当前状态为teaching，尝试从本地存储获取
          if (newMsg.invitationStatus === 'teaching' && !newMsg.invitationData.videoKey) {
            const storedVideoKey = uni.getStorageSync(`video_key_${chatInfo.id}`);
            if (storedVideoKey) {
              console.log('从本地存储恢复视频密钥:', storedVideoKey);
              newMsg.invitationData.videoKey = storedVideoKey;
            }
          }
        }
        
        console.log('转换后的邀请消息:', newMsg);
      }
      
      return newMsg;
    });
    
    // 检查转换后的消息
    const invitationMessages = messages.value.filter(msg => msg.isInvitation);
    console.log(`检测到 ${invitationMessages.length} 条邀请消息`);
    
    console.log(`从本地加载了 ${messages.value.length} 条消息`);
  }
  
  // 加载未读消息
  await loadUnreadMessages();
  
  // 滚动到最新消息
  nextTick(() => {
    scrollToBottom();
  });
};

// 加载更多历史消息
const loadMoreMessages = async () => {
  if (isLoading.value || messages.value.length === 0) return;
  
  isLoading.value = true;
  try {
    // 这里应该实现加载更多历史消息的逻辑
    // 通常需要调用后端API获取更早的消息
    // 由于后端未提供该接口，这里模拟一个延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('加载更多历史消息...');
    uni.showToast({
      title: '没有更多历史消息',
      icon: 'none'
    });
  } catch (err) {
    console.error('加载更多历史消息失败:', err);
    uni.showToast({
      title: '加载历史消息失败',
      icon: 'none'
    });
  } finally {
    isLoading.value = false;
  }
};

// 发送消息到服务器
const sendMessageToServer = async (content) => {
  try {
    // 确保toUserId不为空
    if (!chatInfo.toUserId) {
      console.error('接收者ID为空，无法发送消息');
      return false;
    }
    
    console.log(`发送消息到用户ID: ${chatInfo.toUserId}, 内容: ${content}`);
    
    // 创建消息对象，与后端格式保持一致
    const messageObj = {
      chatId: chatInfo.id,
      chatMessage: content,
      fromUserId: currentUserId.value,
      toUserId: chatInfo.toUserId,
      courseId: chatInfo.courseId
    };
    
    // 使用正确的参数格式发送请求
    const res = await sendMessage(chatInfo.toUserId, JSON.stringify(messageObj));
    if (res && res.code === 1) {
      console.log('消息发送成功:', res);
      return true;
    } else {
      console.error('消息发送失败:', res);
      return false;
    }
  } catch (err) {
    console.error('发送消息异常:', err);
    return false;
  }
};

// 发送消息
const handleSendMessage = async () => {
  if (!inputMessage.value.trim()) return;
  
  // 确保有用户ID
  if (!currentUserId.value) {
    uni.showToast({
      title: '用户未登录，无法发送消息',
      icon: 'none'
    });
    return;
  }
  
  // 确保有接收者ID
  if (!chatInfo.toUserId) {
    uni.showToast({
      title: '接收者信息不完整，无法发送消息',
      icon: 'none'
    });
    return;
  }
  
  const newMessage = {
    id: `msg-${Date.now()}`,
    content: inputMessage.value,
    time: Date.now(),
    isSelf: true,
    fromUserId: currentUserId.value
  };
  
  // 先添加到本地消息列表
  messages.value.push(newMessage);
  
  // 保存当前输入内容，以便发送失败时恢复
  const savedMessage = inputMessage.value;
  inputMessage.value = '';
  
  // 保存到本地存储
  saveLocalMessages();
  
  // 关闭表情面板
  showEmojiPanel.value = false;
  
  // 滚动到最新消息
  nextTick(() => {
    scrollToBottom();
  });
  
  // 发送消息到服务器
  const success = await sendMessageToServer(savedMessage);
  if (!success) {
    uni.showToast({
      title: '消息发送失败',
      icon: 'none'
    });
    
    // 可选：标记消息为发送失败
    const failedMessage = messages.value[messages.value.length - 1];
    if (failedMessage && failedMessage.id === newMessage.id) {
      failedMessage.sendFailed = true;
      saveLocalMessages();
    }
  }
};

// 滚动到底部
const scrollToBottom = () => {
  if (messages.value.length > 0) {
    scrollToMessage.value = `msg-${messages.value.length - 1}`;
    
    // 使用多种方法确保滚动成功
    setTimeout(() => {
      try {
        // 方法2: 使用uni-app的选择器获取元素位置
        const query = uni.createSelectorQuery();
        query.selectViewport().scrollOffset();
        query.select('.message-list').boundingClientRect();
        query.select(`#msg-${messages.value.length - 1}`).boundingClientRect();
        query.exec((res) => {
          if (res && res[1] && res[2]) {
            const scrollTop = res[2].top + res[0].scrollTop - res[1].top;
            uni.pageScrollTo({
              scrollTop: scrollTop,
              duration: 100
            });
          }
        });
      } catch (e) {
        console.log('createSelectorQuery方法失败，尝试最后的方法', e);
        
        // 方法3: 设置scroll-view的滚动位置
        try {
          const messageScroll = uni.createSelectorQuery().select('.message-list');
          if (messageScroll) {
            messageScroll.boundingClientRect(data => {
              if (data) {
                uni.pageScrollTo({
                  scrollTop: data.height * 2, // 足够大的值确保滚动到底部
                  duration: 100
                });
              }
            }).exec();
          }
        } catch (e) {
          console.error('所有滚动方法均失败', e);
        }
      }
    }, 100);
  }
};

// 返回上一页
const handleBack = () => {
  uni.navigateBack();
};

// 判断是否显示时间分割线
const showTimeDivider = (index) => {
  if (index === 0) return true;
  if (index >= messages.value.length) return false;
  
  const currentMsg = messages.value[index];
  const prevMsg = messages.value[index - 1];
  
  // 如果两条消息时间相差超过5分钟，显示时间分割线
  return currentMsg.time - prevMsg.time > 5 * 60 * 1000;
};

// 格式化聊天时间
const formatChatTime = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();
  
  // 今天的消息只显示时间
  if (date.toDateString() === now.toDateString()) {
    return date.toTimeString().substring(0, 5);
  }
  
  // 昨天的消息显示"昨天 + 时间"
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) {
    return `昨天 ${date.toTimeString().substring(0, 5)}`;
  }
  
  // 一周内的消息显示"星期几 + 时间"
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const dayDiff = Math.floor((now - date) / (24 * 3600 * 1000));
  if (dayDiff < 7) {
    return `星期${weekDays[date.getDay()]} ${date.toTimeString().substring(0, 5)}`;
  }
  
  // 其他情况显示完整日期
  return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.toTimeString().substring(0, 5)}`;
};

// 切换表情面板显示状态
const toggleEmojiPanel = () => {
  showEmojiPanel.value = !showEmojiPanel.value;
  if (showEmojiPanel.value) {
    inputFocus.value = false;
  }
};

// 插入表情到输入框
const insertEmoji = (emoji) => {
  inputMessage.value += emoji;
};

// 初始化WebSocket连接
const initWebSocket = () => {
  const userId = currentUserId.value || uni.getStorageSync('userInfo')?.id;
  if (!userId) {
    console.error('未找到用户ID，无法初始化WebSocket');
    return;
  }
  
  currentUserId.value = userId;
  console.log('初始化WebSocket连接，用户ID:', userId);
  
  // 使用单例模式获取WebSocket实例
  wsClient.value = WebSocketClient.getInstance({
    url: `${config.wsUrl}/wxWebSocket/${userId}`,
    reconnectInterval: 5000,
    maxReconnectAttempts: 5
  });
  
  // 重置回调，避免多次添加
  wsClient.value.resetCallbacks();
  
  // 设置WebSocket连接成功回调
  wsClient.value.onOpen(() => {
    console.log('chat.vue: WebSocket连接成功');
    // 在连接成功后查询一次连接状态
    const status = wsClient.value.connectionStatus();
    console.log('WebSocket连接状态:', status);
  });
  
  // 设置消息处理回调
  wsClient.value.onMessage((data) => {
    try {
      console.log('chat.vue 收到WebSocket消息:', data);
      
      let message;
      if (typeof data === 'string') {
        try {
          message = JSON.parse(data);
          console.log('消息解析结果:', message);
        } catch (parseError) {
          console.error('JSON解析失败:', parseError);
          console.log('原始消息内容:', data);
          // 尝试直接使用字符串消息
          message = { 
            chatId: chatInfo.id,
            chatMessage: data,
            fromUserId: null
          };
        }
      } else {
        message = data;
      }
      
      // 处理教学邀请消息
      if (message.type === 'invitation') {
        console.log('收到教学邀请:', message);
        
        // 显示教学邀请提示
        uni.showModal({
          title: '教学邀请',
          content: `您收到了「${message.course?.courseName || '课程'}」的教学邀请，请查看详情`,
          confirmText: '查看详情',
          success: (res) => {
            if (res.confirm) {
              // 滚动到最新消息以显示邀请卡片
              nextTick(() => {
                scrollToBottom();
              });
            }
          }
        });
        
        // 将邀请消息添加到聊天记录（作为系统通知）
        const systemNotification = {
          id: `msg-${Date.now()}-system`,
          content: `📣 系统通知：您收到了「${message.course?.courseName || '未知课程'}」的教学邀请`,
          time: Date.now(),
          isSelf: false,
          isSystem: true
        };
        
        messages.value.push(systemNotification);
        
        // 添加邀请卡片消息
        const invitationMessage = {
          id: `msg-${Date.now()}-invitation`,
          content: '教学邀请卡片',
          time: Date.now() + 100, // 确保排序在系统通知之后
          isSelf: false,
          isSender: false, // 标记为接收者，显示按钮
          isInvitation: true,
          invitationStatus: 'pending', // 设置初始状态为待确认
          invitationData: { 
            course: message.course || {},
            order: message.order || {}
          }
        };
        
        console.log('添加邀请卡片消息:', invitationMessage);
        messages.value.push(invitationMessage);
        
        // 保存到本地存储
        saveLocalMessages();
        console.log('保存后的邀请消息列表:', messages.value.filter(msg => msg.isInvitation));
        
        // 滚动到最新消息
        nextTick(() => {
          scrollToBottom();
        });
        
        return; // 不继续处理
      }
      
      // 处理预约取消通知
      if (message.type === 'reservation_cancelled') {
        console.log('收到预约取消通知:', message);
        
        // 显示取消通知提示
        uni.showModal({
          title: '预约已取消',
          content: `「${message.courseName || '未知课程'}」的预约已被取消`,
          showCancel: false,
          success: (res) => {
            if (res.confirm) {
              // 滚动到最新消息以查看系统通知
              nextTick(() => {
                scrollToBottom();
              });
            }
          }
        });
        
        // 添加系统通知消息
        const systemMessage = {
          id: `msg-${Date.now()}-system`,
          content: `📣 系统通知：${message.cancelledBy || '对方'}已取消「${message.courseName || '未知课程'}」的预约`,
          time: Date.now(),
          isSelf: false,
          isSystem: true
        };
        
        messages.value.push(systemMessage);
        
        // 更新相关邀请卡片状态
        const invitationMessages = messages.value.filter(msg => 
          msg.isInvitation && 
          msg.invitationData?.course?.courseName === message.courseName
        );
        
        if (invitationMessages.length > 0) {
          // 更新找到的所有相关邀请卡片
          invitationMessages.forEach(invMsg => {
            invMsg.invitationStatus = 'cancelled';
            if (invMsg.invitationData && invMsg.invitationData.order) {
              invMsg.invitationData.order.status = 0; // 0表示已取消
            }
          });
        }
        
        // 保存到本地存储
        saveLocalMessages();
        
        // 滚动到最新消息
        nextTick(() => {
          scrollToBottom();
        });
        
        return; // 不继续处理
      }
      
      // 处理视频密钥通知
      if (message.type === 'videoKey') {
        console.log('收到视频密钥通知:', message);
        
        // 提取视频密钥
        const videoKey = message.videoKey;
        console.log('接收到视频密钥:', videoKey);
        
        // 存储视频密钥，以便后续使用
        if (videoKey) {
          uni.setStorageSync(`video_key_${chatInfo.id}`, videoKey);
        }
        
        // 显示通知
        uni.showModal({
          title: '授课确认',
          content: '对方已接受授课邀请，请创建视频会议',
          showCancel: false,
          success: (res) => {
            if (res.confirm) {
              // 滚动到最新消息以查看系统通知
              nextTick(() => {
                scrollToBottom();
              });
            }
          }
        });
        
        // 添加系统通知消息
        const systemMessage = {
          id: `msg-${Date.now()}-system`,
          content: `📣 系统通知：对方已接受授课邀请，请创建视频会议`,
          time: Date.now(),
          isSelf: false,
          isSystem: true
        };
        
        messages.value.push(systemMessage);
        
        // 更新相关邀请卡片状态
        const invitationMessages = messages.value.filter(msg => msg.isInvitation);
        
        if (invitationMessages.length > 0) {
          // 更新找到的所有相关邀请卡片
          invitationMessages.forEach(invMsg => {
            if (invMsg.invitationStatus !== 'cancelled') {
              invMsg.invitationStatus = 'teaching';
              if (invMsg.invitationData && invMsg.invitationData.order) {
                invMsg.invitationData.order.status = 2; // 2表示授课中
              }
              // 添加视频密钥到邀请卡片
              invMsg.invitationData.videoKey = videoKey;
            }
          });
        }
        
        // 保存到本地存储
        saveLocalMessages();
        
        // 滚动到最新消息
        nextTick(() => {
          scrollToBottom();
        });
        
        return; // 不继续处理
      }
      
      // 处理会议码通知
      if (message.type === 'meetingCode') {
        console.log('收到会议码通知:', message);
        
        // 提取会议码
        const meetingCode = message.meetingCode;
        console.log('接收到会议码:', meetingCode);
        const sessionsId = message.sessionsId;
        
        // 显示通知
        uni.showModal({
          title: '视频会议',
          content: `视频会议已创建，会议号: ${meetingCode}，授课正在进行中`,
          showCancel: false,
          success: (res) => {
            if (res.confirm) {
              // 滚动到最新消息以查看系统通知
              nextTick(() => {
                scrollToBottom();
              });
            }
          }
        });
        
        // 添加系统通知消息
        const systemMessage = {
          id: `msg-${Date.now()}-system`,
          content: `📣 系统通知：视频会议已创建，会议号: ${meetingCode}，授课正在进行中`,
          time: Date.now(),
          isSelf: false,
          isSystem: true
        };
        
        messages.value.push(systemMessage);
        
        // 更新相关邀请卡片状态
        const invitationMessages = messages.value.filter(msg => msg.isInvitation);
        
        if (invitationMessages.length > 0) {
          // 更新找到的所有相关邀请卡片
          invitationMessages.forEach(invMsg => {
            if (invMsg.invitationStatus !== 'cancelled') {
              // 添加会议码到邀请卡片
              invMsg.invitationData.meetingCode = meetingCode;
              invMsg.invitationStatus = 'teaching'; // 确保状态为teaching
              if (invMsg.invitationData && invMsg.invitationData.order) {
                invMsg.invitationData.order.status = 2; // 2表示授课中
              }
            }
          });
        }
        
        // 保存到本地存储
        saveLocalMessages();
        
        // 滚动到最新消息
        nextTick(() => {
          scrollToBottom();
        });
        
        return; // 不继续处理
      }
      
      // 检查消息格式
      if (!message.chatId && !message.sessionId) {
        console.warn('消息格式不正确，缺少chatId或sessionId:', message);
        return;
      }
      
      // 使用chatId或sessionId来匹配当前聊天
      const messageChatId = message.chatId || message.sessionId;
      console.log(`当前聊天ID: ${chatInfo.id}, 消息chatId: ${messageChatId}`);
      
      // 只处理当前聊天室的消息
      if (String(messageChatId) === String(chatInfo.id)) {
        console.log('处理当前聊天的消息');
        
        // 处理特殊类型的消息
        if (message.type === 'messages_cleared') {
          console.log('收到消息已读通知:', message);
          // 可以在这里处理消息已读的状态更新
          // 这是服务器通知消息已被标记为已读
          return;
        }
        
        // 获取消息内容，尝试不同的属性名以提高兼容性
        const chatContent = message.chatMessage || message.lastMessage || message.message || '';
        console.log('消息内容:', chatContent);
        
        if (!chatContent) {
          console.warn('消息内容为空');
          return;
        }
        
        // 从消息中提取发送者ID
        const msgFromUserId = message.fromUserId || message.userId || null;
        console.log(`消息发送者ID: ${msgFromUserId}, 当前用户ID: ${currentUserId.value}`);
        
        // 判断消息是否是自己发送的
        const isSelf = msgFromUserId && String(msgFromUserId) === String(currentUserId.value);
        console.log('是否为自己发送的消息:', isSelf);
        
        // 避免重复显示自己发送的消息
        // 检查最近的消息是否已经包含同样内容的自己的消息
        const recentMessages = messages.value.slice(-10);
        const isDuplicate = recentMessages.some(msg => {
          // 检查消息内容和发送者是否相同
          const contentMatches = msg.content === chatContent;
          const senderMatches = (isSelf && msg.isSelf) || 
                                 (!isSelf && !msg.isSelf && msg.fromUserId === msgFromUserId);
          // 检查时间是否接近（10秒内）
          const timeClose = Date.now() - msg.time < 10000;
          
          return contentMatches && senderMatches && timeClose;
        });
        
        if (isDuplicate) {
          console.log('检测到重复消息，忽略');
          return;
        }
        
        const newMessage = {
          id: `msg-${Date.now()}`,
          content: chatContent,
          time: Date.now(),
          isSelf: isSelf,
          fromUserId: msgFromUserId
        };
        
        console.log('添加新消息到聊天列表:', newMessage);
        messages.value.push(newMessage);
        saveLocalMessages();
        
        // 滚动到最新消息
        nextTick(() => {
          scrollToBottom();
        });
        
        // 如果是接收到别人的消息，延迟10秒后标记为已读
        if (!isSelf) {
          console.log('收到新消息，将在10秒后标记为已读');
          // 查看本地是否已标记为已读
          const chatItem = uni.getStorageSync('chat_list') || '[]';
          const chatList = JSON.parse(chatItem);
          const currentChat = chatList.find(item => String(item.id) === String(chatInfo.id));
          
          // 增加未读消息计数
          if (currentChat) {
            currentChat.unread = (currentChat.unread || 0) + 1;
            uni.setStorageSync('chat_list', JSON.stringify(chatList));
          }
          
          // 延迟10秒后标记为已读
          setTimeout(async () => {
            try {
              console.log('10秒延迟结束，现在标记消息为已读');
              await markAsRead(chatInfo.id);
              console.log('消息已成功标记为已读');
              
              // 更新本地缓存的未读计数
              if (currentChat) {
                currentChat.unread = 0;
                uni.setStorageSync('chat_list', JSON.stringify(chatList));
                console.log('本地未读计数已更新为0');
              }
            } catch (error) {
              console.error('标记消息为已读失败:', error);
            }
          }, 10000); // 10秒延迟
        }
      } else {
        console.log('消息不属于当前聊天，忽略');
      }
    } catch (err) {
      console.error('处理WebSocket消息失败:', err);
    }
  });
  
  // 设置错误处理回调
  wsClient.value.onError((err) => {
    console.error('WebSocket连接错误:', err);
  });
  
  // 连接WebSocket，因为是单例，如果已连接则不会重复连接
  wsClient.value.connect();
  console.log('WebSocket连接已初始化');
};

// 初始化聊天会话
const initChatSession = async () => {
  // 如果没有chatId，但有toUserId和courseId，则创建新会话
  if (!chatInfo.id && chatInfo.toUserId && chatInfo.courseId) {
    try {
      console.log('创建新的聊天会话');
      const sessionData = {
        toUserId: chatInfo.toUserId,
        courseId: chatInfo.courseId,
        message: '您好，我对这门课程很感兴趣，想了解更多信息。' // 默认消息
      };
      
      const res = await createSessions(sessionData);
      if (res && res.code === 1 && res.data) {
        console.log('聊天会话创建成功:', res);
        chatInfo.id = res.data;
        // 添加初始消息到本地
        messages.value.push({
          id: `msg-${Date.now()}`,
          content: sessionData.message,
          time: Date.now(),
          isSelf: true,
          fromUserId: currentUserId.value
        });
        saveLocalMessages();
        
        // 滚动到最新消息
        nextTick(() => {
          scrollToBottom();
        });
      } else {
        console.error('创建聊天会话失败:', res);
        uni.showToast({
          title: '创建聊天会话失败',
          icon: 'none'
        });
      }
    } catch (err) {
      console.error('创建聊天会话异常:', err);
      uni.showToast({
        title: '创建聊天会话失败',
        icon: 'none'
      });
    }
  }
};

// 获取课程详情
const fetchCourseInfo = async () => {
  if (!chatInfo.courseId) {
    console.log('没有课程ID，不加载课程信息');
    return;
  }
  
  try {
    courseInfo.loading = true;
    courseInfo.error = null;
    
    console.log(`获取课程详情，课程ID: ${chatInfo.courseId}`);
    const res = await getCourseById(chatInfo.courseId);
    
    if (res && res.code === 1 && res.data) {
      console.log('获取课程详情成功, 完整响应:', JSON.stringify(res.data));
      
      // 更新课程信息
      courseInfo.id = res.data.id;
      courseInfo.userId = res.data.userId;
      courseInfo.userName = res.data.userName || res.data.teacherName || '未知教师'; // 增加备选字段名
      courseInfo.avatarUrl = res.data.avatarUrl;
      courseInfo.categoryName = res.data.categoryName || '未分类';
      courseInfo.courseName = res.data.courseName;
      courseInfo.description = res.data.description || '暂无描述';
      courseInfo.imageUrl = res.data.imageUrl;
      courseInfo.skillcoinPrice = res.data.skillcoinPrice;
      courseInfo.type = res.data.type || 1; // 课程类型，1=教授课程，2=学习课程
      courseInfo.courseType = res.data.courseType || res.data.type || 1; // 备用字段名
      
      // 检查当前用户是否为课程创建者（教师）
      const currentUserId = uni.getStorageSync('userInfo')?.id;
      courseInfo.isTeacher = currentUserId && String(currentUserId) === String(courseInfo.userId);
      
      // 更新聊天信息中的课程名称
      chatInfo.courseName = res.data.courseName;
      
      console.log('解析后的教师名称:', courseInfo.userName);
      console.log('课程类型:', courseInfo.type, '是否为教师:', courseInfo.isTeacher);
    } else {
      console.error('获取课程详情失败:', res);
      courseInfo.error = '获取课程信息失败';
    }
  } catch (err) {
    console.error('获取课程详情异常:', err);
    courseInfo.error = '获取课程信息失败';
  } finally {
    courseInfo.loading = false;
  }
};

// 查看课程详情
const viewCourseDetail = () => {
  // Use courseInfo.id if available, otherwise fallback to chatInfo.courseId
  const courseId = courseInfo.id || chatInfo.courseId;
  
  if (!courseId) {
    uni.showToast({
      title: '课程信息不完整',
      icon: 'none'
    });
    return;
  }
  
  console.log(`导航到课程详情页，课程ID: ${courseId}`);
  
  // 准备传递给课程详情页的参数
  const params = {
    id: courseId,
    title: encodeURIComponent(courseInfo.courseName || chatInfo.courseName || '未知课程'),
    type: 'teach', // 默认为教学类型
    userName: encodeURIComponent(teacherName.value),
    price: courseInfo.skillcoinPrice || 0,
    categoryName: encodeURIComponent(courseInfo.categoryName || ''),
    image: encodeURIComponent(courseInfo.imageUrl || '')
  };
  
  // 构建查询字符串
  const queryString = Object.entries(params)
    .filter(([_, value]) => value !== undefined && value !== 'undefined')
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
  
  uni.navigateTo({
    url: `/pages/item/item?${queryString}`,
    fail: (err) => {
      console.error('导航到课程详情页失败:', err);
      uni.showToast({
        title: '页面跳转失败',
        icon: 'none'
      });
    }
  });
};

// 发起教学
const startTeaching = () => {
  // 确保有会话ID
  if (!chatInfo.id) {
    uni.showToast({
      title: '聊天会话未初始化',
      icon: 'none'
    });
    return;
  }
  
  console.log(`发起教学，会话ID: ${chatInfo.id}`);
  
  // 显示确认对话框
  uni.showModal({
    title: '发起教学',
    content: `确定要为"${courseInfo.courseName || chatInfo.courseName}"课程发起教学吗？`,
    success: (res) => {
      if (res.confirm) {
        // 调用API函数发起教学邀请
        inviteCustomer(chatInfo.id)
          .then(res => {
            if (res && res.code === 1) {
              uni.showToast({
                title: '教学邀请已发送',
                icon: 'success'
              });
              
              // 添加系统通知消息
              const systemMessage = {
                id: `msg-${Date.now()}-system`,
                content: `📣 系统通知：您已发起「${courseInfo.courseName || chatInfo.courseName}」的教学邀请`,
                time: Date.now(),
                isSelf: false,
                isSystem: true
              };
              
              // 获取订单ID
              const orderId = res.data || '';
              console.log('获取到的订单ID:', orderId);
              
              // 创建邀请卡片数据（教师端也显示卡片）
              const orderInfo = {
                id: orderId, // 使用API返回的订单ID
                createTime: new Date().toISOString(),
                status: 1, // 待确认状态
                totalAmount: courseInfo.skillcoinPrice || 0
              };
              
              const courseData = {
                id: courseInfo.id || chatInfo.courseId,
                courseName: courseInfo.courseName || chatInfo.courseName,
                imageUrl: courseInfo.imageUrl || '',
                description: courseInfo.description || '暂无描述',
                skillcoinPrice: courseInfo.skillcoinPrice || 0
              };
              
              // 添加邀请卡片
              const invitationMessage = {
                id: `msg-${Date.now()}-invitation`,
                content: '教学邀请卡片',
                time: Date.now() + 100, // 确保排序在系统通知之后
                isSelf: false,
                isSender: true, // 标记为发送者，用于隐藏按钮
                isInvitation: true,
                invitationStatus: 'pending', // 设置初始状态为待确认
                invitationData: { 
                  course: courseData,
                  order: orderInfo
                }
              };
              
              // 添加消息到聊天列表
              messages.value.push(systemMessage);
              messages.value.push(invitationMessage);
              
              console.log('发送的邀请卡片消息:', invitationMessage);
              
              // 保存到本地存储
              saveLocalMessages();
              console.log('保存后的邀请消息列表:', messages.value.filter(msg => msg.isInvitation));
              
              // 滚动到最新消息
              nextTick(() => {
                scrollToBottom();
              });
              
              // 向聊天框添加一条教学确认消息
              const teachingMessage = `请确认您是否有时间参加「${courseInfo.courseName || chatInfo.courseName}」的教学？`;
              inputMessage.value = teachingMessage;
              handleSendMessage();
            } else {
              uni.showToast({
                title: res?.msg || '教学邀请失败',
                icon: 'none'
              });
            }
          })
          .catch(err => {
            console.error('发起教学邀请失败:', err);
            uni.showToast({
              title: '网络错误，请重试',
              icon: 'none'
            });
          });
      }
    }
  });
};

// 格式化订单时间
const formatOrderTime = (timestamp) => {
  if (!timestamp) return '未知时间';
  
  try {
    let date;
    // 处理字符串时间格式
    if (typeof timestamp === 'string') {
      date = new Date(timestamp);
      if (isNaN(date.getTime())) {
        // 尝试修复格式
        const fixedTimestamp = timestamp.replace(' ', 'T');
        date = new Date(fixedTimestamp);
      }
    } else {
      // 处理数字时间戳
      date = new Date(timestamp);
    }
    
    // 格式化为 YYYY-MM-DD HH:MM:SS
    if (!isNaN(date.getTime())) {
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const day = date.getDate().toString().padStart(2, '0');
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      const seconds = date.getSeconds().toString().padStart(2, '0');
      
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
    
    return '时间格式错误';
  } catch (e) {
    console.error('格式化订单时间失败:', e);
    return '时间格式错误';
  }
};

// 获取页面参数
onLoad((options) => {
  if (options.id) {
    chatInfo.id = options.id;
  }
  if (options.name) {
    chatInfo.name = options.name;
  }
  if (options.toUserId) {
    chatInfo.toUserId = options.toUserId;
  }
  if (options.courseId) {
    chatInfo.courseId = options.courseId;
  }
  if (options.courseName) {
    chatInfo.courseName = decodeURIComponent(options.courseName);
  }
  if (options.avatar) {
    chatInfo.avatar = decodeURIComponent(options.avatar);
  }
  
  // 加载当前用户信息
  const userInfoStorage = uni.getStorageSync('userInfo');
  if (userInfoStorage) {
    userInfo.id = userInfoStorage.id;
    userInfo.name = userInfoStorage.nickname || userInfoStorage.name || '我';
    userInfo.avatar = userInfoStorage.avatarUrl || userInfoStorage.avatar || userInfo.avatar;
    currentUserId.value = userInfoStorage.id;
    console.log('当前用户信息:', userInfo);
  }
  
  console.log('聊天信息:', chatInfo);
  
  uni.setNavigationBarTitle({
    title: chatInfo.name
  });
  
  // 获取课程详情
  fetchCourseInfo();
  
  // 初始化聊天会话（如果需要）
  initChatSession().then(() => {
    // 加载聊天记录
    loadChatHistory();
    
    // 初始化WebSocket连接
    initWebSocket();
  });
});

// 页面卸载时保存聊天记录（但不关闭WebSocket，因为它被共享）
onUnload(() => {
  saveLocalMessages();
  // 不再关闭WebSocket连接，而是清除回调
  if (wsClient.value) {
    wsClient.value.resetCallbacks();
  }
});

// 处理取消预约
const handleCancelReservation = (msg) => {
  // 确保有会话ID
  if (!chatInfo.id) {
    uni.showToast({
      title: '聊天会话未初始化',
      icon: 'none'
    });
    return;
  }
  
  // 显示确认对话框
  uni.showModal({
    title: '取消预约',
    content: `确定要取消「${msg.invitationData.course?.courseName || '未知课程'}」的预约吗？订单和会话中的消息将被删除。`,
    success: (res) => {
      if (res.confirm) {
        uni.showLoading({
          title: '取消中...'
        });
        
        // 调用API取消预约
        cancelReservation(chatInfo.id)
          .then(res => {
            uni.hideLoading();
            if (res && res.code === 1) {
              uni.showToast({
                title: '预约已取消',
                icon: 'success'
              });
              
              // 添加系统通知消息
              const systemMessage = {
                id: `msg-${Date.now()}-system`,
                content: `📣 系统通知：您已取消「${msg.invitationData.course?.courseName || '未知课程'}」的预约`,
                time: Date.now(),
                isSelf: false,
                isSystem: true
              };
              
              messages.value.push(systemMessage);
              
              // 更新邀请卡片状态
              msg.invitationData.order.status = 0; // 0表示已取消
              msg.invitationStatus = 'cancelled';
              
              // 保存到本地存储
              saveLocalMessages();
              
              // 滚动到最新消息
              nextTick(() => {
                scrollToBottom();
              });
              
              // 向聊天框添加一条消息提示 - 作为用户自己发送的消息
              const cancelMessage = {
                id: `msg-${Date.now()}`,
                content: `我已取消「${msg.invitationData.course?.courseName || '未知课程'}」的预约。`,
                time: Date.now() + 200, // 确保排序在系统通知之后
                isSelf: true, // 标记为自己发送的消息
                fromUserId: currentUserId.value
              };
              
              // 添加到消息列表
              messages.value.push(cancelMessage);
              saveLocalMessages();
              
              // 滚动到最新消息
              nextTick(() => {
                scrollToBottom();
              });
              
              // 发送消息到服务器
              sendMessageToServer(`我已取消「${msg.invitationData.course?.courseName || '未知课程'}」的预约。`);
            } else {
              uni.showToast({
                title: res?.msg || '取消预约失败',
                icon: 'none'
              });
            }
          })
          .catch(err => {
            uni.hideLoading();
            console.error('取消预约失败:', err);
            uni.showToast({
              title: '网络错误，请重试',
              icon: 'none'
            });
          });
      }
    }
  });
};

// 处理确认授课
const handleAcceptLectures = (msg) => {
  // 确保有会话ID
  if (!chatInfo.id) {
    uni.showToast({
      title: '聊天会话未初始化',
      icon: 'none'
    });
    return;
  }
  
  // 显示确认对话框
  uni.showModal({
    title: '确认授课',
    content: `确定要接受「${msg.invitationData.course?.courseName || '未知课程'}」的授课邀请吗？`,
    success: (res) => {
      if (res.confirm) {
        uni.showLoading({
          title: '处理中...'
        });
        
        // 调用API接受授课
        acceptLectures(chatInfo.id)
          .then(res => {
            uni.hideLoading();
            if (res && res.code === 1) {
              // 提取视频密钥
              const videoKey = res.data;
              console.log('获取到视频密钥:', videoKey);
              
              // 存储视频密钥，以便后续使用
              if (videoKey) {
                uni.setStorageSync(`video_key_${chatInfo.id}`, videoKey);
                
                // 将视频密钥添加到邀请卡片数据中
                msg.invitationData.videoKey = videoKey;
              }
              
              uni.showToast({
                title: '已确认授课',
                icon: 'success'
              });
              
              // 添加系统通知消息
              const systemMessage = {
                id: `msg-${Date.now()}-system`,
                content: `📣 系统通知：您已确认「${msg.invitationData.course?.courseName || '未知课程'}」的授课邀请，等待授课人创建视频会议`,
                time: Date.now(),
                isSelf: false,
                isSystem: true
              };
              
              messages.value.push(systemMessage);
              
              // 更新邀请卡片状态
              msg.invitationData.order.status = 2; // 2表示授课中
              msg.invitationStatus = 'teaching'; // 标记为授课中
              
              // 保存到本地存储
              saveLocalMessages();
              
              // 向聊天框添加一条消息提示 - 作为用户自己发送的消息
              const acceptMessage = {
                id: `msg-${Date.now()}`,
                content: `我已确认「${msg.invitationData.course?.courseName || '未知课程'}」的授课邀请，请创建视频会议。视频密钥：${videoKey}`,
                time: Date.now() + 200, // 确保排序在系统通知之后
                isSelf: true, // 标记为自己发送的消息
                fromUserId: currentUserId.value
              };
              
              // 添加到消息列表
              messages.value.push(acceptMessage);
              saveLocalMessages();
              
              // 滚动到最新消息
              nextTick(() => {
                scrollToBottom();
              });
              
              // 发送消息到服务器
              sendMessageToServer(`我已确认「${msg.invitationData.course?.courseName || '未知课程'}」的授课邀请，请创建视频会议。视频密钥：${videoKey}`);
            } else {
              uni.showToast({
                title: res?.msg || '确认授课失败',
                icon: 'none'
              });
            }
          })
          .catch(err => {
            uni.hideLoading();
            console.error('确认授课失败:', err);
            uni.showToast({
              title: '网络错误，请重试',
              icon: 'none'
            });
          });
      }
    }
  });
};
</script>

<style lang="scss">
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f5f5;
  position: relative;
}

.header {
  display: flex;
  align-items: center;
  padding: 10px 15px;
  background-color: #ffffff;
  border-bottom: 1px solid #eaeaea;
  height: 50px;
}

.back-button {
  padding: 5px 10px;
}

.header-title {
  flex: 1;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  color: #333333;
}

.header-right {
  padding: 5px 10px;
}

.iconfont {
  font-family: "iconfont";
  font-size: 24px;
  color: #333333;
}

.message-list {
  flex: 1;
  padding: 0 5px 10px 5px;
  height: calc(100vh - 60px);
  position: relative;
}

.loading-more {
  text-align: center;
  padding: 10px 0;
  color: #999999;
  font-size: 14px;
  margin-top: 5px;
}

.time-divider {
  text-align: center;
  margin: 15px 0;
}

.time-text {
  display: inline-block;
  padding: 3px 8px;
  background-color: rgba(0, 0, 0, 0.1);
  color: #666666;
  font-size: 12px;
  border-radius: 10px;
}

.message-item {
  margin-bottom: 15px;
}

.message-content {
  display: flex;
  align-items: flex-start;
  padding: 0 5px;
}

.message-self {
  flex-direction: row-reverse;
}

.message-system {
  justify-content: center;
  margin: 10px 0;
  width: 100%;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 20px;
  margin: 0 5px;
  background-color: #f0f0f0;
}

.bubble {
  max-width: 70%;
  padding: 10px 15px;
  background-color: #ffffff;
  border-radius: 15px;
  border-top-left-radius: 5px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  margin: 0 5px;
}

.bubble-self {
  background-color: #a0e75a;
  border-top-left-radius: 15px;
  border-top-right-radius: 5px;
}

.bubble-system {
  background-color: rgba(255, 255, 235, 0.9);
  border-radius: 18px;
  max-width: 90%;
  padding: 8px 16px;
  box-shadow: none;
  text-align: center;
  margin: 0 auto;
  border: 1px dashed rgba(0, 0, 0, 0.1);
}

.message-text {
  font-size: 16px;
  color: #333333;
  line-height: 1.4;
  word-break: break-word;
}

.system-text {
  font-size: 14px;
  color: #555555;
  font-weight: 500;
}

.message-bottom-space {
  height: 60px; /* 确保底部有足够空间，不被输入框遮挡 */
}

.input-area {
  display: flex;
  align-items: center;
  padding: 10px;
  background-color: #f8f8f8;
  border-top: 1px solid #eaeaea;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 60px;
  box-sizing: border-box;
}

.input-box {
  flex: 1;
  display: flex;
  align-items: center;
  background-color: #ffffff;
  border-radius: 20px;
  padding: 5px 10px;
  margin-right: 10px;
}

.message-input {
  flex: 1;
  height: 36px;
  font-size: 16px;
}

.emoji-button {
  padding: 0 5px;
  display: flex;
  align-items: center;
}

.send-button {
  background-color: #07c160;
  color: #ffffff;
  padding: 8px 15px;
  border-radius: 5px;
  font-size: 16px;
}

.emoji-panel {
  position: fixed;
  bottom: 60px;
  left: 0;
  right: 0;
  height: 200px;
  background-color: #ffffff;
  border-top: 1px solid #eaeaea;
  z-index: 99;
}

.emoji-container {
  height: 100%;
  padding: 10px;
}

.emoji-grid {
  display: flex;
  flex-wrap: wrap;
}

.emoji-item {
  width: 12.5%;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
  cursor: pointer;
}

.emoji-item:active {
  background-color: #f0f0f0;
  border-radius: 5px;
}

/* 课程卡片样式 */
.course-card {
  background-color: #ffffff;
  padding: 15px;
  margin: 0 0 15px 0;
  border-bottom: 1px solid #eaeaea;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.course-card-content {
  display: flex;
  align-items: center;
}

.course-image {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  background-color: #f0f0f0;
  margin-right: 12px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.course-info {
  flex: 1;
  overflow: hidden;
}

.course-name {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.course-meta {
  display: flex;
  align-items: center;
  margin-bottom: 4px;
}

.course-category {
  font-size: 12px;
  color: #666666;
  background-color: #f5f5f5;
  padding: 2px 6px;
  border-radius: 4px;
  margin-right: 8px;
}

.course-price {
  font-size: 12px;
  color: #ff6b6b;
  font-weight: 500;
}

.course-price-free {
  font-size: 12px;
  color: #4caf50;
  font-weight: 500;
}

.course-teacher {
  font-size: 12px;
  color: #666666;
  display: flex;
  align-items: center;
}

.teacher-label {
  color: #999999;
  margin-right: 4px;
}

.teacher-name {
  color: #4a6bff;
  font-weight: 500;
}

.course-buttons {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  margin-left: 10px;
}

.view-course-btn, .start-teaching-btn {
  background-color: #4a6bff;
  padding: 6px 12px;
  border-radius: 16px;
  text-align: center;
  min-width: 60px;
}

.start-teaching-btn {
  background-color: #ff6b6b;
}

.btn-text {
  color: white;
  font-size: 14px;
}

.course-card-loading {
  padding: 15px;
  text-align: center;
  font-size: 14px;
  color: #999999;
  background-color: #ffffff;
  margin-bottom: 10px;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  border-bottom: 1px solid #eaeaea;
}

/* 教学邀请卡片样式 */
.invitation-card {
  background-color: #ffffff;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin: 0 5px;
  width: 85%;
  max-width: 500px;
  border-left: 4px solid #4a6bff;
}

.invitation-card.cancelled {
  opacity: 0.8;
  border-left: 4px solid #999999;
}

.invitation-card.teaching {
  border-left: 4px solid #4caf50;
}

.invitation-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.invitation-title {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
}

.invitation-status {
  font-size: 12px;
  color: #ff9800;
  background-color: rgba(255, 152, 0, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
}

.invitation-status.status-cancelled {
  color: #999999;
  background-color: rgba(0, 0, 0, 0.05);
}

.invitation-status.status-teaching {
  color: #4caf50;
  background-color: rgba(76, 175, 80, 0.1);
}

.invitation-status.status-active {
  color: #4caf50;
  background-color: rgba(76, 175, 80, 0.1);
}

.invitation-course-info {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.invitation-course-image {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  margin-right: 10px;
}

.invitation-course-details {
  flex: 1;
}

.invitation-course-name {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 4px;
}

.invitation-course-price {
  font-size: 12px;
  color: #ff6b6b;
  font-weight: 500;
}

.invitation-order-info {
  margin-bottom: 10px;
}

.invitation-info-item {
  display: flex;
  margin-bottom: 6px;
}

.invitation-info-label {
  font-size: 12px;
  color: #999999;
  margin-right: 8px;
  min-width: 60px;
}

.invitation-info-value {
  font-size: 13px;
  color: #333333;
  flex: 1;
}

.invitation-info-value.description {
  font-size: 12px;
  color: #666666;
  margin-top: 2px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.invitation-info-value.video-key {
  font-size: 13px;
  color: #4a6bff;
  font-weight: 500;
  background-color: rgba(74, 107, 255, 0.1);
  padding: 2px 5px;
  border-radius: 4px;
  word-break: break-all;
}

.invitation-info-value.meeting-code {
  font-size: 13px;
  color: #4caf50;
  font-weight: 500;
  background-color: rgba(76, 175, 80, 0.1);
  padding: 2px 5px;
  border-radius: 4px;
  word-break: break-all;
}

.invitation-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding-top: 8px;
  border-top: 1px solid #f0f0f0;
}

.invitation-action-btn {
  padding: 8px 15px;
  border-radius: 20px;
  text-align: center;
  min-width: 100px;
  font-size: 14px;
  font-weight: 500;
  color: white;
}

.cancel-btn {
  background-color: #ff6b6b;
}

.confirm-btn {
  background-color: #4a6bff;
}
</style>