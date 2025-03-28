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

    <!-- 根据平台显示不同的登录方式 -->
    <block v-if="isAndroid">
      <!-- 安卓端账号密码登录表单 -->
      <view class="login-form">
        <input 
          class="input" 
          type="text" 
          v-model="username" 
          placeholder="请输入用户名"
        />
        <input 
          class="input" 
          type="password" 
          v-model="password" 
          placeholder="请输入密码"
        />
        <button class="login-btn" @click="handleAndroidLogin" :disabled="isLoading">
          {{ isLoading ? '登录中...' : '登录' }}
        </button>
      </view>
    </block>
    <block v-else>
      <!-- 微信小程序一键登录按钮 -->
      <button class="login-btn" open-type="getUserInfo" @getuserinfo="handleWxLogin" :disabled="isLoading">
        {{ isLoading ? '登录中...' : '微信一键登录' }}
      </button>
    </block>

    <!-- 加载提示框 -->
    <view class="loading-mask" v-if="isLoading">
      <view class="loading-content">
        <view class="loading-spinner"></view>
        <text class="loading-text">登录中，请稍候...</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import request from '@/utils/request.js'
import {getUserInfo} from '@/api/user.js'
import { ref, onMounted } from 'vue'

// 加载状态
const isLoading = ref(false)
// 登录超时时间（毫秒）
const LOGIN_TIMEOUT = 15000
// 安卓端登录表单数据
const username = ref('')
const password = ref('')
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
  if (!username.value || !password.value) {
    uni.showToast({
      title: '请输入用户名和密码',
      icon: 'none',
      duration: 2000
    })
    return
  }

  // 设置加载状态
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
    url: baseUrl + '/user/android-login',
    method: "POST",
    data: {
      username: username.value,
      password: password.value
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
        url: baseUrl + '/user/login',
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

/* 加载遮罩层样式 */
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
  border-top: 6rpx solid #009688;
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

/* 禁用按钮样式 */
.login-btn[disabled] {
  opacity: 0.7;
  background: #cccccc;
}

/* 安卓端登录表单样式 */
.login-form {
  width: 75%;
  margin-top: 50rpx;
}

.input {
  width: 100%;
  height: 85rpx;
  line-height: 85rpx;
  padding: 0 30rpx;
  margin-bottom: 30rpx;
  border-radius: 42.5rpx;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

.input:focus {
  outline: none;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
}
</style>