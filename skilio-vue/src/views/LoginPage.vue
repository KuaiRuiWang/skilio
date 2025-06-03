<template>
  <div class="login-page">
    <div class="container">
      <div class="login-card">
        <div class="logo-container">
          <router-link to="/" class="logo">Skil<span>io</span></router-link>
        </div>

        <h1 class="login-title">登录账号</h1>

        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label for="username" class="form-label">用户名 / 手机号</label>
            <el-input v-model="loginForm.username" id="username" placeholder="请输入用户名或手机号"
              :class="{ 'is-error': errors.username }" />
            <div v-if="errors.username" class="error-message">{{ errors.username }}</div>
          </div>

          <div class="form-group">
            <label for="password" class="form-label">密码</label>
            <el-input v-model="loginForm.password" id="password" type="password" placeholder="请输入密码"
              :class="{ 'is-error': errors.password }" show-password />
            <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
          </div>

          <div class="form-helper">
            <div class="remember-me">
              <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
            </div>
            <router-link to="/forgot-password">忘记密码?</router-link>
          </div>

          <el-button type="primary" native-type="submit" class="btn" :loading="loading">登录</el-button>
        </form>

        <div class="divider">
          <span>或使用以下方式登录</span>
        </div>

        <div class="social-login">
          <a href="#" class="social-btn" @click.prevent="socialLogin('wechat')">
            <i class="fab fa-weixin"></i>
          </a>
          <a href="#" class="social-btn" @click.prevent="socialLogin('qq')">
            <i class="fab fa-qq"></i>
          </a>
          <a href="#" class="social-btn" @click.prevent="socialLogin('weibo')">
            <i class="fab fa-weibo"></i>
          </a>
        </div>

        <div class="register-prompt">
          还没有账号? <router-link to="/register">立即注册</router-link>
        </div>

        <router-link to="/" class="btn btn-secondary">返回首页</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '../stores/user'
import { login, getNavbarInfo } from '../api/auth'
import type { userLoginDTO } from '../api/auth'

defineOptions({
  name: 'LoginPage'
})

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const loading = ref(false)

// 登录表单数据
const loginForm = reactive({
  username: '',
  password: '',
  remember: true
})

// 错误信息
const errors = reactive({
  username: '',
  password: ''
})

// 表单验证
const validateForm = () => {
  let isValid = true
  errors.username = ''
  errors.password = ''

  if (!loginForm.username.trim()) {
    errors.username = '请输入用户名或手机号'
    isValid = false
  }

  if (!loginForm.password.trim()) {
    errors.password = '请输入密码'
    isValid = false
  }

  return isValid
}

// 处理登录
const handleLogin = async () => {
  if (!validateForm()) return

  loading.value = true

  try {
    // 根据输入内容判断是用户名还是手机号
    const loginData: userLoginDTO = {
      password: loginForm.password
    }

    // 判断输入的是用户名还是手机号
    if (/^\d+$/.test(loginForm.username)) {
      // 如果全是数字，视为手机号
      loginData.phone = loginForm.username
    } else {
      // 否则视为用户名
      loginData.username = loginForm.username
    }

    // 调用登录API
    const result = await login(loginData)

    if (result.code === 1) {
      // 登录成功
      const { id, name, token } = result.data

      // 使用Pinia存储用户信息和token
      userStore.setToken(token)

      // 设置基本用户信息
      userStore.setUser({
        id,
        username: name,
        avatarUrl: '' // 初始化为空字符串
      })

      // 登录成功后获取更多用户信息
      try {
        const navbarInfo = await getNavbarInfo()
        // 更新用户头像
        userStore.setUser({
          ...userStore.user!,
          avatarUrl: navbarInfo.avatar
        })
      } catch (error) {
        console.error('获取用户信息失败:', error)
      }

      ElMessage.success('登录成功')

      // 如果有重定向地址，则跳转到该地址
      const redirectPath = route.query.redirect as string
      router.push(redirectPath || '/')
    } else {
      // 登录失败
      ElMessage.error(result.msg || '登录失败，请检查账号和密码')
    }
  } catch (error: any) {
    ElMessage.error(error.message || '登录失败，请检查账号和密码')
    console.error('登录错误:', error)
  } finally {
    loading.value = false
  }
}

// 社交媒体登录
const socialLogin = (platform: string) => {
  ElMessage.info(`${platform}登录功能开发中...`)
}
</script>

<style scoped>
.login-page {
  background-color: #f5f7fa;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 0;
}

.container {
  max-width: 900px;
  width: 100%;
  padding: 0 15px;
}

.login-card {
  background-color: white;
  border-radius: 10px;
  padding: 60px 80px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

.logo-container {
  text-align: center;
  margin-bottom: 30px;
}

.logo {
  font-size: 36px;
  font-weight: bold;
  color: #4a6bff;
  text-decoration: none;
}

.logo span {
  color: #ff6b4a;
}

.login-title {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 30px;
  text-align: center;
  color: #333;
}

.form-group {
  margin-bottom: 25px;
}

.form-label {
  display: block;
  margin-bottom: 10px;
  font-size: 16px;
  color: #555;
}

.form-helper {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  margin-bottom: 20px;
  align-items: center;
}

.form-helper a {
  color: #4a6bff;
  text-decoration: none;
}

.form-helper a:hover {
  text-decoration: underline;
}

:deep(.el-input__wrapper) {
  padding: 4px 15px;
  height: 50px;
}

:deep(.el-input__inner) {
  font-size: 16px;
}

.btn {
  display: block;
  width: 100%;
  padding: 14px 20px;
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 25px;
  height: 55px;
}

.btn-secondary {
  display: block;
  width: 100%;
  text-align: center;
  background-color: transparent;
  color: #4a6bff;
  border: 1px solid #4a6bff;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 16px;
  font-weight: 500;
  margin-top: 15px;
  text-decoration: none;
  transition: background-color 0.3s;
}

.btn-secondary:hover {
  background-color: #f0f3ff;
}

.divider {
  display: flex;
  align-items: center;
  margin: 25px 0;
  color: #999;
}

.divider::before,
.divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background-color: #eee;
}

.divider span {
  padding: 0 15px;
  font-size: 14px;
}

.social-login {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  border: 1px solid #eee;
  color: #666;
  font-size: 24px;
  transition: all 0.3s;
  text-decoration: none;
}

.social-btn:hover {
  background-color: #f5f7fa;
  border-color: #ddd;
}

.register-prompt {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;
}

.register-prompt a {
  color: #4a6bff;
  text-decoration: none;
  font-weight: 500;
}

.register-prompt a:hover {
  text-decoration: underline;
}

.error-message {
  color: #ff4d4f;
  font-size: 14px;
  margin-top: 5px;
  display: block;
}

.is-error {
  border-color: #ff4d4f;
}

@media (max-width: 768px) {
  .container {
    max-width: 500px;
    padding: 0 20px;
  }

  .login-card {
    padding: 25px;
  }

  :deep(.el-input__wrapper) {
    height: 40px;
  }

  .btn {
    height: 45px;
    font-size: 16px;
    padding: 12px 20px;
  }

  .social-btn {
    width: 46px;
    height: 46px;
    font-size: 20px;
  }
}
</style>