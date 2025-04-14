<template>
  <div class="d-loading">
    <div class="icon">
      <ElLoading style="width: 1em; height: 1em" />
    </div>
    <div class="message">{{ message }}</div>
  </div>
</template>

<script setup>
import { Loading as ElLoading } from '@element-plus/icons-vue';

const props = defineProps({
  message: {
    type: String,
    default: '',
  },
  // eslint-disable-next-line vue/require-default-prop
  onDestroy: {
    type: Function,
    default: () => {},
  },
});

// const visible = ref(false)

function close() {
  props.onDestroy();
}

defineExpose({
  close,
});
</script>

<style scoped lang="scss">
.d-loading {
  position: fixed;
  z-index: 10000;
  left: 50%;
  top: 20vh;
  /*border: 1px dashed black;*/
  width: 100px;
  height: 100px;
  color: white;
  background-color: rgba(0, 0, 0, 0.6);
  border-radius: 10px;
  transform: translate(-50%);
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  @keyframes t {
    0% {
      transform: rotate(0);
    }
    100% {
      transform: rotate(720deg);
    }
  }

  .icon {
    font-size: 30px;
    width: 30px;
    height: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 0.8;
    //border: 1px dashed white;
    animation: t 3.2s linear infinite;
  }

  .message {
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 0 5px;
    margin-top: 5px;
  }
}
</style>
