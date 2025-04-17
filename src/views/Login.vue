<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { User, Lock, Key } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { useAdminStore } from '../stores/admin';

const router = useRouter();
const adminStore = useAdminStore();

// 检查是否已登录，如果已登录则直接跳转到首页
onMounted(() => {
  if (adminStore.restoreAdminInfo()) {
    router.push('/admin/dashboard');
  }
});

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
    
    try {
      // 调用登录接口
      await adminStore.loginAdmin(loginForm.username, loginForm.password);
      
      // 登录成功提示
      ElMessage.success('登录成功');
      
      // 如果勾选了"记住我"，可以在这里进行相关处理
      if (loginForm.remember) {
        localStorage.setItem('remember_username', loginForm.username);
      } else {
        localStorage.removeItem('remember_username');
      }
      
      // 登录成功后跳转到首页
      router.push('/admin/dashboard');
    } catch (error: any) {
      ElMessage.error(error.message || '登录失败，请检查用户名和密码');
    } finally {
      loading.value = false;
    }
  } catch (error) {
    console.error('验证失败', error);
  }
};

// 从本地存储中恢复用户名（如果之前勾选了"记住我"）
onMounted(() => {
  const rememberedUsername = localStorage.getItem('remember_username');
  if (rememberedUsername) {
    loginForm.username = rememberedUsername;
    loginForm.remember = true;
  }
});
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
                @keyup.enter="handleLogin"
              >
                <template #prefix>
                  <el-icon><Key /></el-icon>
                </template>
              </el-input>
            </el-form-item>
            
            <div class="form-options">
              <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
              <a href="javascript:void(0)" class="forgot-link">忘记密码？</a>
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
            <p class="copyright">© Skilio. 版权所有</p>
            <p class="copyright">版本号：1.0</p>
            <p class="copyright">所有操作都会被记录，请谨慎操作</p>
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

.forgot-link {
  color: #4a6bff;
  text-decoration: none;
  font-size: 14px;
}

.forgot-link:hover {
  text-decoration: underline;
}

.login-button {
  width: 100%;
  height: 50px;
  font-size: 16px;
  border-radius: 8px;
  background-color: #4a6bff;
  border-color: #4a6bff;
}

.login-button:hover {
  background-color: #3a5bef;
  border-color: #3a5bef;
}

.login-footer {
  text-align: center;
  margin-top: 20px;
}

.copyright {
  font-size: 12px;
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
    display: none;
  }
  
  .login-right {
    width: 100%;
    padding: 40px 20px;
  }
}
</style> 