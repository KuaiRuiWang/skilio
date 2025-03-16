<template>
  <div class="top-nav-tabs">
    <router-link to="/discover" class="tab-item" active-class="active">发现</router-link>
    <router-link to="/match" class="tab-item" active-class="active">匹配</router-link>
    <router-link to="/messages" class="tab-item" active-class="active">消息</router-link>
    <router-link to="/leaderboard" class="tab-item" active-class="active">排行榜</router-link>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  name: 'TopNavTabs'
})
</script>

<style scoped>
.top-nav-tabs {
  display: flex;
  background-color: #fff;
  border-bottom: 1px solid #eee;
  padding: 0 20px;
}

.tab-item {
  padding: 15px 20px;
  color: #666;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  position: relative;
  transition: color 0.3s;
}

.tab-item:hover {
  color: #4a6bff;
}

.tab-item.active {
  color: #4a6bff;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #4a6bff;
}

@media (max-width: 768px) {
  .tab-item {
    padding: 12px 15px;
    font-size: 14px;
  }
}
</style>