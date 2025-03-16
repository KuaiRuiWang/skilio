<script>
	export default {
		globalData: {
			baseUrl: 'http://localhost:8080/wxUser'
		},
		onLaunch: function() {
			console.log('App Launch')
			// 每次冷启动时清空 token
			uni.removeStorageSync('token')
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
