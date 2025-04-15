<!--
  @Description: index
  @Author: Mr.Li
  @E-mail: 
  @Date: 10/26/2024 14:39
-->
<template>
  <div class="container">
    <div class="header">
      <div class="logo-wrapper">
        <img src="@/assets/logo.png" alt="Skilio Logo" v-if="logoExists" />
        <div class="text">Skilio</div>
      </div>
    </div>
    <div class="meeting-title">
      <h1>准备加入会议</h1>
      <p>请设置您的个人信息，准备进入高效互动的教学环境</p>
    </div>
    <div class="content">
      <VideoCard />
      <FormCard @on-join="handleJoin" />
    </div>
    <InviteDialog class="invite-dialog" />
  </div>
</template>

<script setup>
import VideoCard from './VideoCard.vue';
import FormCard from './FormCard.vue';
import InviteDialog from './InviteDialog.vue';
import { ref, onMounted } from 'vue';

const logoExists = ref(true);
const emit = defineEmits(['onConfirm']);

function handleJoin() {
  emit('onConfirm');
}

// 处理logo加载错误
onMounted(() => {
  try {
    const img = new Image()
    img.src = new URL('@/assets/logo.png', import.meta.url).href
    img.onerror = () => {
      logoExists.value = false
    }
  } catch (e) {
    logoExists.value = false
    console.error('Logo加载失败', e)
  }
})
</script>

<style scoped lang="scss">
@import 'index';

.header {
  width: 100%;
  padding: 30px 0 10px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.logo-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;

  img {
    width: 40px;
    height: 40px;
  }

  .text {
    font-weight: bold;
    font-size: 24px;
    color: #333;
  }
}

.meeting-title {
  text-align: center;
  margin: 10px 0 25px;
  
  h1 {
    font-size: 28px;
    color: #333;
    margin-bottom: 10px;
    font-weight: 600;
  }
  
  p {
    font-size: 16px;
    color: #666;
    line-height: 1.6;
  }
}

.meeting-info {
  position: fixed;
  left: 20px;
  bottom: 20px;
  z-index: 10;
  
  .info-wrapper {
    background: white;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 4px 16px rgba(0,0,0,0.08);
    width: 300px;
  }
  
  .info-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin-bottom: 6px;
  }
  
  .info-text {
    font-size: 14px;
    color: #666;
    margin-bottom: 15px;
  }
  
  .meeting-id {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    background: #f5f7fa;
    border-radius: 4px;
    
    span {
      font-family: 'Consolas', monospace;
      font-size: 16px;
      color: #333;
    }
    
    .copy-icon {
      width: 20px;
      height: 20px;
      background: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='9' y='9' width='13' height='13' rx='2' ry='2'/%3E%3Cpath d='M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1'/%3E%3C/svg%3E") no-repeat center center;
      cursor: pointer;
    }
  }
}

@media (max-width: 1000px) {
  .meeting-title {
    margin: 5px 0 20px;
    
    h1 {
      font-size: 24px;
    }
    
    p {
      font-size: 14px;
    }
  }
  
  .meeting-info {
    position: static;
    width: 100%;
    max-width: 520px;
    margin: 20px auto 0;
    
    .info-wrapper {
      width: 100%;
      max-width: none;
      margin: 0 auto;
      box-sizing: border-box;
    }
  }
}

@media (max-width: 768px) {
  .content {
    padding: 0 10px;
  }
  
  .meeting-title {
    padding: 0 15px;
  }
}

// Add styles for the invite dialog positioning
.invite-dialog {
  position: fixed;
  z-index: 100;
}
</style>
