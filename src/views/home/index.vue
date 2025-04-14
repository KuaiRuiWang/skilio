<template>
  <div class="container" :style="{ backgroundImage: `url(${BgLogin})` }">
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

const createRef = ref();
const joinRef = ref();

async function handleCreate() {
  try {
    Loading.show();
    await getUserInfo();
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
  justify-content: center;
  align-items: center;
}

.wrapper {
  display: flex;
  gap: 50px;

  .btn {
    width: 150px;
    height: 150px;
    //border: 1px dashed black;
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
