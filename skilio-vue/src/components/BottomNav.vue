<template>
  <div class="bottom-nav">
    <router-link to="/discover" class="nav-item" active-class="active">
      <el-icon>
        <Compass />
      </el-icon>
      <span>发现</span>
    </router-link>

    <template v-if="userStore.isLoggedIn">
      <!-- <router-link to="/match" class="nav-item" active-class="active">
        <el-icon>
          <Switch />
        </el-icon>
        <span>匹配</span>
      </router-link> -->
      <router-link to="/publish" class="nav-item" active-class="active">
        <el-icon>
          <CirclePlus />
        </el-icon>
        <span>发布</span>
      </router-link>
      <router-link to="/messages" class="nav-item" active-class="active">
        <el-icon>
          <ChatDotRound />
        </el-icon>
        <span>消息</span>
      </router-link>
      <router-link to="/profile" class="nav-item" active-class="active">
        <el-icon>
          <User />
        </el-icon>
        <span>我的</span>
      </router-link>
    </template>

    <template v-else>
      <router-link to="/login" class="nav-item">
        <el-icon>
          <User />
        </el-icon>
        <span>登录</span>
      </router-link>
      <router-link to="/register" class="nav-item">
        <el-icon>
          <Edit />
        </el-icon>
        <span>注册</span>
      </router-link>
    </template>
  </div>
</template>

<script setup lang="ts">
import { Compass, Switch, CirclePlus, ChatDotRound, User, Edit } from '@element-plus/icons-vue'
import { useUserStore } from '../stores/user'

defineOptions({
  name: 'BottomNav'
})

const userStore = useUserStore()
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: white;
  display: flex;
  justify-content: space-around;
  padding: 10px 0;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  z-index: 1000;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #999;
  font-size: 12px;
}

.nav-item i {
  font-size: 20px;
  margin-bottom: 3px;
}

.nav-item.active {
  color: #4a6bff;
}

.el-icon {
  margin-bottom: 3px;
  font-size: 20px;
}
</style>