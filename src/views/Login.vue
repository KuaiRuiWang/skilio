<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { User, Lock, Key } from '@element-plus/icons-vue';

const router = useRouter();

// 表单数据
const loginForm = reactive({
  username: '',
  password: '',
  remember: false
});

// 表单规则
const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
};

// 表单引用
const loginFormRef = ref();

// 登录加载状态
const loading = ref(false);

// 登录方法
const handleLogin = async () => {
  if (!loginFormRef.value) return;
  
  try {
    await loginFormRef.value.validate();
    
    loading.value = true;
    
    // 这里应该发送登录请求
    // Mock的登录请求
    setTimeout(() => {
      loading.value = false;
      // 登录成功后跳转到首页
      router.push('/dashboard');
    }, 1000);
  } catch (error) {
    console.error('验证失败', error);
  }
};
</script>

<template>
  <div class="login-container">
    <div class="login-content">
      <div class="login-left">
        <div class="brand-logo">
          <span class="logo-text">Skilio<span class="dot">.</span></span>
          <span class="logo-badge">管理系统</span>
        </div>
        <div class="welcome-text">
          <h1>欢迎回来</h1>
          <p>登录您的管理员账户，开始管理平台内容</p>
        </div>
        <div class="login-image">
          <!-- 这里可以放置登录页面的插图 -->
        </div>
      </div>
      
      <div class="login-right">
        <div class="login-form-container">
          <h2 class="form-title">管理员登录</h2>
          
          <el-form 
            ref="loginFormRef"
            :model="loginForm"
            :rules="loginRules"
            class="login-form"
          >
            <el-form-item prop="username">
              <el-input 
                v-model="loginForm.username"
                placeholder="用户名" 
                size="large"
                prefix-icon
              >
                <template #prefix>
                  <el-icon><User /></el-icon>
                </template>
              </el-input>
            </el-form-item>
            
            <el-form-item prop="password">
              <el-input 
                v-model="loginForm.password"
                type="password" 
                placeholder="密码" 
                size="large"
                show-password
                prefix-icon
              >
                <template #prefix>
                  <el-icon><Key /></el-icon>
                </template>
              </el-input>
            </el-form-item>
            
            <div class="form-options">
              <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
              <el-link type="primary" :underline="false">忘记密码?</el-link>
            </div>
            
            <el-form-item>
              <el-button 
                type="primary" 
                :loading="loading"
                @click="handleLogin"
                class="login-button"
              >
                登录
              </el-button>
            </el-form-item>
          </el-form>
          
          <div class="login-footer">
            <p>需要帮助? <el-link type="primary" :underline="false">联系管理员</el-link></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f7fa;
  overflow: hidden;
}

.login-content {
  display: flex;
  width: 900px;
  height: 600px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, #4a6bff 0%, #6b8bff 100%);
  color: white;
  padding: 40px;
  display: flex;
  flex-direction: column;
}

.brand-logo {
  display: flex;
  align-items: center;
  margin-bottom: 60px;
}

.logo-text {
  font-size: 28px;
  font-weight: bold;
}

.dot {
  color: #ff6b4a;
}

.logo-badge {
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 4px;
  margin-left: 10px;
}

.welcome-text {
  margin-bottom: 40px;
}

.welcome-text h1 {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 10px;
}

.welcome-text p {
  font-size: 16px;
  opacity: 0.8;
}

.login-image {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.login-right {
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-form-container {
  width: 100%;
  max-width: 360px;
  margin: 0 auto;
}

.form-title {
  font-size: 24px;
  color: #333;
  margin-bottom: 30px;
  text-align: center;
}

.login-form {
  margin-bottom: 20px;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.login-button {
  width: 100%;
  height: 50px;
  font-size: 16px;
  border-radius: 8px;
}

.login-footer {
  text-align: center;
  margin-top: 40px;
  color: #999;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .login-content {
    width: 100%;
    height: 100%;
    flex-direction: column;
    border-radius: 0;
  }
  
  .login-left {
    flex: none;
    padding: 20px;
    height: 30%;
  }
  
  .login-right {
    flex: none;
    height: 70%;
    padding: 20px;
  }
  
  .brand-logo {
    margin-bottom: 20px;
  }
  
  .welcome-text {
    margin-bottom: 20px;
  }
  
  .login-image {
    display: none;
  }
}
</style> 