<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import BottomNav from './components/BottomNav.vue'
import CourseRecommendationAssistant from './components/CourseRecommendationAssistant.vue'
import { StagewiseToolbar } from '@stagewise/toolbar-vue'
import { stagewiseConfig, isDevelopment } from './utils/stagewise'
import { ref } from 'vue'

// 控制悬浮窗显示状态
const showAssistant = ref(false) // 默认不显示，用户点击按钮后显示

// 切换悬浮窗显示
const toggleAssistant = () => {
  showAssistant.value = !showAssistant.value
}

// 关闭悬浮窗
const closeAssistant = () => {
  showAssistant.value = false
}

// 最小化悬浮窗（与关闭相同效果）
const minimizeAssistant = () => {
  showAssistant.value = false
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

    <!-- 课程推荐助手悬浮窗 -->
    <CourseRecommendationAssistant v-if="showAssistant" @close="closeAssistant" @minimize="minimizeAssistant" />

    <!-- 悬浮按钮 - 用于显示/隐藏助手 -->
    <div class="floating-toggle-btn" @click="toggleAssistant" v-if="!showAssistant">
      <span class="toggle-icon">🤖</span>
      <span class="toggle-text">课程助手</span>
    </div>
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

/* 悬浮切换按钮样式 */
.floating-toggle-btn {
  position: fixed;
  bottom: 100px;
  right: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50px;
  padding: 12px 20px;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 9998;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  user-select: none;
}

.floating-toggle-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.2);
}

.toggle-icon {
  font-size: 20px;
}

.toggle-text {
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .floating-toggle-btn {
    bottom: 80px;
    right: 15px;
    padding: 10px 16px;
  }
  
  .toggle-text {
    font-size: 12px;
  }
  
  .toggle-icon {
    font-size: 18px;
  }
}
</style>
