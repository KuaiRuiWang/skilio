<script>
import NavBar from './components/NavBar.vue'
import BottomNav from './components/BottomNav.vue'
import { StagewiseToolbar } from '@stagewise/toolbar-vue'
import { stagewiseConfig, isDevelopment } from './utils/stagewise'

export default {
  name: 'App',
  components: {
    NavBar,
    BottomNav,
    StagewiseToolbar
  },
  data () {
    return {
      isDevelopment,
      stagewiseConfig
    }
  }
}
</script>

<template>
  <div class="app-container">
    <!-- Stagewise开发工具栏 - 仅开发环境 -->
    <StagewiseToolbar v-if="isDevelopment" :config="stagewiseConfig" />

    <NavBar />
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" :key="$route.fullPath" />
      </keep-alive>
    </router-view>
    <BottomNav />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

body {
  background-color: #f5f7fa;
  color: #333;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

.app-container {
  padding-bottom: 70px;
}

@media (max-width: 768px) {
  .main-content {
    margin-top: 70px;
  }
}
</style>
