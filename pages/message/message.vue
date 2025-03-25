<template>
	<view class="message-container">
		<view class="header">
			<text class="header-title">消息列表</text>
		</view>
		
		<view class="message-list">
			<view class="chat-item" v-for="(item, index) in chatList" :key="index" @click="handleChat(index)">
				<view class="avatar-container">
					<image class="avatar" :src="item.avatar" mode="aspectFill"></image>
					<view class="badge" v-if="item.unread > 0">{{ item.unread > 99 ? '99+' : item.unread }}</view>
				</view>
				<view class="content">
					<view class="content-header">
						<text class="name">{{ item.name }}</text>
						<text class="time">{{ item.time }}</text>
					</view>
					<view class="content-body">
						<text class="message" :class="{ 'message-unread': item.unread > 0 }">{{ item.lastMessage }}</text>
					</view>
				</view>
			</view>
		</view>
		
		<view class="no-message" v-if="chatList.length === 0">
			<image class="empty-icon" src="/static/empty-message.png" mode="aspectFit"></image>
			<text class="empty-text">暂无消息</text>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 聊天列表数据
const chatList = ref([
  {
    id: 1,
    name: '张三',
    avatar: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png',
    lastMessage: '你好，最近在忙什么呢？',
    time: '12:30',
    unread: 2
  },
  {
    id: 2,
    name: '李四',
    avatar: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png',
    lastMessage: '周末一起去看电影吧！',
    time: '昨天',
    unread: 0
  },
  {
    id: 3,
    name: '王五',
    avatar: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png',
    lastMessage: '项目进展如何了？需要我帮忙吗？',
    time: '星期一',
    unread: 5
  }
])

// 添加点击处理函数
const handleChat = (index) => {
  console.log('点击了聊天项：', index)
  const chatItem = chatList.value[index]
  
  uni.navigateTo({
    url: `/pages/chat/chat?id=${chatItem.id}&name=${chatItem.name}`,
    success: () => {
      console.log('跳转成功')
      // 清除未读消息数
      chatList.value[index].unread = 0
    },
    fail: (err) => {
      console.error('跳转失败', err)
      uni.showModal({
        title: '跳转失败',
        content: JSON.stringify(err),
        showCancel: false
      })
    }
  })
}

onMounted(() => {
  // 检查页面是否存在
  try {
    const pages = getCurrentPages()
    console.log('当前页面栈:', pages)
  } catch (e) {
    console.error('获取页面栈失败', e)
  }
})
</script>

<style lang="scss">
.message-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f5f5;
}

.header {
  padding: 15px 20px;
  background-color: #ffffff;
  border-bottom: 1px solid #eaeaea;
}

.header-title {
  font-size: 18px;
  font-weight: bold;
  color: #333333;
}

.message-list {
  flex: 1;
}

.chat-item {
  display: flex;
  padding: 15px 20px;
  background-color: #ffffff;
  border-bottom: 1px solid #f0f0f0;
  align-items: center;
}

.avatar-container {
  position: relative;
  margin-right: 15px;
}

.avatar {
  width: 50px;
  height: 50px;
  border-radius: 25px;
  background-color: #f0f0f0;
}

.badge {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 18px;
  height: 18px;
  line-height: 18px;
  text-align: center;
  background-color: #ff5a5f;
  color: white;
  font-size: 12px;
  border-radius: 9px;
  padding: 0 5px;
}

.content {
  flex: 1;
  overflow: hidden;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.name {
  font-size: 16px;
  color: #333333;
  font-weight: 500;
}

.time {
  font-size: 12px;
  color: #999999;
}

.message {
  font-size: 14px;
  color: #666666;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.message-unread {
  color: #333333;
  font-weight: 500;
}

.no-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 50px;
}

.empty-icon {
  width: 100px;
  height: 100px;
  margin-bottom: 20px;
}

.empty-text {
  font-size: 16px;
  color: #999999;
}
</style>