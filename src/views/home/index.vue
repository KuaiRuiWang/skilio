<template>
  <div class="container" :style="{ backgroundImage: `url(${BgLogin})` }">
    <div class="header">
      <div class="logo-wrapper">
        <img src="@/assets/logo.png" alt="Skilio Logo" v-if="logoExists" />
        <div class="text">Skilio</div>
      </div>
      <div class="user-info" v-if="userInfo">
        <span>欢迎您，{{ userInfo.username }}</span>
      </div>
    </div>
    <div class="content">
      <div class="welcome-text">
        <h1>Skilio 视频教学平台</h1>
        <p>高效互动的在线教育解决方案</p>
      </div>
      <div class="wrapper">
        <div class="btn" @click="handleCreate">
          <div class="icon">
            <el-icon :size="50" color="#094fd2">
              <DataLine />
            </el-icon>
          </div>
          <div>创建会议</div>
        </div>
        <div class="btn" @click="handleJoin">
          <div class="icon">
            <el-icon :size="50" color="#094fd2">
              <Plus />
            </el-icon>
          </div>
          <div>加入会议</div>
        </div>
      </div>
    </div>
    <CreateForm ref="createRef" />
    <JoinForm ref="joinRef" />
  </div>
</template>

<script setup>
import BgLogin from '@/assets/bg-login.jpg';
import CreateForm from './components/CreateForm.vue';
import JoinForm from './components/JoinForm.vue';
import { getUserInfo } from '@/api';
import Loading from '@/components/loading';
import { ref, onMounted } from 'vue';

const createRef = ref();
const joinRef = ref();
const logoExists = ref(true);
const userInfo = ref(null);

async function handleCreate() {
  try {
    Loading.show();
    const info = await getUserInfo();
    userInfo.value = info;
    createRef.value.open();
  } catch (e) {
    console.error(e);
  } finally {
    Loading.close();
  }
}

function handleJoin() {
  joinRef.value.open();
}

// 处理logo加载错误
onMounted(async () => {
  const img = new Image()
  img.src = new URL('@/assets/logo.png', import.meta.url).href
  img.onerror = () => {
    logoExists.value = false
  }
  
  try {
    const info = await getUserInfo();
    userInfo.value = info;
  } catch (e) {
    console.error('获取用户信息失败', e);
  }
})
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100vh;
  position: relative;
  @include scrollbar();
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  width: 100%;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.8);
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
  
  .user-info {
    font-size: 16px;
    color: #333;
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

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.welcome-text {
  text-align: center;
  margin-bottom: 50px;
  
  h1 {
    font-size: 40px;
    color: #fff;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
    margin-bottom: 10px;
  }
  
  p {
    font-size: 20px;
    color: #fff;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  }
}

.wrapper {
  display: flex;
  gap: 50px;

  .btn {
    width: 150px;
    height: 150px;
    background: white;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    font-weight: bold;
    transition: transform 0.5s;

    &:hover {
      box-shadow: 0 0 5px 3px rgba(0, 0, 0, 0.12);
      transform: translateY(-10px);
    }
  }
}
</style>
