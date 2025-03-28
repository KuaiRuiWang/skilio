<template>
  <view class="ai-chat-container">
    <!-- 顶部导航栏 -->
    <view class="header">
      <text class="title">
        <text class="skil">Skil</text><text class="io">io</text><text class="assistant"> AI 助手</text>
      </text>
    </view>
    
    <!-- 聊天消息区域 -->
    <scroll-view 
      class="chat-messages" 
      scroll-y="true" 
      :scroll-top="scrollTop"
      :scroll-with-animation="true"
      @scrolltoupper="loadMoreMessages"
      :scroll-anchoring="true"
      id="chat-scroll"
    >
      <view class="message-list">
        <view 
          v-for="(message, index) in messages" 
          :key="index" 
          class="message-item"
          :class="message.isUser ? 'user-message' : 'ai-message'"
        >
          <view class="avatar" :class="message.isUser ? 'user-avatar' : 'ai-avatar'">
            <image 
              :src="message.isUser ? userAvatar : aiAvatar" 
              @error="handleImageError(message)"
              mode="aspectFill"
              lazy-load
            ></image>
          </view>
          <view class="message-content">
            <text class="message-text">{{ message.content }}</text>
          </view>
        </view>
      </view>
    </scroll-view>
    
    <!-- 底部输入区域 -->
    <view class="input-area">
      <input 
        class="message-input" 
        v-model="inputMessage" 
        placeholder="请输入您的问题..." 
        confirm-type="send"
        @confirm="sendMessage"
        cursor-spacing="10"
        :focus="inputFocus"
        ref="messageInput"
      />
      <button class="send-button" @click="sendMessage">发送</button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { getAIMessage } from '@/api/ai';

// 聊天消息数组
const messages = ref([
  { content: '你好，我是AI助手，有什么可以帮助你的吗？', isUser: false },
]);

// 用户输入的消息
const inputMessage = ref('');

// 滚动位置
const scrollTop = ref(0);

// 头像
const userAvatar = ref('/static/profile/user.png');
const aiAvatar = ref('/static/icons/aislogo.png');

// 输入框引用
const messageInput = ref(null);

// 添加一个控制输入框焦点的状态变量
const inputFocus = ref(true);

// 发送消息
const sendMessage = async () => {
  if (!inputMessage.value.trim()) return;
  
  // 添加用户消息
  messages.value.push({
    content: inputMessage.value,
    isUser: true
  });
  
  // 清空输入框
  const userQuestion = inputMessage.value;
  inputMessage.value = '';
  
  // 滚动到底部
  scrollToBottom();
  
  try {
    // 调用真实的AI API
    const response = await getAIMessage({
      userInput: userQuestion,
      model: 'qwen-plus'
    });
    
    messages.value.push({
      content: response,
      isUser: false
    });
  } catch (error) {
    // 处理错误情况
    messages.value.push({
      content: '抱歉，我现在遇到了一些问题，请稍后再试。',
      isUser: false
    });
    console.error('AI API调用失败:', error);
  }
  
  // 再次滚动到底部
  scrollToBottom();
  
  // 将焦点重新设置到输入框
  focusOnInput();
};

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    // 使用延时确保DOM已更新
    setTimeout(() => {
      const query = uni.createSelectorQuery();
      query.select('#chat-scroll').boundingClientRect();
      query.selectAll('.message-item').boundingClientRect();
      query.exec(function(res) {
        if (res && res[0] && res[1]) {
          const scrollViewHeight = res[0].height;
          const messagesHeight = res[1].reduce((total, item) => total + item.height, 0);
          scrollTop.value = messagesHeight > scrollViewHeight ? messagesHeight : 0;
        } else {
          scrollTop.value = 9999999;
        }
      });
    }, 100);
  });
};

// 将焦点设置到输入框
const focusOnInput = () => {
  nextTick(() => {
    // 通过切换焦点状态来重新触发focus
    inputFocus.value = false;
    setTimeout(() => {
      inputFocus.value = true;
    }, 100);
  });
};

// 加载更多历史消息
const loadMoreMessages = () => {
  // 这里可以实现加载更多历史消息的逻辑
  console.log('加载更多历史消息');
};

