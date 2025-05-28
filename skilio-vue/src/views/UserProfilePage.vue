<template>
  <div class="main-content">
    <div class="container">
      <!-- 面包屑导航 -->
      <div class="breadcrumb">
        <router-link to="/discover">首页</router-link>
        <span> / </span>
        <span>用户主页</span>
      </div>

      <!-- 用户主页组件 -->
      <UserProfile />
    </div>
  </div>
</template>

<script setup lang="ts">
import UserProfile from '../components/UserProfile.vue'

defineOptions({
  name: 'UserProfilePage'
})
</script>

<style scoped>
.main-content {
  margin-top: 80px;
  padding-bottom: 70px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

.breadcrumb {
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
}

.breadcrumb a {
  color: #4a6bff;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}
</style>