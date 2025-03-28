<template>
  <view class="container">
    <!-- 返回按钮 -->
    <view class="back-btn" @click="goBack">
      <uni-icons type="back" size="24" color="#4a6cf7"></uni-icons>
    </view>
    
    <!-- 顶部区域 -->
    <view class="header">
      <text class="title">创建账号</text>
      <text class="subtitle">加入Skilio，开启技能交换之旅</text>
    </view>
    
    <!-- 注册方式选择 -->
    <view class="register-tabs">
      <view 
        class="tab" 
        :class="{ active: registerMethod === 'email' }" 
        @click="registerMethod = 'email'"
      >
        <uni-icons :type="registerMethod === 'email' ? 'email-filled' : 'email'" size="22" :color="emailIconColor"></uni-icons>
        <text>邮箱注册</text>
      </view>
      <view 
        class="tab" 
        :class="{ active: registerMethod === 'phone' }" 
        @click="registerMethod = 'phone'"
      >
        <uni-icons :type="registerMethod === 'phone' ? 'phone-filled' : 'phone'" size="22" :color="phoneIconColor"></uni-icons>
        <text>手机号注册</text>
      </view>
    </view>
    
    <!-- 邮箱注册表单 -->
    <view class="form-container" v-if="registerMethod === 'email'">
      <view class="input-wrapper">
        <view class="input-box">
          <view class="icon-wrapper">
            <uni-icons type="person" size="22" color="#4a6cf7"></uni-icons>
          </view>
          <input 
            class="input" 
            type="text" 
            v-model="emailRegForm.username" 
            placeholder="请设置用户名"
          />
        </view>
      </view>
      
      <view class="input-wrapper">
        <view class="input-box">
          <view class="icon-wrapper">
            <uni-icons type="email" size="22" color="#4a6cf7"></uni-icons>
          </view>
          <input 
            class="input" 
            type="text" 
            v-model="emailRegForm.email" 
            placeholder="请输入邮箱"
          />
        </view>
      </view>
      
      <view class="input-wrapper verification-wrapper">
        <view class="input-box">
          <view class="icon-wrapper">
            <uni-icons type="compose" size="22" color="#4a6cf7"></uni-icons>
          </view>
          <input 
            class="input" 
            type="text" 
            v-model="emailRegForm.code" 
            placeholder="请输入验证码"
          />
        </view>
        <button 
          class="code-btn" 
          @click="handleSendEmailCode" 
          :disabled="emailCodeCountdown > 0 || !isValidEmail(emailRegForm.email)"
          :class="{ 'code-btn-active': !emailCodeCountdown && isValidEmail(emailRegForm.email) }"
        >
          {{ emailCodeCountdown > 0 ? `${emailCodeCountdown}s` : '获取验证码' }}
        </button>
      </view>
      
      <view class="input-wrapper">
        <view class="input-box">
          <view class="icon-wrapper">
            <uni-icons type="locked" size="22" color="#4a6cf7"></uni-icons>
          </view>
          <input 
            class="input" 
            type="password" 
            v-model="emailRegForm.password" 
            placeholder="请设置密码"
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
            v-model="emailRegForm.confirmPassword" 
            placeholder="请确认密码"
          />
        </view>
      </view>
    </view>
    
    <!-- 手机号注册表单 -->
    <view class="form-container" v-else>
      <view class="input-wrapper">
        <view class="input-box">
          <view class="icon-wrapper">
            <uni-icons type="person" size="22" color="#4a6cf7"></uni-icons>
          </view>
          <input 
            class="input" 
            type="text" 
            v-model="phoneRegForm.username" 
            placeholder="请设置用户名"
          />
        </view>
      </view>
      
      <view class="input-wrapper">
        <view class="input-box">
          <view class="icon-wrapper">
            <uni-icons type="phone" size="22" color="#4a6cf7"></uni-icons>
          </view>
          <input 
            class="input" 
            type="text" 
            v-model="phoneRegForm.phone" 
            placeholder="请输入手机号"
          />
        </view>
      </view>
      
      <view class="input-wrapper verification-wrapper">
        <view class="input-box">
          <view class="icon-wrapper">
            <uni-icons type="compose" size="22" color="#4a6cf7"></uni-icons>
          </view>
          <input 
            class="input" 
            type="text" 
            v-model="phoneRegForm.code" 
            placeholder="请输入验证码"
          />
        </view>
        <button 
          class="code-btn" 
          @click="handleSendPhoneCode" 
          :disabled="phoneCodeCountdown > 0 || !isValidPhone(phoneRegForm.phone)"
          :class="{ 'code-btn-active': !phoneCodeCountdown && isValidPhone(phoneRegForm.phone) }"
        >
          {{ phoneCodeCountdown > 0 ? `${phoneCodeCountdown}s` : '获取验证码' }}
        </button>
      </view>
      
      <view class="input-wrapper">
        <view class="input-box">
          <view class="icon-wrapper">
            <uni-icons type="locked" size="22" color="#4a6cf7"></uni-icons>
          </view>
          <input 
            class="input" 
            type="password" 
            v-model="phoneRegForm.password" 
            placeholder="请设置密码"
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
            v-model="phoneRegForm.confirmPassword" 
            placeholder="请确认密码"
          />
        </view>
      </view>
    </view>
    
    <!-- 注册按钮 -->
    <button class="register-btn" @click="handleRegister" :disabled="isLoading">
      {{ isLoading ? '注册中...' : '立即注册' }}
    </button>
    
    <!-- 用户协议 -->
    <view class="agreement">
      <view class="checkbox" :class="{ checked: agreedToTerms }" @click="agreedToTerms = !agreedToTerms">
        <uni-icons v-if="agreedToTerms" type="checkbox-filled" size="18" color="#4a6cf7"></uni-icons>
      </view>
      <view class="agreement-text">
        <text>我已阅读并同意</text>
        <text class="link">《用户协议》</text>
        <text>和</text>
        <text class="link">《隐私政策》</text>
      </view>
    </view>
    
    <!-- 底部导航 -->
    <view class="footer">
      <text>已有账号？</text>
      <text class="link" @click="goBack">立即登录</text>
    </view>
    
    <button @click="test">test</button>
    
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
import { sendVerificationCode } from '@/api/email.js'
import { ref, onMounted, computed } from 'vue'
import { signInByEmail } from '@/api/register.js'
const test= async ()=>{
  const res = await signInByEmail()
  console.log(res)
}

