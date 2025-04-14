<template>
  <div class="login-container" :style="{ backgroundImage: `url(${BgLogin})` }">
    <div class="wrapper">
      <div class="logo-wrapper">
        <img src="@/assets/logo.png" alt="Skilio Logo" v-if="logoExists" />
        <div class="text">Skilio</div>
      </div>
      <div class="welcome">欢迎回来</div>
      <div class="slogan">高效视频教学平台，让学习更简单</div>
      <div class="title">用户登录</div>
      <LoginPassword />
    </div>
  </div>
</template>

<script setup>
import BgLogin from "@/assets/bg-login.jpg"
import LoginPassword from "./LoginPassword.vue"
import { ref, onMounted } from 'vue'

const logoExists = ref(true)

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

<style lang="scss">
.login-container {
  .el-input {
    height: 42px;
  }

  .el-input__wrapper {
    border-radius: 5px;
  }
}
</style>
<style scoped lang="scss">
.login-container {
  width: 100%;
  height: 100vh;
  position: relative;
  @include scrollbar();
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
}

.wrapper {
  width: 400px;
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

  .welcome {
    font-size: 30px;
    font-weight: bold;
    color: #333;
    margin-top: 20px;
  }
  
  .slogan {
    font-size: 16px;
    color: #666;
    margin-top: 10px;
    margin-bottom: 20px;
  }

  .title {
    font-size: 20px;
    color: #444;
    margin: 0 0 30px;
    position: relative;

    &:after {
      width: 30px;
      height: 3px;
      background: $--primary-color;
      display: inline-block;
      content: "";
      position: absolute;
      left: 5px;
      bottom: -12px;
    }
  }
}

.logo-wrapper {
  display: flex;
  justify-content: flex-start;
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

.card-wrapper {
  margin-top: 40px;

  img {
    height: 280px;
  }
}
</style>
