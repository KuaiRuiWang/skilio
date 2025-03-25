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
          @confirm="sendMessage"
          :focus="inputFocus"
        />
        <view class="emoji-button" @click="toggleEmojiPanel">
          <text class="iconfont">😀</text>
        </view>
      </view>
      <view class="send-button" @click="sendMessage">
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

// 聊天信息
const chatInfo = reactive({
  id: '',
  name: '',
  avatar: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png'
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

// 获取页面参数
onLoad((options) => {
  if (options.id) {
    chatInfo.id = options.id;
  }
  if (options.name) {
    chatInfo.name = options.name;
  }
  uni.setNavigationBarTitle({
    title:chatInfo.name
  })
  // 加载聊天记录
  loadChatHistory();
});

// 加载聊天记录
const loadChatHistory = () => {
  // 模拟加载聊天记录
  const mockMessages = [
    {
      id: 1,
      content: '你好，最近在忙什么呢？',
      time: Date.now() - 3600000 * 24,
      isSelf: false
    },
    {
      id: 2,
      content: '我在开发一个新的App，你呢？',
      time: Date.now() - 3600000 * 23,
      isSelf: true
    },
    {
      id: 3,
      content: '我在准备一个项目方案，周末有空一起讨论吗？',
      time: Date.now() - 3600000 * 2,
      isSelf: false
    },
    {
      id: 4,
      content: '可以啊，周六下午怎么样？',
      time: Date.now() - 3600000,
      isSelf: true
    },
    {
      id: 5,
      content: '好的，到时候我们在咖啡厅见面吧',
      time: Date.now() - 1800000,
      isSelf: false
    }
  ];
  
  messages.value = mockMessages;
  
  // 滚动到最新消息
  nextTick(() => {
    scrollToBottom();
    // 添加延时确保滚动生效
    setTimeout(() => {
      scrollToBottom();
    }, 300);
  });
};

// 加载更多历史消息
const loadMoreMessages = () => {
  if (isLoading.value) return;
  
  isLoading.value = true;
  
  // 模拟加载更多消息
  setTimeout(() => {
    const oldMessages = [
      {
        id: 'old-1',
        content: '上次我们讨论的那个问题解决了吗？',
        time: Date.now() - 3600000 * 48,
        isSelf: false
      },
      {
        id: 'old-2',
        content: '是的，已经解决了，谢谢你的建议',
        time: Date.now() - 3600000 * 47,
        isSelf: true
      }
    ];
    
    messages.value = [...oldMessages, ...messages.value];
    isLoading.value = false;
  }, 1000);
};

// 发送消息
const sendMessage = () => {
  if (!inputMessage.value.trim()) return;
  
  const newMessage = {
    id: `msg-${Date.now()}`,
    content: inputMessage.value,
    time: Date.now(),
    isSelf: true
  };
  
  messages.value.push(newMessage);
  inputMessage.value = '';
  
  // 关闭表情面板
  showEmojiPanel.value = false;
  
  // 滚动到最新消息
  nextTick(() => {
    scrollToBottom();
    // 添加延时确保滚动生效
    setTimeout(() => {
      scrollToBottom();
    }, 300);
    
    // 通过切换focus状态来重新获取焦点
    inputFocus.value = false;
    setTimeout(() => {
      inputFocus.value = true;
    }, 200);
  });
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