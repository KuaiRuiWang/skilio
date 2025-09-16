<template>
	<view class="message-container">
	
		
		<!-- 搜索框 -->
		<view class="search-box">
			<view class="search-input">
				<image class="search-icon" src="/static/icons/搜索_填充.png"></image>
				<input type="text" placeholder="搜索消息"/>
			</view>
		</view>
		
		<!-- 加载中状态 -->
		<view class="loading-state" v-if="loading">
			<image src="/static/icons/loading.gif" mode="aspectFit" class="loading-icon"></image>
			<text class="loading-text">正在加载聊天记录...</text>
		</view>
		
		<!-- 错误状态 -->
		<view class="error-state" v-else-if="error">
			<image src="/static/icons/error.png" mode="aspectFit" class="error-icon"></image>
			<text class="error-title">加载失败</text>
			<text class="error-message">{{ error }}</text>
			<view class="error-btn" @click="fetchChatList">重新加载</view>
		</view>
		
		<!-- 消息列表 -->
		<scroll-view 
			scroll-y 
			class="message-list" 
			v-else-if="chatList.length > 0"
			@scrolltolower="loadMore"
			refresher-enabled
			:refresher-triggered="refreshing"
			@refresherrefresh="onRefresh"
			refresher-background="#f8f9fc"
		>
			<view 
				class="message-item"
				v-for="(item, index) in chatList" 
				:key="index"
				@click="handleChat(index)"
				hover-class="message-item-hover"
			>
				<!-- 头像区域 -->
				<view class="avatar-area">
					<image 
						:src="item.avatar" 
						class="avatar" 
						mode="aspectFill" 
						lazy-load
					></image>
					<view class="badge" v-if="item.unread > 0">{{ item.unread > 99 ? '99+' : item.unread }}</view>
				</view>
				
				<!-- 内容区域 -->
				<view class="content-area">
					<!-- 用户名和时间 -->
					<view class="message-header">
						<text class="username">{{ item.name }}</text>
						<text class="time">{{ item.time }}</text>
					</view>
					
					<!-- 课程标签 -->
					<view class="course-label" v-if="item.courseName">
						<image class="course-icon" src="/static/icons/课程.png"></image>
						<text class="course-name">
							<text class="course-icon-text">课程</text>
							{{ item.courseName }}
						</text>
					</view>
					
					<!-- 最后一条消息 -->
					<view class="message-preview">
						<text class="message-text" :class="{'unread': item.unread > 0}">{{ item.lastMessage }}</text>
					</view>
				</view>
			</view>
			
			<!-- 加载更多 -->
			<view class="load-more" v-if="hasMore">
				<text class="load-more-text">加载更多...</text>
			</view>
		</scroll-view>
		
		<!-- 空状态 -->
		<view class="empty-state" v-else>
			<image src="/static/empty-message.png" mode="aspectFit" class="empty-icon"></image>
			<text class="empty-title">暂无消息</text>
			<text class="empty-desc">快去找老师交流学习吧</text>
			<view class="action-button" @click="goToHome">
				<text class="button-text">浏览课程</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { getChatSessionsList, createSessions } from '@/api/chat.js'
import WebSocketClient from '@/utils/websocket.js'
import config from '@/config/index.js'
import { onLoad, onUnload, onShow } from '@dcloudio/uni-app'

// 聊天列表数据
const chatList = ref([])
const loading = ref(false)
const error = ref(null)
const currentUserId = ref(null)
const refreshing = ref(false)
const hasMore = ref(false)
const wsClient = ref(null)

// 从本地缓存加载聊天列表
const loadChatListFromCache = () => {
  try {
    const cachedChatList = uni.getStorageSync('chat_list');
    if (cachedChatList) {
      return JSON.parse(cachedChatList);
    }
  } catch (e) {
    console.error('从缓存加载聊天列表失败:', e);
  }
  return null;
};

