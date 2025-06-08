<template>
  <div class="register-page">
    <div class="container">
      <div class="register-card">
        <div class="logo-container">
          <router-link to="/" class="logo">Skil<span>io</span></router-link>
        </div>

        <h1 class="register-title">创建新账号</h1>

        <div class="form-tabs">
          <div :class="['form-tab', activeTab === 'phone' ? 'active' : '']" @click="activeTab = 'phone'">
            手机号注册
          </div>
          <div :class="['form-tab', activeTab === 'email' ? 'active' : '']" @click="activeTab = 'email'">
            邮箱注册
          </div>
        </div>

        <!-- 手机号注册表单 -->
        <form v-if="activeTab === 'phone'" @submit.prevent="handlePhoneRegister">
          <div class="form-group">
            <label for="phone" class="form-label">手机号</label>
            <div class="form-row">
              <div class="form-group" style="flex: 2;">
                <el-input v-model="phoneForm.phone" id="phone" placeholder="请输入手机号"
                  :class="{ 'is-error': errors.phone }" />
                <div v-if="errors.phone" class="error-message">{{ errors.phone }}</div>
              </div>
              <el-button class="verif-code-btn" :disabled="countDown > 0" @click="sendVerificationCode">
                {{ countDown > 0 ? `${countDown}秒后重新获取` : '发送验证码' }}
              </el-button>
            </div>
          </div>

          <div class="form-group">
            <label for="verif-code" class="form-label">验证码</label>
            <el-input v-model="phoneForm.code" id="verif-code" placeholder="请输入验证码"
              :class="{ 'is-error': errors.code }" />
            <div v-if="errors.code" class="error-message">{{ errors.code }}</div>
          </div>

          <div class="form-group">
            <label for="phone-password" class="form-label">设置密码</label>
            <el-input v-model="phoneForm.password" id="phone-password" type="password" placeholder="请设置密码"
              :class="{ 'is-error': errors.password }" show-password />
            <div class="form-tip">密码长度为8-20位，需包含字母和数字</div>
            <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
          </div>

          <div class="form-group">
            <label for="phone-confirm-password" class="form-label">确认密码</label>
            <el-input v-model="phoneForm.confirmPassword" id="phone-confirm-password" type="password"
              placeholder="请再次输入密码" :class="{ 'is-error': errors.confirmPassword }" show-password />
            <div v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</div>
          </div>

          <div class="form-group">
            <label for="nickname" class="form-label">用户名</label>
            <el-input v-model="phoneForm.nickname" id="nickname" placeholder="请设置您的用户名"
              :class="{ 'is-error': errors.nickname }" />
            <div v-if="errors.nickname" class="error-message">{{ errors.nickname }}</div>
          </div>

          <div class="agreement">
            <el-checkbox v-model="phoneForm.agreement">
              我已阅读并同意 <a href="#">《用户协议》</a>和<a href="#">《隐私政策》</a>
            </el-checkbox>
          </div>

          <el-button type="primary" native-type="submit" class="btn" :loading="loading">注册</el-button>
        </form>

        <!-- 邮箱注册表单 -->
        <form v-if="activeTab === 'email'" @submit.prevent="handleEmailRegister">
          <div class="form-group">
            <label for="username" class="form-label">用户名</label>
            <el-input v-model="emailForm.username" id="username" placeholder="请输入用户名"
              :class="{ 'is-error': errors.username }" />
            <div v-if="errors.username" class="error-message">{{ errors.username }}</div>
          </div>

          <div class="form-group">
            <label for="email-password" class="form-label">设置密码</label>
            <el-input v-model="emailForm.password" id="email-password" type="password" placeholder="请设置密码"
              :class="{ 'is-error': errors.password }" show-password />
            <div class="form-tip">密码长度为6-20位，建议包含字母和数字</div>
            <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
          </div>

          <div class="form-group">
            <label for="name" class="form-label">姓名</label>
            <el-input v-model="emailForm.name" id="name" placeholder="请输入姓名"
              :class="{ 'is-error': errors.name }" />
            <div v-if="errors.name" class="error-message">{{ errors.name }}</div>
          </div>

          <div class="form-group">
            <label for="email" class="form-label">邮箱地址</label>
            <div class="form-row">
              <div class="form-group" style="flex: 2;">
                <el-input v-model="emailForm.email" id="email" placeholder="请输入邮箱地址"
                  :class="{ 'is-error': errors.email }" />
                <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
              </div>
              <el-button class="verif-code-btn" :disabled="emailCountDown > 0" @click="sendEmailVerificationCode">
                {{ emailCountDown > 0 ? `重新获取(${emailCountDown}s)` : '获取验证码' }}
              </el-button>
            </div>
          </div>

          <div class="form-group">
            <label for="email-verif-code" class="form-label">验证码</label>
            <el-input v-model="emailForm.code" id="email-verif-code" placeholder="请输入验证码"
              :class="{ 'is-error': errors.emailCode }" />
            <div v-if="errors.emailCode" class="error-message">{{ errors.emailCode }}</div>
          </div>

          <div class="form-group">
            <label for="sex" class="form-label">性别</label>
            <el-select v-model="emailForm.sex" id="sex" placeholder="请选择性别" style="width: 100%;">
              <el-option label="男" value="男"></el-option>
              <el-option label="女" value="女"></el-option>
              <el-option label="其他" value="其他"></el-option>
            </el-select>
          </div>

          <div class="form-group">
            <label for="phone" class="form-label">手机号 (可选)</label>
            <el-input v-model="emailForm.phone" id="phone" placeholder="请输入手机号" />
          </div>

          <div class="agreement">
            <el-checkbox v-model="emailForm.agreement">
              我已阅读并同意 <a href="#">《用户协议》</a>和<a href="#">《隐私政策》</a>
            </el-checkbox>
          </div>

          <el-button type="primary" native-type="submit" class="btn" :loading="loading">注册</el-button>
        </form>

        <div class="login-prompt">
          已有账号? <router-link to="/login">登录</router-link>
        </div>

        <router-link to="/" class="btn btn-secondary">返回首页</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

