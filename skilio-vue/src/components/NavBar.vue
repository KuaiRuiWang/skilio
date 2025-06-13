<template>
  <nav class="navbar">
    <div class="container navbar-content">
      <div class="logo">学链引擎</div>
      <div class="nav-links">
        <router-link to="/discover" class="nav-link" active-class="active">发现</router-link>
        <!-- <router-link to="/match" class="nav-link" active-class="active">匹配</router-link> -->
        <router-link to="/messages" class="nav-link" active-class="active">
          消息
          <span v-if="navbarInfo && navbarInfo.unreadMessageCount > 0" class="message-badge">
            {{ navbarInfo.unreadMessageCount > 99 ? '99+' : navbarInfo.unreadMessageCount }}
          </span>
        </router-link>
        <router-link to="/leaderboard" class="nav-link" active-class="active">排行榜</router-link>
      </div>
      <div class="user-actions" v-if="userStore.isLoggedIn">
        <router-link to="/wallet" class="skill-coin">
          <el-icon>
            <Money />
          </el-icon> 技能币 {{ navbarInfo?.skillCoinBalance || 0 }}
        </router-link>
        <router-link to="/profile" class="avatar">
          <el-avatar :size="36"
            :src="navbarInfo?.avatar || 'https://randomuser.me/api/portraits/men/32.jpg'"></el-avatar>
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
import { ref, onMounted, watch, onUnmounted } from 'vue'
import { getNavbarInfo } from '../api/auth'
import type { NavbarInfoVO } from '../api/auth'

defineOptions({
  name: 'NavBar'
})

const userStore = useUserStore()
const navbarInfo = ref<NavbarInfoVO | null>(null)

// 获取导航栏信息
const fetchNavbarInfo = async () => {
  if (userStore.isLoggedIn) {
    try {
      console.log('开始获取导航栏信息...')
      const data = await getNavbarInfo()
      console.log('获取到的导航栏信息:', data)
      navbarInfo.value = data
    } catch (error) {
      console.error('获取导航栏信息失败:', error)
    }
  } else {
    console.log('用户未登录，不获取导航栏信息')
    navbarInfo.value = null
  }
}

// 组件挂载时获取导航栏信息
const handleUnreadMessagesUpdate = (event: CustomEvent) => {
  if (navbarInfo.value) {
    navbarInfo.value.unreadMessageCount = event.detail.unreadCount
    console.log('导航栏未读消息数已更新:', navbarInfo.value.unreadMessageCount)
  }
}

onMounted(() => {
  fetchNavbarInfo()

  // 监听未读消息更新事件
  window.addEventListener('unread-messages-updated', handleUnreadMessagesUpdate as EventListener)
})

// 组件卸载时移除事件监听
onUnmounted(() => {
  window.removeEventListener('unread-messages-updated', handleUnreadMessagesUpdate as EventListener)
})

// 监听登录状态变化，当用户登录时重新获取信息
watch(() => userStore.isLoggedIn, (newValue) => {
  if (newValue) {
    fetchNavbarInfo()
  } else {
    navbarInfo.value = null
  }
})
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

.message-badge {
  position: absolute;
  top: -8px;
  right: -12px;
  background-color: #ff6b4a;
  color: white;
  font-size: 10px;
  min-width: 16px;
  height: 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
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