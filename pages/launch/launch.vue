<template>
  <view class="container">
    <!-- 顶部Logo和标题 -->
    <view class="header">
      <image class="logo" src="/static/logo.png"></image>
      <text class="app-name">Skilio</text>
      <text class="slogan">技能交换 成就彼此</text>
    </view>

    <!-- 登录面板 -->
    <view class="auth-panel">
      <view class="panel-header">
        <text class="panel-title">登录</text>
        <text class="panel-subtitle">欢迎回来，请登录您的账号</text>
      </view>
      
      <!-- 安卓端账号密码登录表单 -->
      <view v-if="isAndroid" class="form">
        <view class="input-wrapper">
          <view class="input-box">
            <view class="icon-wrapper">
              <uni-icons type="person" size="22" color="#4a6cf7"></uni-icons>
            </view>
            <input 
              class="input" 
              type="text" 
              v-model="loginForm.username" 
              placeholder="请输入用户名"
            />
          </view>
        </view>
        
        <view class="input-wrapper">
          <view class="input-box">
            <view class="icon-wrapper">
              <uni-icons type="locked" size="22" color="#4a6cf7"></uni-icons>
            </view>
            <input 
              class="input" 
              type="password" 
              v-model="loginForm.password" 
              placeholder="请输入密码"
            />
          </view>
        </view>
        
        <view class="forgot-password">
          <text class="link">忘记密码？</text>
        </view>
        
        <button class="login-btn" @click="handleAndroidLogin" :disabled="isLoading">
          {{ isLoading ? '登录中...' : '登录' }}
        </button>
      </view>
      
      <!-- 微信小程序一键登录按钮 -->
      <view v-else class="form">
        <button 
          class="login-btn wechat-btn" 
          open-type="getUserInfo" 
          @getuserinfo="handleWxLogin" 
          :disabled="isLoading"
        >
          <uni-icons class="wechat-icon" type="weixin" size="24" color="#ffffff"></uni-icons>
          {{ isLoading ? '登录中...' : '微信一键登录' }}
        </button>
      </view>
      
      <!-- 底部注册入口 -->
      <view class="panel-footer">
        <text class="footer-text">还没有账号？</text>
        <text class="footer-link" @click="goToRegister">立即注册</text>
      </view>
    </view>

    <!-- 功能介绍 -->
    <view class="features">
      <view class="feature-item">
        <uni-icons class="feature-icon" type="staff" size="28" color="#4a6cf7"></uni-icons>
        <text class="feature-text">分享技能</text>
      </view>
      <view class="feature-item">
        <uni-icons class="feature-icon" type="refresh" size="28" color="#4a6cf7"></uni-icons>
        <text class="feature-text">交换学习</text>
      </view>
      <view class="feature-item">
        <uni-icons class="feature-icon" type="upload" size="28" color="#4a6cf7"></uni-icons>
        <text class="feature-text">共同成长</text>
      </view>
    </view>

    <!-- 加载提示框 -->
    <view class="loading-mask" v-if="isLoading">
      <view class="loading-content">
        <view class="loading-spinner"></view>
        <text class="loading-text">{{ loadingText }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import request from '@/utils/request.js'
import { getUserInfo } from '@/api/user.js'
import { ref, onMounted } from 'vue'

// 页面状态控制
const isLoading = ref(false) // 加载状态
const loadingText = ref('请稍候...') // 加载提示文本
const LOGIN_TIMEOUT = 15000 // 登录超时时间（毫秒）

// 登录表单数据
const loginForm = ref({
  username: 'lisi',
  password: '1'
})

// 平台判断
const isAndroid = ref(false)

// 获取平台信息
const getPlatform = () => {
  try {
    const systemInfo = uni.getSystemInfoSync()
    isAndroid.value = systemInfo.platform === 'android'
  } catch (e) {
    console.error('获取平台信息失败:', e)
    // 默认设置为非安卓平台
    isAndroid.value = false
  }
}

// 页面加载时获取平台信息
onMounted(() => {
  getPlatform()
})

/**
 * 检查用户登录状态
 * 如果存在有效的token，则直接跳转到首页
 */
const checkLoginStatus = () => {
  const token = uni.getStorageSync('token')
  if (token && token.trim() !== '') { 
    uni.switchTab({ url: "/pages/home/home" })
  }
}

/**
 * 跳转到注册页面
 */
const goToRegister = () => {
  uni.navigateTo({
    url: '/pages/register/register'
  })
}

/**
 * 将位置信息存储到本地缓存
 * @param {number} longitude - 经度
 * @param {number} latitude - 纬度
 */
const storeLocation = (longitude, latitude) => {
  uni.setStorageSync('userLongitude', longitude)
  uni.setStorageSync('userLatitude', latitude)
}

/**
 * 获取用户当前位置信息
 * @returns {Promise} 返回包含位置信息的Promise对象
 * @throws {Error} 定位失败时抛出错误
 */
const getLocationInfo = () => {
  return new Promise((resolve, reject) => {
    uni.getLocation({
      type: 'wgs84', // 使用WGS84坐标系
      success: (res) => {
        storeLocation(res.longitude, res.latitude)
        resolve(res)
      },
      fail: (error) => {
        console.error('定位失败', error)
        reject(error)
      }
    })
  })
}

/**
 * 检查是否已获得位置权限
 * @returns {Promise<boolean>} 返回是否已授权的Promise对象
 * @throws {Error} 获取设置失败时抛出错误
 */
const checkLocationPermission = () => {
  return new Promise((resolve, reject) => {
    // 判断平台
    const platform = uni.getSystemInfoSync().platform
    
    if (platform === 'android') {
      // 安卓端直接返回true，因为安卓端会在getLocation时自动请求权限
      resolve(true)
    } else {
      // 微信小程序端使用getSetting检查权限
      uni.getSetting({
        success: (res) => {
          if (!res.authSetting['scope.userLocation']) {
            resolve(false)
          } else {
            resolve(true)
          }
        },
        fail: (error) => {
          console.error('获取设置失败', error)
          reject(error)
        }
      })
    }
  })
}

/**
 * 请求用户授权位置权限
 * @returns {Promise} 返回授权结果的Promise对象
 * @throws {Error} 授权失败时抛出错误
 */
const requestLocationAuth = () => {
  return new Promise((resolve, reject) => {
    // 判断平台
    const platform = uni.getSystemInfoSync().platform
    
    if (platform === 'android') {
      // 安卓端直接resolve，因为权限会在getLocation时请求
      resolve()
    } else {
      // 微信小程序端使用authorize请求权限
      uni.authorize({
        scope: 'scope.userLocation',
        success: () => {
          resolve()
        },
        fail: (error) => {
          console.error('授权失败', error)
          reject(error)
        }
      })
    }
  })
}

/**
 * 处理完整的位置获取流程
 * 包括权限检查、请求授权和获取位置信息
 * @returns {Promise<boolean>} 返回位置获取是否成功的Promise对象
 */
const handleLocationProcess = async () => {
  try {
    // 检查是否已有位置权限
    const hasPermission = await checkLocationPermission()
    if (!hasPermission) {
      // 如果没有权限，请求授权
      await requestLocationAuth()
    }
    // 获取位置信息
    await getLocationInfo()
    return true
  } catch (error) {
    console.error('位置处理失败', error)
    // 如果是安卓端，可能是用户拒绝了权限，返回false但不影响登录流程
    if (uni.getSystemInfoSync().platform === 'android') {
      return false
    }
    throw error
  }
}

/**
 * 处理安卓端账号密码登录
 */
const handleAndroidLogin = () => {
  if (!loginForm.value.username || !loginForm.value.password) {
    uni.showToast({
      title: '请输入用户名和密码',
      icon: 'none',
      duration: 2000
    })
    return
  }

  // 设置加载状态
  loadingText.value = '登录中，请稍候...'
  isLoading.value = true
  
  // 设置超时处理
  const timeoutId = setTimeout(() => {
    isLoading.value = false
    uni.showToast({
      title: '登录超时，请重试',
      icon: 'none',
      duration: 2000
    })
  }, LOGIN_TIMEOUT)

  // 获取基础URL
  const baseUrl = getApp().globalData.baseUrl

  // 发送登录请求
  uni.request({
    url: `${baseUrl}/wxUser/user/android-login`,
    method: "POST",
    data: {
      username: loginForm.value.username,
      password: loginForm.value.password
    },
    success: async (res) => {
      clearTimeout(timeoutId)
      const token = res.data.data?.token
      if (token) {
        try {
          // 保存token
          uni.setStorageSync('token', token)
          // 获取用户信息
          await getUserInfo(true)
          
          // 获取位置信息
          await handleLocationProcess()
          // 跳转到首页
          uni.switchTab({ url: "/pages/home/home" })
        } catch (error) {
          console.error('登录流程失败:', error)
          uni.showToast({
            title: '登录失败，请重试',
            icon: 'none',
            duration: 2000
          })
        }
      } else {
        uni.showToast({
          title: '用户名或密码错误',
          icon: 'none',
          duration: 2000
        })
      }
      isLoading.value = false
    },
    fail: (error) => {
      console.error('登录请求失败:', error)
      clearTimeout(timeoutId)
      isLoading.value = false
      uni.showToast({
        title: '网络错误，请重试',
        icon: 'none',
        duration: 2000
      })
    }
  })
}

/**
 * 处理微信小程序登录
 */
const handleWxLogin = () => {
  // 设置加载状态
  loadingText.value = '登录中，请稍候...'
  isLoading.value = true
  
  // 设置超时处理
  const timeoutId = setTimeout(() => {
    isLoading.value = false
    uni.showToast({
      title: '登录超时，请重试',
      icon: 'none',
      duration: 2000
    })
  }, LOGIN_TIMEOUT)

  // 获取基础URL
  const baseUrl = getApp().globalData.baseUrl

  uni.login({
    provider: 'weixin',
    onlyAuthorize: true,
    success: function (event) {
      const { code } = event
      // 发送登录请求
      uni.request({
        url: `${baseUrl}/user/login`,
        method: "POST",
        data: { code },
        success: async (res) => {
          clearTimeout(timeoutId)
          const token = res.data.data?.token
          if (token) {
            try {
              // 保存token
              uni.setStorageSync('token', token)
              // 获取用户信息
              await getUserInfo(true)
              
              // 获取位置信息
              await handleLocationProcess()
              // 跳转到首页
              uni.switchTab({ url: "/pages/home/home" })
            } catch (error) {
              console.error('登录流程失败:', error)
              uni.showToast({
                title: '登录失败，请重试',
                icon: 'none',
                duration: 2000
              })
            }
          } else {
            uni.showToast({
              title: '登录失败，请重试',
              icon: 'none',
              duration: 2000
            })
          }
          isLoading.value = false
        },
        fail: (error) => {
          console.error('登录请求失败:', error)
          clearTimeout(timeoutId)
          isLoading.value = false
          uni.showToast({
            title: '网络错误，请重试',
            icon: 'none',
            duration: 2000
          })
        }
      })
    },
    fail: (error) => {
      console.error('微信登录失败:', error)
      clearTimeout(timeoutId)
      isLoading.value = false
      uni.showToast({
        title: '登录失败，请重试',
        icon: 'none',
        duration: 2000
      })
    }
  })
}

// 页面加载时检查登录状态
checkLoginStatus()
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 0 50rpx;
}

