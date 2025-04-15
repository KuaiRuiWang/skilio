<!--
  @Description: VideoCard
  @Author: Mr.Li
  @E-mail: 
  @Date: 10/27/2024 12:34
-->
<template>
  <div class="video-wrapper">
    <video v-if="hasVideoInput" ref="videoRef" autoplay></video>
    <div v-else class="tip">{{ tip }}</div>
    <div class="bottom">
      <!-- 显示麦克风音量 -->
      <div class="left"></div>
      <div class="middle">
        <MicroButton :disabled="!hasAudioInput" :volume="volume" @close="closeMicro" @open="openMicro" />
        <VideoButton :disabled="!hasVideoInput" @close="closeVideo" @open="openVideo" />
      </div>
      <div class="right"></div>
    </div>
  </div>
</template>

<script setup>
import MicroButton from './MicroButton.vue';
import VideoButton from './VideoButton.vue';
import { useDevice } from './use-device';

const {
  initDevice,
  hasAudioInput,
  hasAudioOutput,
  hasVideoInput,
  tip,
  videoRef,
  volume,
  closeMicro,
  openMicro,
  closeVideo,
  openVideo,
} = useDevice();
initDevice();
</script>

<style scoped lang="scss">
.video-wrapper {
  background: #1a212e;
  width: 600px;
  height: 460px;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  z-index: 1;

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .tip {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    color: rgba(255, 255, 255, 0.9);
    font-size: 22px;
    position: absolute;
    top: 0;
    left: 0;
    text-align: center;
    padding: 0 20px;
  }

  .bottom {
    position: absolute;
    bottom: 0;
    font-size: 18px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 80px;

    .left {
      height: 80px;
      width: 50px;
    }

    .middle {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0;
      gap: 20px;
    }

    .right {
      width: 50px;
      height: 80px;
    }
  }
}

@media (max-width: 1200px) {
  .video-wrapper {
    width: 570px;
    height: 430px;
  }
}

@media (max-width: 1000px) {
  .video-wrapper {
    width: 520px;
    height: 400px;
  }
}

@media (max-width: 768px) {
  .video-wrapper {
    width: 100%;
    max-width: 500px;
    height: 380px;
  }
}

@media (max-width: 480px) {
  .video-wrapper {
    height: 350px;
  }
}
</style>
