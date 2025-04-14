<!--
 * @Author: Mr.Li
 * @Date: 11/4/2024 10:03
 * @Description: 共享屏幕按钮
-->
<template>
  <div v-if="!disabled" class="act">
    <div class="btn" @click.stop="openDialog">
      <svg-icon name="icon-airplay" color="#000"></svg-icon>
    </div>
    <div class="dialog" :style="{ height: showDialog ? '101px' : 0 }">
      <div class="item" @click="openScreen">
        <svg-icon name="icon-select-window" color="#c4c7c5"></svg-icon>
        <span class="text">展示其他内容</span>
      </div>
      <div class="item" @click="closeScreen">
        <svg-icon name="icon-stop" color="#c4c7c5"></svg-icon>
        <span class="text">停止展示</span>
      </div>
    </div>
  </div>
  <div v-else class="btn" @click="openScreen">
    <svg-icon name="icon-airplay" color="#fff"></svg-icon>
  </div>
</template>

<script setup>
const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
});
const showDialog = ref(false);

const emit = defineEmits(['close', 'open']);

function openScreen() {
  showDialog.value = false;
  emit('open');
}

function closeScreen() {
  emit('close');
}

function openDialog() {
  if (showDialog.value) {
    showDialog.value = false;
  } else {
    showDialog.value = true;
    document.body.addEventListener(
      'click',
      () => {
        showDialog.value = false;
      },
      {
        once: true,
      },
    );
  }
}
</script>

<style scoped lang="scss">
.act {
  position: relative;

  .btn {
    background: #a8c7fa;
    &:hover {
      background: #93afdc;
    }
  }

  .dialog {
    position: absolute;
    bottom: 65px;
    width: 220px;
    //border: 1px dashed white;
    left: 0;
    background: #1e1f20;
    border-radius: 8px;
    overflow: hidden;
    transition: height 0.5s;

    .item {
      display: flex;
      justify-content: flex-start;
      align-content: center;
      gap: 8px;
      font-size: 20px;
      cursor: pointer;

      .text {
        font-size: 14px;
      }

      padding: 15px;
      //border: 1px dashed black;
      &:hover {
        background: #2e2f2f;
      }
    }
  }
}

.btn {
  background: #343537;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  font-size: 26px;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
}
</style>