// 将聊天列表保存到本地缓存
const saveChatListToCache = () => {
  try {
    uni.setStorageSync('chat_list', JSON.stringify(chatList.value));
    console.log('聊天列表已保存到本地缓存');
  } catch (e) {
    console.error('保存聊天列表到缓存失败:', e);
  }
};

// 从本地缓存加载聊天消息历史
const loadChatMessagesFromCache = (chatId) => {
  try {
    const cachedMessages = uni.getStorageSync(`chat_messages_${chatId}`);
    if (cachedMessages) {
      return JSON.parse(cachedMessages);
    }
  } catch (e) {
    console.error(`加载聊天 ${chatId} 的消息历史失败:`, e);
  }
  return [];
};

// 保存聊天消息到本地缓存
const saveChatMessageToCache = (chatId, message) => {
  try {
    console.log(`保存消息到缓存，聊天ID:${chatId}，消息:`, message);
    
    // 获取现有消息
    const messages = loadChatMessagesFromCache(chatId);
    
    // 提取消息内容 - 兼容多种字段名
    const messageContent = message.chatMessage || message.lastMessage || message.message || '';
    if (!messageContent) {
      console.warn('消息内容为空，不保存到缓存');
      return;
    }
    
    // 获取当前用户ID
    const userInfo = uni.getStorageSync('userInfo');
    const currentUserId = userInfo?.id;
    
    // 从消息中提取发送者ID
    const fromUserId = message.fromUserId || message.userId || null;
    
    // 判断消息是否是自己发送的
    const isSelf = fromUserId && String(fromUserId) === String(currentUserId);
    console.log(`消息方向判断 - 发送者ID: ${fromUserId}, 当前用户ID: ${currentUserId}, 是否自己发送: ${isSelf}`);
    
    // 检查是否为重复消息
    const recentMessagesForCheck = messages.slice(-10); // 检查最近10条消息
    const isDuplicate = recentMessagesForCheck.some(msg => {
      // 检查消息内容和发送者是否相同
      const contentMatches = msg.content === messageContent;
      const senderMatches = (isSelf && msg.isSelf) || 
                           (!isSelf && !msg.isSelf && msg.fromUserId === fromUserId);
      // 检查时间是否接近（10秒内）
      const timeClose = Date.now() - msg.time < 10000;
      
      return contentMatches && senderMatches && timeClose;
    });
    
    if (isDuplicate) {
      console.log('检测到重复消息，不添加到缓存');
      return;
    }
    
    // 添加新消息
    messages.push({
      id: `msg-${Date.now()}`,
      content: messageContent,
      time: Date.now(),
      fromUserId: fromUserId,
      isSelf: isSelf // 正确判断消息是否来自自己
    });
    
    // 只保留最近100条消息
    const limitedMessages = messages.slice(-100);
    
    // 保存到缓存
    uni.setStorageSync(`chat_messages_${chatId}`, JSON.stringify(limitedMessages));
    console.log(`聊天 ${chatId} 的消息已保存到本地缓存`);
  } catch (e) {
    console.error(`保存聊天 ${chatId} 的消息失败:`, e);
  }
};

// 从缓存中获取当前用户ID
const getUserIdFromCache = () => {
  try {
    const userInfo = uni.getStorageSync('userInfo')
    if (userInfo && userInfo.id) {
      currentUserId.value = userInfo.id
      console.log('当前用户ID:', currentUserId.value)
      return userInfo.id
    } else {
      console.warn('用户信息不存在或没有ID')
      return null
    }
  } catch (err) {
    console.error('获取用户ID失败:', err)
    return null
  }
}

