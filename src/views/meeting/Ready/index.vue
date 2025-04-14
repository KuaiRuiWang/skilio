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
    <InviteDialog />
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
  padding: 20px 40px;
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
    color: #444;
  }
}

.meeting-title {
  text-align: center;
  margin-bottom: 30px;
  
  h1 {
    font-size: 28px;
    color: #333;
    margin-bottom: 10px;
  }
  
  p {
    font-size: 16px;
    color: #666;
  }
}
</style>
