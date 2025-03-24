<template>
  <nav class="navbar">
    <div class="container navbar-content">
      <div class="logo">Skil<span>io</span></div>
      <div class="nav-links">
        <router-link to="/discover" class="nav-link" active-class="active">发现</router-link>
        <router-link to="/match" class="nav-link" active-class="active">匹配</router-link>
        <router-link to="/messages" class="nav-link" active-class="active">消息</router-link>
        <router-link to="/leaderboard" class="nav-link" active-class="active">排行榜</router-link>
      </div>
      <div class="user-actions" v-if="userStore.isLoggedIn">
        <router-link to="/wallet" class="skill-coin">
          <el-icon>
            <Money />
          </el-icon> 技能币 120
        </router-link>
        <router-link to="/profile" class="avatar">
          <el-avatar :size="36" :src="userData?.avatar || 'https://randomuser.me/api/portraits/men/32.jpg'"></el-avatar>
        </router-link>
        <router-link to="/settings" class="settings-link" title="设置">
          <el-icon>
            <Setting />
          </el-icon>
        </router-link>
      </div>
      <div class="user-actions" v-else>
        <router-link to="/login" class="login-btn">登录</router-link>
        <router-link to="/register" class="register-btn">注册</router-link>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { Money, Setting } from '@element-plus/icons-vue'
import { useUserStore } from '../stores/user'
import { computed } from 'vue'

// 用户类型定义
interface UserData {
  id: number;
  username: string;
  avatar?: string;
  [key: string]: any;
}

defineOptions({
  name: 'NavBar'
})

const userStore = useUserStore()
const userData = computed<UserData | null>(() => userStore.getUser)
</script>

<style scoped>
.navbar {
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: #4a6bff;
  flex: 1;
}

.logo span {
  color: #ff6b4a;
}

.nav-links {
  display: flex;
  gap: 40px;
  justify-content: center;
  flex: 2;
}

.nav-link {
  text-decoration: none;
  color: #555;
  font-weight: 500;
  transition: color 0.3s;
  padding: 5px 0;
  position: relative;
}

.nav-link:hover {
  color: #4a6bff;
}

.nav-link.active {
  color: #4a6bff;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #4a6bff;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 15px;
  flex: 1;
  justify-content: flex-end;
}

.skill-coin {
  background-color: #ffe9d6;
  color: #ff6b4a;
  padding: 5px 10px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 14px;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 5px;
}

.avatar {
  display: block;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
}

.settings-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background-color: #f0f3ff;
  color: #4a6bff;
  border-radius: 50%;
  text-decoration: none;
  transition: all 0.3s;
}

.settings-link:hover {
  background-color: #4a6bff;
  color: white;
}

.login-btn,
.register-btn {
  padding: 6px 16px;
  border-radius: 6px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.3s;
}

.login-btn {
  background-color: transparent;
  color: #4a6bff;
  border: 1px solid #4a6bff;
}

.login-btn:hover {
  background-color: #f0f3ff;
}

.register-btn {
  background-color: #4a6bff;
  color: white;
}

.register-btn:hover {
  background-color: #3950c4;
}

@media (max-width: 768px) {
  .navbar-content {
    height: 50px;
  }

  .logo {
    font-size: 20px;
  }

  .nav-links {
    display: none;
  }
}
</style>