// 初始化WebSocket连接
const initWebSocket = () => {
  if (!currentUserId.value) {
    console.error('未找到用户ID，无法初始化WebSocket');
    return;
  }
  
  console.log('初始化WebSocket连接，用户ID:', currentUserId.value);
  
  // 使用单例模式获取WebSocket实例
  wsClient.value = WebSocketClient.getInstance({
    url: `${config.wsUrl}/wxWebSocket/${currentUserId.value}`,
    reconnectInterval: 5000,
    maxReconnectAttempts: 5
  });
  
  // 重置回调，避免多次添加
  wsClient.value.resetCallbacks();
  
  // 设置WebSocket连接成功回调
  wsClient.value.onOpen(() => {
    console.log('message.vue: WebSocket连接成功');
  });
  
  // 设置消息处理回调
  wsClient.value.onMessage((data) => {
    try {
      console.log('message.vue 收到WebSocket消息:', data);
      
      // 检查消息是否为字符串
      let message;
      if (typeof data === 'string') {
        // 尝试解析JSON
        try {
          message = JSON.parse(data);
          console.log('消息解析结果:', message);
        } catch (parseError) {
          console.error('JSON解析失败:', parseError);
          console.log('原始消息内容:', data);
          // 如果不是JSON格式，可能是普通文本消息
          if (data.includes('chatId') && data.includes('chatMessage')) {
            // 尝试提取关键信息
            const chatIdMatch = data.match(/chatId[":\s]+([^,\s}]+)/);
            const chatMessageMatch = data.match(/chatMessage[":\s]+([^,\s}]+)/);
            const fromUserIdMatch = data.match(/fromUserId[":\s]+([^,\s}]+)/);
            
            if (chatIdMatch && chatMessageMatch) {
              message = {
                chatId: chatIdMatch[1].replace(/['"]/g, ''),
                chatMessage: chatMessageMatch[1].replace(/['"]/g, ''),
                fromUserId: fromUserIdMatch ? fromUserIdMatch[1].replace(/['"]/g, '') : null
              };
              console.log('手动解析的消息:', message);
            } else {
              console.warn('无法从文本中提取消息内容');
              return;
            }
          } else {
            console.warn('无法处理的消息格式');
            return;
          }
        }
      } else if (typeof data === 'object') {
        // 如果已经是对象，直接使用
        message = data;
      } else {
        console.warn('未知的消息类型:', typeof data);
        return;
      }
      
      // 检查是否是会话创建通知
      if (message.type === 'chat_created' || message.type === 'new_session') {
        console.log('收到会话创建通知，刷新聊天列表');
        // 刷新聊天列表
        fetchChatList();
        return;
      }
      
      // 检查消息格式
      if (!message || (!message.chatId && !message.sessionId)) {
        console.warn('消息格式不正确，缺少chatId或sessionId:', message);
        return;
      }
      
      console.log('开始处理消息:', message);
      
      // 更新聊天列表
      updateChatList(message);
      
      // 增加一个强制刷新UI的方法
      setTimeout(() => {
        uni.$emit('forceUIUpdate', { timestamp: Date.now() });
      }, 100);
      
    } catch (err) {
      console.error('处理WebSocket消息失败:', err);
      console.log('消息数据:', data);
    }
  });
  
  // 设置连接关闭回调
  wsClient.value.onClose(() => {
    console.log('WebSocket连接已关闭');
  });
  
  // 设置错误处理回调
  wsClient.value.onError((err) => {
    console.error('WebSocket错误:', err);
  });
  
  // 连接WebSocket，因为是单例，如果已连接则不会重复连接
  wsClient.value.connect();
  console.log('WebSocket连接已初始化');
};

// 更新聊天列表
const updateChatList = (message) => {
  console.log('准备更新聊天列表:', message);
  
  // 处理不同格式的消息
  let chatId, lastMessage, fromUserId;
  
  if (message.chatId || message.sessionId) {
    chatId = message.chatId || message.sessionId;
    // 处理不同的消息字段名称
    lastMessage = message.chatMessage || message.lastMessage || message.message || '';
    fromUserId = message.fromUserId || message.userId || null;
  } else {
    console.warn('无效的消息格式:', message);
    return;
  }
  
  console.log(`更新聊天 ${chatId}, 消息: ${lastMessage}, 发送者: ${fromUserId}`);
  
  // 查找对应的聊天项
  const chatIndex = chatList.value.findIndex(item => String(item.id) === String(chatId));
  if (chatIndex === -1) {
    console.warn(`未找到ID为 ${chatId} 的聊天，将刷新聊天列表`);
    // 可能需要刷新聊天列表获取最新数据
    fetchChatList();
    return;
  }
  
  console.log(`找到聊天项，索引: ${chatIndex}, 当前最后消息: ${chatList.value[chatIndex].lastMessage}`);
  
  // 检查是否为重复消息（防止同一消息被处理多次）
  if (lastMessage === chatList.value[chatIndex].lastMessage) {
    // 加载更多内容检查，比如检查最后处理时间是否接近
    const lastProcessTime = chatList.value[chatIndex]._lastProcessTime || 0;
    const now = Date.now();
    if (now - lastProcessTime < 5000) { // 5秒内的相同消息视为重复
      console.log('检测到重复消息处理，忽略');
      return;
    }
  }
  
  // 记录消息处理时间
  chatList.value[chatIndex]._lastProcessTime = Date.now();
  
  // 更新最后一条消息
  chatList.value[chatIndex].lastMessage = lastMessage;
  chatList.value[chatIndex].time = formatTime(new Date());
  
  // 确保课程名称存在 - 如果后端未提供，保留现有的
  if (message.courseId && !chatList.value[chatIndex].courseName) {
    // 如果消息包含课程ID但当前聊天项无课程名，尝试查找对应课程
    chatList.value[chatIndex].courseId = message.courseId;
    chatList.value[chatIndex].courseName = chatList.value[chatIndex].courseName || '未知课程';
    console.log(`更新聊天 ${chatId} 的课程名称为: ${chatList.value[chatIndex].courseName}`);
  }
  
  // 检查消息发送者是否为当前用户
  const isFromCurrentUser = fromUserId && String(fromUserId) === String(currentUserId.value);
  console.log(`消息发送者检查 - 发送者: ${fromUserId}, 当前用户: ${currentUserId.value}, 是当前用户: ${isFromCurrentUser}`);
  
  // 只有当消息不是当前用户发送的时候，才增加未读计数
  if (!isFromCurrentUser) {
    chatList.value[chatIndex].unread = (chatList.value[chatIndex].unread || 0) + 1;
    console.log(`聊天 ${chatId} 未读消息数增加到: ${chatList.value[chatIndex].unread}`);
  } else {
    console.log(`消息由当前用户发送，不增加未读计数`);
  }
  
  // 强制刷新UI
  chatList.value = JSON.parse(JSON.stringify(chatList.value));
  console.log('聊天列表已更新，强制刷新UI');
  
  // 将消息保存到本地缓存
  saveChatMessageToCache(chatId, {
    chatId,
    chatMessage: lastMessage,
    fromUserId
  });
  
  // 保存更新后的聊天列表到缓存
  saveChatListToCache();
  
  // 使用正确的方式强制更新UI
  setTimeout(() => {
    // 触发自定义事件来刷新UI
    uni.$emit('forceUIUpdate', { timestamp: Date.now() });
  }, 100);
  
  // 确保列表已更新
  nextTick(() => {
    console.log('nextTick: 确保UI已刷新');
  });
};

// 获取聊天列表数据
const fetchChatList = async () => {
  loading.value = true
  error.value = null
  
  try {
    // 确保有用户ID才请求数据
    if (!currentUserId.value) {
      const userId = getUserIdFromCache()
      if (!userId) {
        error.value = '用户未登录'
        loading.value = false
        return
      }
    }
    
    // 先尝试从缓存加载
    const cachedList = loadChatListFromCache();
    if (cachedList && cachedList.length > 0) {
      chatList.value = cachedList;
      console.log('从缓存加载了聊天列表');
    }
    
    // 然后从服务器获取最新数据
    const res = await getChatSessionsList()
    if (res && res.code === 1 && res.data) {
      console.log('服务器返回的聊天会话数据:', res.data);
      chatList.value = res.data.map(chat => {
        // 确保课程名称不为空
        const courseName = chat.courseName || '未知课程';
        console.log(`聊天ID: ${chat.id}, 课程名称: ${courseName}`);
        
        return {
          id: chat.id,
          name: chat.toUserName,
          avatar: chat.toUserAvatarUrl || 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png',
          lastMessage: chat.lastMessage,
          time: formatTime(chat.updateTime),
          unread: chat.unReadCount,
          courseId: chat.courseId,
          courseName: courseName,
          toUserId: chat.toUserId
        };
      })
      
      // 保存到本地缓存
      saveChatListToCache();
      
      // 初始化WebSocket连接
      initWebSocket()
      
      // 示例：设置是否有更多数据
      hasMore.value = chatList.value.length >= 10
    } else {
      error.value = '获取聊天列表失败'
      console.error('获取聊天列表返回错误', res)
    }
  } catch (err) {
    error.value = '获取聊天列表失败'
    console.error('获取聊天列表异常', err)
    throw err // 重新抛出错误，让上层catch处理
  } finally {
    loading.value = false
    refreshing.value = false // 确保无论成功或失败都重置刷新状态
  }
}

// 下拉刷新处理
const onRefresh = () => {
  refreshing.value = true
  fetchChatList().then(() => {
    refreshing.value = false
    uni.stopPullDownRefresh()
  }).catch(err => {
    console.error('刷新失败:', err)
    refreshing.value = false
    uni.stopPullDownRefresh()
  })
}

// 加载更多数据
const loadMore = () => {
  if (!hasMore.value || loading.value) return
  
  // 示例：这里可以实现分页加载更多数据
  console.log('加载更多聊天记录')
  // 加载更多数据的逻辑...
}

// 格式化时间显示
const formatTime = (timeString) => {
  if (!timeString) return ''
  
  const date = new Date(timeString)
  const now = new Date()
  const diff = now - date
  
  // 今天内
  if (diff < 24 * 60 * 60 * 1000 && date.getDate() === now.getDate()) {
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
  }
  
  // 昨天
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (date.getDate() === yesterday.getDate() && date.getMonth() === yesterday.getMonth() && date.getFullYear() === yesterday.getFullYear()) {
    return '昨天'
  }
  
  // 一周内
  if (diff < 7 * 24 * 60 * 60 * 1000) {
    const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
    return days[date.getDay()]
  }
  
  // 更早
  return `${date.getMonth() + 1}月${date.getDate()}日`
}

// 创建聊天会话
const createChatSession = async (courseId, toUserId) => {
  try {
    // 确保有当前用户ID和课程ID
    if (!currentUserId.value) {
      console.error('当前用户ID为空，无法创建聊天');
      return null;
    }
    
    if (!courseId || !toUserId) {
      console.error('缺少必要参数：courseId或toUserId');
      return null;
    }
    
    console.log(`创建聊天会话: 课程ID=${courseId}, 接收者ID=${toUserId}`);
    
    // 创建会话数据
    const sessionData = {
      courseId: courseId,
      toUserId: toUserId
    };
    
    // 调用API创建会话
    const res = await createSessions(sessionData);
    if (res && res.code === 1) {
      console.log('创建聊天会话成功:', res);
      // 刷新聊天列表
      await fetchChatList();
      return res.data;
    } else {
      console.error('创建聊天会话失败:', res);
      uni.showToast({
        title: '创建聊天失败，请重试',
        icon: 'none'
      });
      return null;
    }
  } catch (err) {
    console.error('创建聊天会话异常:', err);
    uni.showToast({
      title: '创建聊天失败，请重试',
      icon: 'none'
    });
    return null;
  }
};

// 从课程开始聊天
const startChatFromCourse = async (courseId, toUserId, toUserName, courseName) => {
  try {
    // 查找是否已有与该用户的聊天
    const existingChat = chatList.value.find(chat => 
      String(chat.toUserId) === String(toUserId) && 
      String(chat.courseId) === String(courseId)
    );
    
    if (existingChat) {
      // 已有聊天，直接跳转
      console.log('找到现有聊天:', existingChat);
      handleNavigateToChat(existingChat);
      return true;
    }
    
    // 创建新聊天
    console.log('没有找到现有聊天，创建新聊天');
    const newSessionId = await createChatSession(courseId, toUserId);
    if (newSessionId) {
      // 刷新后应该有新聊天了，再次查找
      await fetchChatList();
      const newChat = chatList.value.find(chat => 
        String(chat.toUserId) === String(toUserId) && 
        String(chat.courseId) === String(courseId)
      );
      
      if (newChat) {
        handleNavigateToChat(newChat);
        return true;
      } else {
        // 手动构建聊天项并跳转
        const manualChat = {
          id: newSessionId,
          toUserId: toUserId,
          name: toUserName,
          courseId: courseId,
          courseName: courseName,
          avatar: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png',
          unread: 0
        };
        handleNavigateToChat(manualChat);
        return true;
      }
    }
    return false;
  } catch (err) {
    console.error('从课程开始聊天失败:', err);
    return false;
  }
};

// 导航到聊天页面
const handleNavigateToChat = (chatItem) => {
  uni.navigateTo({
    url: `/pages/chat/chat?id=${chatItem.id}&name=${chatItem.name}&toUserId=${chatItem.toUserId}&courseId=${chatItem.courseId}&courseName=${encodeURIComponent(chatItem.courseName)}&avatar=${encodeURIComponent(chatItem.avatar)}`,
    success: () => {
      console.log('跳转成功');
      // 清除未读消息数
      chatItem.unread = 0;
      // 保存更新后的聊天列表到缓存
      saveChatListToCache();
    },
    fail: (err) => {
      console.error('跳转失败', err);
      uni.showToast({
        title: '跳转聊天页面失败',
        icon: 'none'
      });
    }
  });
};

// 添加点击处理函数
const handleChat = (index) => {
  const chatItem = chatList.value[index];
  handleNavigateToChat(chatItem);
};

// 跳转到首页
const goToHome = () => {
  uni.switchTab({
    url: '/pages/home/home'
  })
}

// 下拉刷新处理
const handleRefresh = () => {
  fetchChatList().then(() => {
    uni.stopPullDownRefresh()
  }).catch(err => {
    console.error('刷新失败:', err)
    uni.stopPullDownRefresh()
  })
}

// 检查登录状态
const checkLoginStatus = () => {
  const token = uni.getStorageSync('token')
  if (!token) {
    uni.showToast({
      title: '您尚未登录，请先登录',
      icon: 'none',
      duration: 2000
    })
    
    setTimeout(() => {
      uni.navigateTo({
        url: '/pages/launch/launch'
      })
    }, 1500)
    return false
  }
  return true
}

// 页面显示时检查是否需要刷新
onShow(() => {
  console.log('message页面显示，检查是否需要刷新聊天列表');
  
  // 检查本地存储标记
  try {
    const needRefresh = uni.getStorageSync('needRefreshChatList');
    if (needRefresh) {
      console.log('检测到刷新标记，刷新聊天列表');
      fetchChatList();
      // 重置标记
      uni.setStorageSync('needRefreshChatList', false);
    }
  } catch (e) {
    console.error('检查刷新标记失败:', e);
  }
  
  // 检查全局变量标记
  const app = getApp();
  if (app && app.globalData && app.globalData.needRefreshChatList) {
    console.log('检测到全局刷新标记，刷新聊天列表');
    fetchChatList();
    app.globalData.needRefreshChatList = false;
  }
  
  // 确保WebSocket连接正常
  if (currentUserId.value) {
    // 检查WebSocket连接状态
    if (wsClient.value) {
      const status = wsClient.value.connectionStatus();
      console.log('WebSocket连接状态检查:', status);
      
      if (status !== 'OPEN') {
        console.log('WebSocket连接已断开，重新初始化');
        initWebSocket();
      } else {
        console.log('WebSocket连接正常，无需重连');
      }
    } else {
      console.log('WebSocket客户端未初始化，初始化中...');
      initWebSocket();
    }
    
    // 无论如何，强制刷新一次UI
    setTimeout(() => {
      chatList.value = JSON.parse(JSON.stringify(chatList.value));
      console.log('页面切换时强制刷新UI');
    }, 300);
  }
});

onMounted(() => {
  // 获取用户ID并检查登录状态
  if (checkLoginStatus()) {
    getUserIdFromCache()
    fetchChatList()
  }
  
  // 监听用户信息更新
  uni.$on('userInfoUpdated', () => {
    getUserIdFromCache()
    fetchChatList()
  })
  
  // 监听聊天列表刷新事件
  uni.$on('refreshChatList', (data) => {
    console.log('收到聊天列表刷新事件:', data);
    // 如果是接收方，就刷新列表
    if (data && data.toUserId && String(data.toUserId) === String(currentUserId.value)) {
      console.log('当前用户是接收方，刷新聊天列表');
      fetchChatList();
    } else {
      console.log('当前用户不是接收方，无需刷新');
    }
  })
  
  // 监听全局刷新事件（App.vue转发的）
  uni.$on('global:refreshChatList', (data) => {
    console.log('收到全局聊天列表刷新事件:', data);
    // 如果是接收方，就刷新列表
    if (data && data.toUserId && String(data.toUserId) === String(currentUserId.value)) {
      console.log('当前用户是接收方，刷新聊天列表');
      fetchChatList();
    } else {
      console.log('当前用户不是接收方，无需刷新');
    }
  })
  
  // 监听强制UI更新事件
  uni.$on('forceUIUpdate', (data) => {
    console.log('收到强制UI更新事件:', data);
    // 强制重新渲染列表
    chatList.value = JSON.parse(JSON.stringify(chatList.value));
    
    // 确保UI已更新
    nextTick(() => {
      console.log('强制UI更新完成');
    });
  })
})

onUnmounted(() => {
  // 移除事件监听
  uni.$off('userInfoUpdated')
  uni.$off('refreshChatList')
  uni.$off('global:refreshChatList')
  uni.$off('forceUIUpdate')
  
  // 确保重置刷新状态
  refreshing.value = false
  
  // 不再关闭WebSocket连接，而是清除回调
  if (wsClient.value) {
    wsClient.value.resetCallbacks();
  }
})

// 页面卸载时清理
onUnload(() => {
  console.log('message页面卸载，清理WebSocket状态')
  // 重置刷新状态
  refreshing.value = false
  
  // 清除WebSocket回调，避免内存泄漏
  if (wsClient.value) {
    wsClient.value.resetCallbacks()
  }
})

// 定义页面下拉刷新
defineExpose({
  onPullDownRefresh: handleRefresh,
  startChatFromCourse // 导出此方法供外部调用
})
</script>

<style lang="scss">
page {
  background-color: #f8f9fc;
}

.message-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* 顶部导航 */
.header {
  background: linear-gradient(135deg, #4a6bff, #2e54ff);
  height: 56px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  position: relative;
}

.title {
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
}

/* 搜索框 */
.search-box {
  padding: 10px 15px;
  background-color: #ffffff;
  border-bottom: 1px solid rgba(0,0,0,0.05);
}

.search-input {
  height: 36px;
  background-color: #f2f3f7;
  border-radius: 18px;
  display: flex;
  align-items: center;
  padding: 0 15px;
}

.search-icon {
  width: 16px;
  height: 16px;
  margin-right: 6px;
  opacity: 0.6;
}

.search-input input {
  flex: 1;
  height: 36px;
  font-size: 14px;
  color: #333;
}

/* 消息列表 */
.message-list {
  flex: 1;
  padding: 8px 0;
}

.message-item {
  display: flex;
  padding: 15px 20px;
  background-color: #ffffff;
  margin: 5px 12px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  position: relative;
}

.message-item-hover {
  background-color: #f2f3f7;
}

/* 头像区域 */
.avatar-area {
  position: relative;
  margin-right: 12px;
}

.avatar {
  width: 50px;
  height: 50px;
  border-radius: 25px;
  background-color: #f0f0f0;
  border: 2px solid #ffffff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.badge {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 18px;
  height: 18px;
  line-height: 18px;
  text-align: center;
  background-color: #ff4b4b;
  color: white;
  font-size: 11px;
  font-weight: bold;
  border-radius: 9px;
  padding: 0 5px;
  border: 2px solid #ffffff;
  box-shadow: 0 1px 2px rgba(255,75,75,0.3);
}

/* 内容区域 */
.content-area {
  flex: 1;
  overflow: hidden;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.username {
  font-size: 16px;
  color: #333333;
  font-weight: 600;
}

.time {
  font-size: 12px;
  color: #999999;
}

.course-label {
  display: flex;
  align-items: center;
  margin-bottom: 6px;
  padding: 2px 0;
}

.course-icon {
  width: 14px;
  height: 14px;
  margin-right: 4px;
  opacity: 0.9;
}

.course-name {
  font-size: 12px;
  color: #4a6bff;
  background-color: rgba(74,107,255,0.1);
  padding: 3px 10px;
  border-radius: 10px;
  max-width: 85%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(74,107,255,0.1);
}

.course-icon-text {
  color: #2e54ff;
  font-weight: 600;
  font-size: 11px;
  margin-right: 4px;
  padding-right: 4px;
  border-right: 1px solid rgba(74,107,255,0.3);
}

.message-preview {
  width: 100%;
}

.message-text {
  font-size: 14px;
  color: #666666;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}

.unread {
  color: #333333;
  font-weight: 500;
}

/* 加载更多 */
.load-more {
  text-align: center;
  padding: 15px 0;
}

.load-more-text {
  font-size: 12px;
  color: #999999;
}

/* 加载中状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 50px 0;
}

.loading-icon {
  width: 60px;
  height: 60px;
  margin-bottom: 15px;
}

.loading-text {
  font-size: 14px;
  color: #999999;
}

/* 错误状态 */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 50px 20px;
}

.error-icon {
  width: 60px;
  height: 60px;
  margin-bottom: 15px;
}

.error-title {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 8px;
}

.error-message {
  font-size: 14px;
  color: #999999;
  text-align: center;
  margin-bottom: 20px;
}

.error-btn {
  background-color: #4a6bff;
  color: white;
  font-size: 14px;
  padding: 8px 20px;
  border-radius: 20px;
  box-shadow: 0 2px 5px rgba(74,107,255,0.3);
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
}

.empty-icon {
  width: 120px;
  height: 120px;
  margin-bottom: 20px;
}

.empty-title {
  font-size: 18px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 10px;
}

.empty-desc {
  font-size: 14px;
  color: #999999;
  margin-bottom: 25px;
}

.action-button {
  background: linear-gradient(135deg, #4a6bff, #2e54ff);
  padding: 12px 30px;
  border-radius: 25px;
  box-shadow: 0 4px 10px rgba(74,107,255,0.25);
}

.button-text {
  color: white;
  font-size: 14px;
  font-weight: 500;
}
</style>