<script>
import config from '@/config/index.js'

export default {
	globalData: {
		baseUrl: config.baseUrl
	},
	onLaunch: function() {
		console.log('App Launch')
		// 每次冷启动时清空 token
		uni.removeStorageSync('token')
		
		// 全局事件转发 - 确保跨页面消息通信
		// 监听refreshChatList事件，并重新广播
		uni.$on('refreshChatList', (data) => {
			console.log('App.vue 接收并转发 refreshChatList 事件:', data)
			// 稍微延迟转发，避免在同一页面重复接收
			setTimeout(() => {
				uni.$emit('global:refreshChatList', data)
			}, 100)
		})
	},
	onShow: function() {
		console.log('App Show')
	},
	onHide: function() {
		console.log('App Hide')
	},
}
</script>

<style>
	/*每个页面公共css */
</style>
