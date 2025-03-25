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
    <button class="login-btn" open-type="getUserInfo" @getuserinfo="handleLogin" :disabled="isLoading">
      {{ isLoading ? '登录中...' : '微信一键登录' }}
    </button>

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
import { ref } from 'vue'

// 加载状态
const isLoading = ref(false)
// 登录超时时间（毫秒）
const LOGIN_TIMEOUT = 15000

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
 * 请求用户授权位置权限
 * @returns {Promise} 返回授权结果的Promise对象
 * @throws {Error} 授权失败时抛出错误
 */
const requestLocationAuth = () => {
  return new Promise((resolve, reject) => {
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
  })
}

/**
 * 检查是否已获得位置权限
 * @returns {Promise<boolean>} 返回是否已授权的Promise对象
 * @throws {Error} 获取设置失败时抛出错误
 */
const checkLocationPermission = () => {
  return new Promise((resolve, reject) => {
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
    return false
  }
}

/**
 * 处理微信登录流程
 * 包括登录、获取用户信息和位置信息
 */
const handleLogin = () => {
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

  uni.login({
    provider: 'weixin',
    onlyAuthorize: true,
    success: function (event) {
      const { code } = event
      // 发送登录请求
      uni.request({
        url: getApp().globalData.baseUrl + '/user/login',
        method: "POST",
        data: { code },
        success: async (res) => {
          clearTimeout(timeoutId) // 清除超时计时器
          const token = res.data.data?.token
          if (token) {
            try {
              // 保存token
              uni.setStorageSync('token', token)
              // 获取用户信息
              await getUserInfo()
              
              // 获取位置信息
              await handleLocationProcess()
              // 跳转到首页
              uni.switchTab({ url: "/pages/home/home" })
            } catch (error) {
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
        fail: () => {
          clearTimeout(timeoutId) // 清除超时计时器
          isLoading.value = false
          uni.showToast({
            title: '网络错误，请重试',
            icon: 'none',
            duration: 2000
          })
        }
      });
    },
    fail: () => {
      clearTimeout(timeoutId) // 清除超时计时器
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
</style>