// 定时器引用
let phoneTimer: number | null = null
let emailTimer: number | null = null

defineOptions({
  name: 'RegisterPage'
})

const router = useRouter()
const loading = ref(false)
const activeTab = ref('phone')
const countDown = ref(0)

// 手机注册表单
const phoneForm = reactive({
  phone: '',
  code: '',
  password: '',
  confirmPassword: '',
  nickname: '',
  agreement: true
})

// 邮箱注册表单
const emailForm = reactive({
  username: '',
  password: '',
  name: '',
  email: '',
  code: '',
  sex: '男',
  phone: '',
  agreement: true
})

// 错误信息
const errors = reactive({
  phone: '',
  code: '',
  email: '',
  emailCode: '',
  password: '',
  confirmPassword: '',
  nickname: '',
  username: '',
  name: ''
})

// 邮箱验证码倒计时
const emailCountDown = ref(0)
// 验证码ID
const verificationId = ref<string | null>(null)

// 发送验证码
const sendVerificationCode = () => {
  // 验证手机号
  if (!phoneForm.phone || !/^1[3-9]\d{9}$/.test(phoneForm.phone)) {
    errors.phone = '请输入有效的手机号'
    return
  }

  errors.phone = ''

  // 开始倒计时
  countDown.value = 60
  const timer = setInterval(() => {
    countDown.value--
    if (countDown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)

  // 模拟发送验证码
  ElMessage.success(`验证码已发送至手机: ${phoneForm.phone}`)
}

// 发送邮箱验证码
const sendEmailVerificationCode = async () => {
  // 验证邮箱
  if (!emailForm.email || !/^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/.test(emailForm.email)) {
    errors.email = '请输入有效的邮箱地址'
    return
  }

  errors.email = ''

  try {
    // 发送验证码请求
    const response = await fetch(`/api/email/send`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'text/plain;charset=UTF-8'
      },
      body: emailForm.email
    })
    
    const result = await response.json()
    
    if (result.code === 1) {
      // 保存验证码ID
      verificationId.value = result.data
      
      // 开始倒计时
      emailCountDown.value = 60
      emailTimer = window.setInterval(() => {
        emailCountDown.value--
        if (emailCountDown.value <= 0) {
          if (emailTimer) {
            clearInterval(emailTimer)
            emailTimer = null
          }
        }
      }, 1000)
      
      // 显示成功提示
      ElMessage.success('验证码已发送，请查收邮件')
    } else {
      errors.email = result.msg || '验证码发送失败，请稍后再试'
    }
  } catch (error) {
    console.error('发送验证码出错:', error)
    errors.email = '验证码发送失败，请检查网络连接'
  }
}

// 验证表单
const validatePhoneForm = () => {
  let isValid = true

  // 清空错误信息
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })

  // 验证手机号
  if (!phoneForm.phone || !/^1[3-9]\d{9}$/.test(phoneForm.phone)) {
    errors.phone = '请输入有效的手机号'
    isValid = false
  }

  // 验证验证码
  if (!phoneForm.code) {
    errors.code = '请输入验证码'
    isValid = false
  }

  // 验证密码
  if (!phoneForm.password || !/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,20}$/.test(phoneForm.password)) {
    errors.password = '密码需包含字母和数字，长度8-20位'
    isValid = false
  }

  // 验证确认密码
  if (phoneForm.password !== phoneForm.confirmPassword) {
    errors.confirmPassword = '两次输入的密码不一致'
    isValid = false
  }

  // 验证昵称
  if (!phoneForm.nickname.trim()) {
    errors.nickname = '请输入用户名'
    isValid = false
  }

  // 验证协议
  if (!phoneForm.agreement) {
    ElMessage.warning('请阅读并同意用户协议和隐私政策')
    isValid = false
  }

  return isValid
}