// 页面状态控制
const registerMethod = ref('email') // 注册方式：email/phone
const isLoading = ref(false) // 加载状态
const loadingText = ref('请稍候...') // 加载提示文本
const REGISTER_TIMEOUT = 15000 // 注册超时时间（毫秒）
const agreedToTerms = ref(false) // 是否同意用户协议

// 计算属性：图标颜色
const emailIconColor = computed(() => registerMethod.value === 'email' ? '#fff' : '#999')
const phoneIconColor = computed(() => registerMethod.value === 'phone' ? '#fff' : '#999')

// 邮箱、手机验证码倒计时
const emailCodeCountdown = ref(0)
const phoneCodeCountdown = ref(0)

// 邮箱注册表单数据
const emailRegForm = ref({
  username: 'wkr',
  email: '2482545516@qq.com',
  code: '',
  password: '133496',
  confirmPassword: '133496',
  verificationId: '', // 用于存储验证码ID
  name: '',           // 姓名（可选）
  sex: '',            // 性别（可选）
  phone: ''           // 手机号（可选）
})

// 手机注册表单数据
const phoneRegForm = ref({
  username: '',
  phone: '',
  code: '',
  password: '',
  confirmPassword: '',
  verificationId: '' // 用于存储验证码ID
})

// 返回登录页
const goBack = () => {
  uni.navigateBack({
    delta: 1
  })
}

/**
 * 邮箱格式验证
 * @param {string} email - 邮箱地址
 * @returns {boolean} 是否是有效的邮箱格式
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * 手机号格式验证
 * @param {string} phone - 手机号码
 * @returns {boolean} 是否是有效的手机号格式
 */
const isValidPhone = (phone) => {
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(phone)
}

/**
 * 发送邮箱验证码
 */
const handleSendEmailCode = async () => {
  if (!isValidEmail(emailRegForm.value.email)) {
    uni.showToast({
      title: '请输入有效的邮箱地址',
      icon: 'none',
      duration: 2000
    })
    return
  }

  try {
    loadingText.value = '发送验证码中...'
    isLoading.value = true
    
    console.log('准备发送验证码到邮箱:', emailRegForm.value.email)
    
    // 调用发送验证码接口
    const res = await sendVerificationCode(emailRegForm.value.email)
    
    // 打印完整响应以便调试
    console.log('验证码发送响应:', JSON.stringify(res))
    
    isLoading.value = false
    
    // 根据后端实际返回格式进行处理
    if (res.code === 1 || res.success === true) {
      // 保存验证码ID，用于后续验证
      emailRegForm.value.verificationId = res.data
      
      // 开始倒计时
      emailCodeCountdown.value = 60
      const timer = setInterval(() => {
        emailCodeCountdown.value--
        if (emailCodeCountdown.value <= 0) {
          clearInterval(timer)
        }
      }, 1000)
      
      uni.showToast({
        title: '验证码已发送',
        icon: 'success',
        duration: 2000
      })
    } else {
      console.error('验证码发送失败，返回数据:', res)
      uni.showToast({
        title: res.message || res.msg || '验证码发送失败',
        icon: 'none',
        duration: 2000
      })
    }
  } catch (error) {
    console.error('发送验证码失败:', error)
    isLoading.value = false
    uni.showToast({
      title: '验证码发送失败，请重试',
      icon: 'none',
      duration: 2000
    })
  }
}

