<template>
  <view class="container">
    <!-- 封面设计 -->
    <view class="header">
      <image class="logo" src="/static/logo.png"></image>
      <text class="slogan">Skilio技能交换 成就彼此</text>
      <view class="skill-icons">
        <image class="icon" src="/static/icons/code.png"></image>
        <image class="icon" src="/static/icons/music.png"></image>
        <image class="icon" src="/static/icons/design.png"></image>
      </view>
    </view>

    <!-- 微信登录按钮 -->
    <button class="login-btn" open-type="getUserInfo" @getuserinfo="handleLogin">
      微信一键登录
    </button>
  </view>
</template>

<script setup>
const token = uni.getStorageSync('token')
// 检查 token 是否存在且不为空字符串
if (token && token.trim() !== '') { 
  uni.switchTab({ url: "/pages/home/home" })
}

const handleLogin = () => {
  uni.login({
    provider: 'weixin',
    onlyAuthorize: true,
    success: function (event) {
      const { code } = event
      uni.request({
        url: getApp().globalData.baseUrl + '/user/login',
        method: "POST",
        data: { code },
        success: async (res) => {
          const token = res.data.data?.token
          if (token) {
            uni.setStorageSync('token', token)
            uni.switchTab({ url: "/pages/home/home" })
          }
        }
      });
    }
  })
}
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  background: linear-gradient(180deg, #e0f7fa 0%, #ffffff 100%);
}

.header {
  margin-top: 100rpx;
  text-align: center;
}

.logo {
  width: 180rpx;
  height: 180rpx;
  margin-bottom: 30rpx;
}

.slogan {
  display: block;
  font-size: 34rpx;
  color: #1e88e5;
  margin-bottom: 50rpx;
}

.skill-icons {
  display: flex;
  justify-content: center;
  gap: 40rpx;
}

.icon {
  width: 70rpx;
  height: 70rpx;
}

.login-btn {
  position: fixed;
  bottom: 80rpx;
  width: 75%;
  height: 85rpx;
  line-height: 85rpx;
  border-radius: 42.5rpx;
  background: #009688;
  color: white;
  font-size: 30rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
}

.wx-icon {
  width: 40rpx;
  height: 40rpx;
  margin-right: 20rpx;
}
</style>