// 处理图片加载错误
const handleImageError = (message) => {
  // 如果头像加载失败，使用默认图标
  if (message.isUser) {
    userAvatar.value = '/static/profile/user.png';
  } else {
    aiAvatar.value = '/static/icons/aislogo.png';
  }
};

// 监听键盘高度变化
const keyboardHeight = ref(0);
uni.onKeyboardHeightChange((res) => {
  keyboardHeight.value = res.height;
});

onMounted(() => {
  // 初始化时滚动到底部
  scrollToBottom();
  // 初始化时聚焦输入框
  focusOnInput();
  
  // 监听页面显示
  uni.onAppShow(() => {
    // 页面显示时重新聚焦输入框
    focusOnInput();
  });
  
  // 监听页面隐藏
  uni.onAppHide(() => {
    // 页面隐藏时失去焦点
    inputFocus.value = false;
  });
});
</script>

<style lang="scss">
.ai-chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f8f9fc;
  position: relative;
  
  .header {
    height: 88rpx;
    background-color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 30rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    position: sticky;
    top: 0;
    z-index: 10;
    padding-top: env(safe-area-inset-top);
    
    .title {
      font-size: 32rpx;
      font-weight: bold;
      
      .skil {
        color: #4a6bff;
      }
      
      .io {
        color: #ff6b4a;
      }
      
      .assistant {
        color: #4a6bff;
      }
    }
  }
  
  .chat-messages {
    flex: 1;
    padding: 20rpx;
    box-sizing: border-box;
    overflow-y: auto;
    padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
    
    .message-list {
      display: flex;
      flex-direction: column;
      width: 100%;
      
      .message-item {
        display: flex;
        margin-bottom: 30rpx;
        width: 100%;
        box-sizing: border-box;
        padding: 0 10rpx;
        
        .avatar {
          min-width: 70rpx;
          width: 70rpx;
          height: 70rpx;
          border-radius: 50%;
          overflow: hidden;
          box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f5f5f5;
          
          image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          
          text {
            font-size: 28rpx;
            font-weight: bold;
          }
        }
        
        .user-avatar {
          background-color: white;
          
          text {
            color: white;
          }
        }
        
        .ai-avatar {
          text {
            color: white;
          }
        }
        
        .message-content {
          max-width: 70%;
          padding: 20rpx;
          border-radius: 10rpx;
          margin: 0 20rpx;
          word-break: break-all;
          box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
          
          .message-text {
            font-size: 28rpx;
            line-height: 1.6;
            white-space: pre-wrap;
          }
        }
      }
      
      .user-message {
        flex-direction: row-reverse;
        justify-content: flex-start;
        
        .message-content {
          background-color: #4a6bff;
          color: #ffffff;
          border-radius: 20rpx 0 20rpx 20rpx;
          margin-right: 20rpx;
        }
      }
      
      .ai-message {
        .message-content {
          background-color: #ffffff;
          color: #333333;
          border-radius: 0 20rpx 20rpx 20rpx;
          border-left: 4rpx solid #ff6b4a;
        }
      }
    }
  }
  
  .input-area {
    padding: 20rpx;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    border-top: 1rpx solid #e0e0e0;
    box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.03);
    position: sticky;
    bottom: 0;
    z-index: 10;
    padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
    
    .message-input {
      flex: 1;
      height: 72rpx;
      background-color: #f5f5f5;
      border-radius: 36rpx;
      padding: 0 30rpx;
      font-size: 28rpx;
      border: 1rpx solid #e8e8e8;
      margin-bottom: env(safe-area-inset-bottom);
    }
    
    .send-button {
      width: 120rpx;
      height: 72rpx;
      background: linear-gradient(135deg, #4a6bff 0%, #5e7cff 100%);
      color: #ffffff;
      border-radius: 36rpx;
      margin-left: 20rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28rpx;
      box-shadow: 0 4rpx 10rpx rgba(74, 107, 255, 0.2);
      margin-bottom: env(safe-area-inset-bottom);
    }
  }
}
</style>