/**
 * 发送手机验证码（UI展示用，功能未实现）
 */
const handleSendPhoneCode = () => {
  if (!isValidPhone(phoneRegForm.value.phone)) {
    uni.showToast({
      title: '请输入有效的手机号',
      icon: 'none',
      duration: 2000
    })
    return
  }
  
  // 开始倒计时（仅UI效果，未实现实际功能）
  phoneCodeCountdown.value = 60
  const timer = setInterval(() => {
    phoneCodeCountdown.value--
    if (phoneCodeCountdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
  
  uni.showToast({
    title: '该功能尚未实现',
    icon: 'none',
    duration: 2000
  })
}

/**
 * 处理注册逻辑
 */
const handleRegister = () => {
  if (!agreedToTerms.value) {
    uni.showToast({
      title: '请先同意用户协议和隐私政策',
      icon: 'none',
      duration: 2000
    })
    return
  }
  
  if (registerMethod.value === 'email') {
    handleEmailRegister()
  } else {
    handlePhoneRegister()
  }
}

/**
 * 处理邮箱注册
 */
const handleEmailRegister = async () => {
  // 表单验证
  if (!emailRegForm.value.username) {
    uni.showToast({ title: '请输入用户名', icon: 'none', duration: 2000 })
    return
  }
  
  if (!isValidEmail(emailRegForm.value.email)) {
    uni.showToast({ title: '请输入有效的邮箱地址', icon: 'none', duration: 2000 })
    return
  }
  
  if (!emailRegForm.value.code) {
    uni.showToast({ title: '请输入验证码', icon: 'none', duration: 2000 })
    return
  }
  
  if (!emailRegForm.value.password) {
    uni.showToast({ title: '请设置密码', icon: 'none', duration: 2000 })
    return
  }
  
  if (emailRegForm.value.password !== emailRegForm.value.confirmPassword) {
    uni.showToast({ title: '两次密码输入不一致', icon: 'none', duration: 2000 })
    return
  }
  
  if (!emailRegForm.value.verificationId) {
    uni.showToast({ title: '请先获取验证码', icon: 'none', duration: 2000 })
    return
  }

  // 设置加载状态
  loadingText.value = '注册中，请稍候...'
  isLoading.value = true
  
  // 设置超时处理
  const timeoutId = setTimeout(() => {
    isLoading.value = false
    uni.showToast({
      title: '注册超时，请重试',
      icon: 'none',
      duration: 2000
    })
  }, REGISTER_TIMEOUT)

  // 构建注册请求数据
  const registerData = {
    username: emailRegForm.value.username,
    email: emailRegForm.value.email,
    password: emailRegForm.value.password,
    verificationCode: emailRegForm.value.code,
    verificationId: emailRegForm.value.verificationId,
    // 如果用户未填写姓名，则默认使用用户名
    name: emailRegForm.value.name || emailRegForm.value.username,
    sex: emailRegForm.value.sex || '',
    phone: emailRegForm.value.phone || ''
  }

  // 发送注册请求
  const res = await signInByEmail(registerData)
  console.log(res)
  
  // 清除超时定时器
  clearTimeout(timeoutId)
  
  // 处理注册响应
  try {
    // 注册成功
    if (res.code === 1) {
      const userData = res.data
      const token = userData.token
      
      if (token) {
        // 保存token
        uni.setStorageSync('token', token)
        
        try {
          // 获取用户信息
          await getUserInfo(true)
          
          uni.showToast({
            title: '注册成功',
            icon: 'success',
            duration: 2000
          })
          
          // 跳转到首页
          setTimeout(() => {
            uni.switchTab({ url: "/pages/home/home" })
          }, 1500)
        } catch (error) {
          console.error('注册成功，但获取用户信息失败:', error)
          uni.showToast({
            title: '注册成功，但登录失败，请手动登录',
            icon: 'none',
            duration: 2000
          })
          // 返回登录页
          setTimeout(() => {
            goBack()
          }, 1500)
        }
      } else {
        console.error('注册成功，但未返回token')
        uni.showToast({
          title: '注册成功，请登录',
          icon: 'success',
          duration: 2000
        })
        // 返回登录页
        setTimeout(() => {
          goBack()
        }, 1500)
      }
    } else {
      // 注册失败
      uni.showToast({
        title: res.msg || '注册失败，请重试',
        icon: 'none',
        duration: 2000
      })
    }
  } catch (error) {
    console.error('处理注册响应出错:', error)
    uni.showToast({
      title: '注册过程中出现错误，请重试',
      icon: 'none',
      duration: 2000
    })
  }
  
  // 结束加载状态
  isLoading.value = false
}

/**
 * 处理手机号注册（UI展示用，功能未实现）
 */
const handlePhoneRegister = () => {
  // 表单验证
  if (!phoneRegForm.value.username) {
    uni.showToast({ title: '请输入用户名', icon: 'none', duration: 2000 })
    return
  }
  
  if (!isValidPhone(phoneRegForm.value.phone)) {
    uni.showToast({ title: '请输入有效的手机号', icon: 'none', duration: 2000 })
    return
  }
  
  if (!phoneRegForm.value.code) {
    uni.showToast({ title: '请输入验证码', icon: 'none', duration: 2000 })
    return
  }
  
  if (!phoneRegForm.value.password) {
    uni.showToast({ title: '请设置密码', icon: 'none', duration: 2000 })
    return
  }
  
  if (phoneRegForm.value.password !== phoneRegForm.value.confirmPassword) {
    uni.showToast({ title: '两次密码输入不一致', icon: 'none', duration: 2000 })
    return
  }
  
  uni.showToast({
    title: '该功能尚未实现',
    icon: 'none',
    duration: 2000
  })
}
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 0 50rpx;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

/* 返回按钮 */
.back-btn {
  position: absolute;
  top: 60rpx;
  left: 40rpx;
  width: 80rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

/* 顶部区域 */
.header {
  width: 100%;
  margin-top: 160rpx;
  margin-bottom: 60rpx;
  text-align: center;
}

.title {
  font-size: 52rpx;
  font-weight: 700;
  color: #333;
  margin-bottom: 20rpx;
  letter-spacing: 2rpx;
}

.subtitle {
  font-size: 28rpx;
  color: #666;
}

/* 注册方式选择 */
.register-tabs {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 50rpx;
  border-radius: 20rpx;
  background-color: rgba(255, 255, 255, 0.7);
  padding: 10rpx;
  box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.08);
}

.tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20rpx 0;
  border-radius: 16rpx;
  transition: all 0.3s;
}

.tab.active {
  background-color: #4a6cf7;
  box-shadow: 0 6rpx 12rpx rgba(74, 108, 247, 0.3);
}

.tab text {
  margin-top: 10rpx;
  font-size: 28rpx;
  color: #666;
}

.tab.active text {
  color: #fff;
}

/* 表单样式 */
.form-container {
  width: 100%;
  margin-bottom: 40rpx;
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
  border-radius: 16rpx;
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
  box-shadow: 0 4rpx 12rpx rgba(74, 108, 247, 0.15);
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
  border: none;
}

/* 验证码样式 */
.verification-wrapper {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 20rpx;
}

.verification-wrapper .input-box {
  flex: 1;
}

.code-btn {
  height: 100rpx;
  min-width: 180rpx;
  padding: 0 30rpx;
  border-radius: 16rpx;
  background-color: #f0f2f5;
  color: #999;
  font-size: 28rpx;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.code-btn-active {
  background: linear-gradient(135deg, #4a6cf7 0%, #3b5fe8 100%);
  color: #fff;
  box-shadow: 0 4rpx 12rpx rgba(74, 108, 247, 0.2);
}

.code-btn-active:active {
  transform: translateY(2rpx);
  box-shadow: 0 2rpx 8rpx rgba(74, 108, 247, 0.15);
}

.code-btn[disabled] {
  background-color: #f0f2f5;
  color: #999;
  box-shadow: none;
}

/* 注册按钮 */
.register-btn {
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
  margin-bottom: 30rpx;
  box-shadow: 0 8rpx 20rpx rgba(74, 108, 247, 0.3);
  transition: all 0.3s;
}

.register-btn:active {
  transform: translateY(2rpx);
  box-shadow: 0 4rpx 10rpx rgba(74, 108, 247, 0.2);
}

.register-btn[disabled] {
  background: #c4c9d9;
  box-shadow: none;
}

/* 用户协议样式 */
.agreement {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30rpx;
}

.checkbox {
  width: 36rpx;
  height: 36rpx;
  border-radius: 10rpx;
  border: 2rpx solid #c4c9d9;
  margin-right: 15rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.checkbox.checked {
  background-color: #4a6cf7;
  border-color: #4a6cf7;
}

.agreement-text {
  font-size: 24rpx;
  color: #666;
  display: flex;
  flex-wrap: wrap;
}

.link {
  color: #4a6cf7;
  margin: 0 4rpx;
}

/* 底部导航 */
.footer {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #666;
  margin-top: 20rpx;
  margin-bottom: 50rpx;
}

.footer .link {
  color: #4a6cf7;
  font-weight: 600;
  margin-left: 10rpx;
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