/* 顶部区域 */
.header {
  width: 100%;
  text-align: center;
  margin-top: 100rpx;
  margin-bottom: 60rpx;
}

.logo {
  width: 160rpx;
  height: 160rpx;
  border-radius: 40rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 10rpx 25rpx rgba(0, 0, 0, 0.15);
}

.app-name {
  display: block;
  font-size: 56rpx;
  color: #333;
  font-weight: 700;
  margin-bottom: 10rpx;
  letter-spacing: 2rpx;
}

.slogan {
  display: block;
  font-size: 30rpx;
  color: #666;
}

/* 登录面板 */
.auth-panel {
  width: 100%;
  background-color: #fff;
  border-radius: 24rpx;
  padding: 50rpx 40rpx;
  box-shadow: 0 15rpx 35rpx rgba(0, 0, 0, 0.1);
  margin-bottom: 60rpx;
}

.panel-header {
  margin-bottom: 40rpx;
  text-align: center;
}

.panel-title {
  display: block;
  font-size: 42rpx;
  color: #333;
  font-weight: 700;
  margin-bottom: 15rpx;
}

.panel-subtitle {
  font-size: 28rpx;
  color: #666;
}

/* 表单样式 */
.form {
  margin-bottom: 30rpx;
}

.input-wrapper {
  position: relative;
  margin-bottom: 30rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 100rpx;
}

