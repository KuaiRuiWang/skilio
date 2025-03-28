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
        <view class="message-content" :class="{ 'message-self': msg.isSelf }">
          <!-- 头像 -->
          <image 
            class="avatar" 
            :src="msg.isSelf ? userInfo.avatar : chatInfo.avatar" 
            mode="aspectFill"
          ></image>
          
          <!-- 消息内容 -->
          <view class="bubble" :class="{ 'bubble-self': msg.isSelf }">
            <text class="message-text">{{ msg.content }}</text>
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
import { sendMessage, getUnreadChatRecords, markAsRead } from '@/api/chat.js';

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
    uni.setStorageSync(`chat_messages_${chatInfo.id}`, JSON.stringify(messages.value));
    console.log(`聊天 ${chatInfo.id} 的消息已保存到本地缓存`);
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
      await markAsRead(chatInfo.id);
      return;
    }
    
    // 先获取未读消息，然后立即标记为已读
    // 这样做是因为后端会在标记已读时删除这些消息
    const res = await getUnreadChatRecords(chatInfo.id);
    if (res && res.code === 1 && res.data && res.data.length > 0) {
      // 获取最后一条本地消息的时间，用于去重
      const localMessages = getLocalMessages();
      const lastLocalMessageTime = localMessages.length > 0 
        ? localMessages[localMessages.length - 1].time 
        : 0;
      
      console.log(`获取到${res.data.length}条未读消息`);
      
      // 过滤掉可能重复的消息
      const newUnreadMessages = res.data.filter(msg => {
        // 根据创建时间或其他标识过滤
        const msgTime = new Date(msg.createTime).getTime();
        const isNewer = msgTime > lastLocalMessageTime;
        if (!isNewer) {
          console.log(`忽略较旧的消息:`, msg);
        }
        return isNewer;
      });
      
      if (newUnreadMessages.length > 0) {
        const unreadMessages = newUnreadMessages.map(msg => ({
          id: `msg-${Date.now()}-${msg.id}`,
          content: msg.message,
          time: new Date(msg.createTime).getTime(), // 确保是毫秒时间戳
          isSelf: false,
          fromUserId: msg.userId // 注意:后端返回的是userId而非fromUserId
        }));
        
        console.log('处理后的未读消息:', unreadMessages);
        
        // 添加到消息列表
        messages.value = [...messages.value, ...unreadMessages];
        saveLocalMessages();
        
        // 滚动到最新消息
        nextTick(() => {
          scrollToBottom();
        });
      } else {
        console.log('没有新的未读消息需要加载');
      }
      
      // 标记为已读 - 这会导致后端删除这些消息
      await markAsRead(chatInfo.id);
      console.log('消息已标记为已读，后端会删除这些消息');
      
      // 更新本地缓存的未读计数
      if (currentChat) {
        currentChat.unread = 0;
        uni.setStorageSync('chat_list', JSON.stringify(chatList));
        console.log('本地未读计数已更新为0');
      }
    } else {
      console.log('没有未读消息或获取失败');
      // 仍然标记为已读以确保状态一致
      await markAsRead(chatInfo.id);
    }
  } catch (err) {
    console.error('加载未读消息失败:', err);
    // 出错时也尝试标记为已读，确保状态一致性
    try {
      await markAsRead(chatInfo.id);
    } catch (markError) {
      console.error('标记为已读失败:', markError);
    }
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
    // 转换消息格式，确保正确设置isSelf属性
    messages.value = localMessages.map(msg => {
      // 明确判断消息是否由自己发送
      const isSelf = msg.isSelf || (msg.fromUserId && String(msg.fromUserId) === String(currentUserId.value));
      return {
        id: msg.id || `msg-${Date.now()}`,
        content: msg.content,
        time: msg.time,
        isSelf: isSelf,
        fromUserId: msg.fromUserId
      };
    });
    console.log(`从本地加载了 ${messages.value.length} 条消息`);
  }
  
  // 加载未读消息
  await loadUnreadMessages();
  
  // 滚动到最新消息
  nextTick(() => {
    scrollToBottom();
  });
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
    const messageObj = JSON.stringify({
      chatId: chatInfo.id,
      chatMessage: content,
      fromUserId: currentUserId.value,
      toUserId: chatInfo.toUserId,
      courseId: chatInfo.courseId
    });
    
    // 使用正确的参数格式发送请求
    const res = await sendMessage(chatInfo.toUserId, messageObj);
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
    
    // 使用uni-app的API尝试强制滚动
    try {
      const query = uni.createSelectorQuery();
      query.select('.message-list').boundingClientRect().exec((res) => {
        if (res && res[0]) {
          uni.pageScrollTo({
            scrollTop: res[0].height,
            duration: 100
          });
        }
      });
    } catch (e) {
      console.error('滚动失败', e);
    }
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
          return;
        }
      } else {
        message = data;
      }
      
      // 检查消息格式
      if (!message.chatId) {
        console.warn('消息格式不正确，缺少chatId:', message);
        return;
      }
      
      console.log(`当前聊天ID: ${chatInfo.id}, 消息chatId: ${message.chatId}`);
      
      // 只处理当前聊天室的消息
      if (String(message.chatId) === String(chatInfo.id)) {
        console.log('处理当前聊天的消息');
        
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
        
        const newMessage = {
          id: `msg-${Date.now()}`,
          content: chatContent,
          time: Date.now(),
          isSelf: isSelf,
          fromUserId: msgFromUserId
        };
        
        // 避免重复显示自己发送的消息
        // 检查最近的消息是否已经包含同样内容的自己的消息
        const recentMessages = messages.value.slice(-5);
        const isDuplicate = isSelf && recentMessages.some(msg => 
          msg.isSelf && 
          msg.content === chatContent && 
          Date.now() - msg.time < 5000
        );
        
        if (isDuplicate) {
          console.log('检测到重复消息，忽略');
          return;
        }
        
        console.log('添加新消息到聊天列表:', newMessage);
        messages.value.push(newMessage);
        saveLocalMessages();
        
        // 滚动到最新消息
        nextTick(() => {
          scrollToBottom();
        });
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
  
  // 加载聊天记录
  loadChatHistory();
  
  // 初始化WebSocket连接
  initWebSocket();
});

// 页面卸载时保存聊天记录（但不关闭WebSocket，因为它被共享）
onUnload(() => {
  saveLocalMessages();
  // 不再关闭WebSocket连接，而是清除回调
  if (wsClient.value) {
    wsClient.value.resetCallbacks();
  }
});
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
  padding: 10px 5px;
  height: calc(100vh - 60px);
}

.loading-more {
  text-align: center;
  padding: 10px 0;
  color: #999999;
  font-size: 14px;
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

.message-text {
  font-size: 16px;
  color: #333333;
  line-height: 1.4;
  word-break: break-word;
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
</style>