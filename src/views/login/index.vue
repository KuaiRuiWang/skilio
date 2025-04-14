<template>
  <div class="login-container" :style="{ backgroundImage: `url(${BgLogin})` }">
    <div class="wrapper">
      <div class="welcome">HELLO</div>
      <div class="title">用户登录</div>
      <LoginPassword />
    </div>
  </div>
</template>

<script setup>
import BgLogin from "@/assets/bg-login.jpg"
import LoginPassword from "./LoginPassword.vue"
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
  //border: 1px dashed black;
  gap: 80px;
  background: white;
  padding: 20px;
  border-radius: 10px;

  .welcome {
    font-size: 30px;
    font-weight: lighter;
    color: #999;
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
