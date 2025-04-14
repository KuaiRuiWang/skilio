<template>
  <transition name="message-fade" @before-leave="onClose" @after-leave="onDestroy">
    <div class="d-message" v-if="visible" :style="style">
      <div class="d-content">
        <el-icon class="icon" :color="current.color" :size="16">
          <Component :is="current.icon" />
        </el-icon>
        <span>{{ message }}</span>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue';
import { getLastTop } from './instance';
import { ElIcon } from 'element-plus';
import { CircleCheckFilled, WarningFilled, CircleCloseFilled, InfoFilled } from '@element-plus/icons-vue';
// defineEmits('destroy')
const props = defineProps({
  type: {
    type: String,
    default: null,
  },
  message: {
    type: String,
    default: '',
  },
  zIndex: {
    type: Number,
    default: 10000,
  },
  id: {
    type: Number,
    default: 1,
  },
  onClose: {
    type: Function,
    default: () => {},
  },
  onDestroy: {
    type: Function,
    default: () => {},
  },
  duration: {
    type: Number,
    default: 3000,
  },
});

const iconMap = {
  success: {
    icon: CircleCheckFilled,
    color: '#4cd964',
  },
  warning: {
    icon: WarningFilled,
    color: '#f0ad4e',
  },
  error: {
    icon: CircleCloseFilled,
    color: '#f56c6c',
  },
  info: {
    icon: InfoFilled,
    color: '#909399',
  },
};

const current = computed(() => {
  return iconMap[props.type];
});

const visible = ref(false);

const lastTop = computed(() => getLastTop(props.id));

function getBottom() {
  return 55 + lastTop.value;
}

const style = computed(() => {
  return {
    top: lastTop.value + 16 + 'px',
    'z-index': props.zIndex,
  };
});

function close() {
  visible.value = false;
}

onMounted(() => {
  setTimeout(() => {
    visible.value = false;
  }, props.duration);
  visible.value = true;
});

defineExpose({
  visible,
  close,
  getBottom,
});
</script>

<style lang="scss">
.d-message {
  position: fixed;
  left: 50%;
  padding: 10px 16px;
  background-color: white;
  box-shadow: 0 5px 10px 3px rgba(0, 0, 0, 0.08);
  border-radius: 2px;
  font-size: 14px;
  transform: translate(-50%);
}

.d-content {
  color: #333;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 5px;
}

.message-fade-enter-active,
.message-fade-leave-active {
  transition: all 0.5s ease-out;
}

.message-fade-enter-from,
.message-fade-leave-to {
  transform: translate(-50%, -10vh);
  opacity: 0;
}
</style>