.input-box {
  flex: 1;
  height: 100rpx;
  border-radius: 12rpx;
  background-color: #f5f7fa;
  overflow: hidden;
  transition: all 0.3s;
  display: flex;
  flex-direction: row;
  align-items: center;
  border: 2rpx solid transparent;
}

.input-box:focus-within {
  border-color: #4a6cf7;
  background-color: #ffffff;
  box-shadow: 0 4rpx 12rpx rgba(74, 108, 247, 0.1);
}

.icon-wrapper {
  width: 70rpx;
  height: 70rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.input {
  flex: 1;
  height: 100%;
  padding: 0 30rpx 0 10rpx;
  font-size: 30rpx;
  color: #333;
  background-color: transparent;
}

/* 忘记密码 */
.forgot-password {
  text-align: right;
  margin-bottom: 30rpx;
}

.forgot-password .link {
  font-size: 26rpx;
  color: #4a6cf7;
}

/* 按钮样式 */
.login-btn {
  width: 100%;
  height: 100rpx;
  border-radius: 50rpx;
  background: linear-gradient(135deg, #4a6cf7 0%, #3b5fe8 100%);
  color: #fff;
  font-size: 32rpx;
  font-weight: 600;
  letter-spacing: 2rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 20rpx rgba(74, 108, 247, 0.3);
  transition: all 0.3s;
}

.login-btn:active {
  transform: translateY(2rpx);
  box-shadow: 0 4rpx 10rpx rgba(74, 108, 247, 0.2);
}

.login-btn[disabled] {
  background: #c4c9d9;
  box-shadow: none;
}

.wechat-btn {
  background: linear-gradient(135deg, #44d64a 0%, #10b614 100%);
  box-shadow: 0 8rpx 20rpx rgba(16, 182, 20, 0.3);
}

.wechat-icon {
  margin-right: 15rpx;
}

/* 底部导航 */
.panel-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 40rpx;
}

.footer-text {
  font-size: 28rpx;
  color: #666;
}

.footer-link {
  font-size: 28rpx;
  color: #4a6cf7;
  font-weight: 600;
  margin-left: 10rpx;
}

/* 功能介绍 */
.features {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 40rpx;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.7);
  padding: 30rpx 20rpx;
  border-radius: 16rpx;
  width: 30%;
  box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.06);
}

.feature-icon {
  margin-bottom: 15rpx;
}

.feature-text {
  font-size: 26rpx;
  color: #666;
}

/* 加载提示框 */
.loading-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.loading-content {
  background: white;
  padding: 40rpx;
  border-radius: 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.loading-spinner {
  width: 60rpx;
  height: 60rpx;
  border: 6rpx solid #f3f3f3;
  border-top: 6rpx solid #4a6cf7;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 20rpx;
}

.loading-text {
  font-size: 28rpx;
  color: #333;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>