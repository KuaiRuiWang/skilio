<!--
  @Description: InviteDialog
  @Author: Mr.Li
  @E-mail: 
  @Date: 11/10/2024 14:41
-->
<template>
  <div class="wrapper" v-show="show">
    <div class="header">
      <div class="title">会议准备就绪</div>
      <el-icon :size="18" class="close" @click="close">
        <Close />
      </el-icon>
    </div>
    <div class="tip">您可以将此会议链接分享给想要邀请参加会议的对象</div>
    <div class="content">
      <span>{{ route.query.meetingId }}</span>
      <el-icon class="copy pointer meetingId" :size="20" :data-clipboard-text="meetingUrl">
        <CopyDocument />
      </el-icon>
    </div>
  </div>
</template>

<script setup>
import { useCopy } from '@/hooks/use-copy';

const route = useRoute();
const meetingUrl = location.href;

useCopy('.meetingId');
const show = ref(true);

function close() {
  show.value = false;
}

function open() {
  show.value = true;
}

defineExpose({
  open,
});
</script>

<style scoped lang="scss">
.wrapper {
  background-color: white;
  padding: 20px;
  position: absolute;
  bottom: 20px;
  left: 20px;
  color: #333;
  width: 360px;
  border-radius: 10px;
  box-shadow: 0 0 5px 5px rgba(0, 0, 0, 0.1);
  z-index: 10;
}

.header {
  display: flex;
  justify-content: space-between;
  align-content: center;

  .title {
    font-size: 18px;
  }

  .close {
    color: #888;
    cursor: pointer;
    width: 25px;
    height: 25px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 3px;

    &:hover {
      color: $--primary-color;
      //color: #555;
      background-color: #f0f0f0;
    }
  }
}

.tip {
  padding: 10px 0;
  font-size: 15px;
}

.content {
  background-color: #f1f3f4;
  padding: 10px;
  border-radius: 3px;
  display: flex;
  justify-content: space-between;
  align-content: center;
  font-size: 16px;
}

@media (max-width: 768px) {
  .wrapper {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    max-width: 360px;
  }
}
</style>