// 验证邮箱表单
const validateEmailForm = () => {
  let isValid = true

  // 清空错误信息
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })

  // 验证用户名
  if (!emailForm.username.trim()) {
    errors.username = '请输入用户名'
    isValid = false
  }
  
  // 验证密码
  if (!emailForm.password) {
    errors.password = '请输入密码'
    isValid = false
  } else if (emailForm.password.length < 6) {
    errors.password = '密码长度不能少于6位'
    isValid = false
  }
  
  // 验证姓名
  if (!emailForm.name.trim()) {
    errors.name = '请输入姓名'
    isValid = false
  }

  // 验证邮箱
  if (!emailForm.email) {
    errors.email = '请输入邮箱'
    isValid = false
  } else if (!/^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/.test(emailForm.email)) {
    errors.email = '请输入有效的邮箱地址'
    isValid = false
  }

  // 验证验证码
  if (!emailForm.code) {
    errors.emailCode = '请输入验证码'
    isValid = false
  }
  
  // 验证是否已获取验证码
  if (!verificationId.value) {
    errors.emailCode = '请先获取验证码'
    isValid = false
  }

  // 验证协议
  if (!emailForm.agreement) {
    ElMessage.warning('请阅读并同意用户协议和隐私政策')
    isValid = false
  }

  return isValid
}

// 手机号注册处理
const handlePhoneRegister = async () => {
  if (!validatePhoneForm()) return

  loading.value = true

  try {
    // 模拟注册请求
    await new Promise(resolve => setTimeout(resolve, 1000))

    ElMessage.success('注册成功，请登录')
    router.push('/login')
  } catch (error) {
    ElMessage.error('注册失败，请稍后再试')
    console.error('注册错误:', error)
  } finally {
    loading.value = false
  }
}

// 邮箱注册处理
const handleEmailRegister = async () => {
  if (!validateEmailForm()) return

  loading.value = true

  try {
    // 发送注册请求
    const response = await fetch(`/api/api/v1/users/signUpByEmail`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: emailForm.username,
        password: emailForm.password,
        name: emailForm.name,
        email: emailForm.email,
        sex: emailForm.sex,
        phone: emailForm.phone || null,
        verificationId: verificationId.value,
        verificationCode: emailForm.code
      })
    })
    
    const result = await response.json()
    
    if (result.code === 1) {
      // 注册成功
      ElMessage.success('注册成功，正在跳转...')
      
      // 保存token到本地存储
      localStorage.setItem('token', result.data.token)
      localStorage.setItem('userId', result.data.id)
      localStorage.setItem('userName', result.data.name)
      
      // 跳转到首页
      setTimeout(() => {
        router.push('/')
      }, 1500)
    } else {
      // 注册失败
      handleRegisterError(result)
    }
  } catch (error) {
    console.error('注册出错:', error)
    ElMessage.error('注册失败，请检查网络连接')
  } finally {
    loading.value = false
  }
}

// 处理注册错误
const handleRegisterError = (result: any) => {
  const errorMsg = result.msg || '注册失败，请稍后再试'
  
  if (errorMsg.includes('用户名已被使用')) {
    errors.username = '该用户名已被使用'
  } else if (errorMsg.includes('邮箱已被注册')) {
    errors.email = '该邮箱已被注册'
  } else if (errorMsg.includes('验证码')) {
    errors.emailCode = errorMsg
  } else {
    ElMessage.error(errorMsg)
  }
}

// 组件卸载时清理定时器
onUnmounted(() => {
  if (phoneTimer) {
    clearInterval(phoneTimer)
  }
  if (emailTimer) {
    clearInterval(emailTimer)
  }
})
</script>

<style scoped>
.register-page {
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
  padding: 30px 15px;
}

.register-card {
  background-color: white;
  border-radius: 10px;
  padding: 60px;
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

.register-title {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 30px;
  text-align: center;
  color: #333;
}

.form-tabs {
  display: flex;
  border-bottom: 1px solid #eee;
  margin-bottom: 35px;
}

.form-tab {
  flex: 1;
  text-align: center;
  padding: 15px 0;
  font-size: 18px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.form-tab.active {
  color: #4a6bff;
  border-bottom: 2px solid #4a6bff;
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

.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 5px;
}

.form-row {
  display: flex;
  gap: 15px;
}

:deep(.el-input__wrapper) {
  padding: 4px 15px;
  height: 50px;
}

:deep(.el-input__inner) {
  font-size: 16px;
}

.verif-code-btn {
  height: 50px;
  padding: 0 25px;
  font-size: 16px;
}

.agreement {
  display: flex;
  align-items: flex-start;
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
}

.agreement a {
  color: #4a6bff;
  text-decoration: none;
}

.agreement a:hover {
  text-decoration: underline;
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

.login-prompt {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;
}

.login-prompt a {
  color: #4a6bff;
  text-decoration: none;
  font-weight: 500;
}

.login-prompt a:hover {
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

  .register-card {
    padding: 25px;
  }

  :deep(.el-input__wrapper) {
    height: 40px;
  }

  .verif-code-btn {
    height: 40px;
    padding: 0 15px;
    font-size: 14px;
  }

  .btn {
    height: 45px;
    font-size: 16px;
    padding: 12px 20px;
  }

  .form-row {
    flex-direction: column;
    gap: 10px;
  }

  .form-tab {
    padding: 10px 0;
    font-size: 16px;
  }
}
</style>