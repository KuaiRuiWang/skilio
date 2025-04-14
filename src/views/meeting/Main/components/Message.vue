<!--
 * @Author: Mr.Li
 * @Date: 11/4/2024 16:32
 * @Description: 左侧的消息列表
-->
<template>
  <div class="list">
    <div class="item" v-for="item in list" :key="item.id">
      <span class="name">{{ item.name }}：</span>
      <span>{{ item.content }}</span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  list: {
    type: Array,
    default: () => [],
  },
});
</script>

<style scoped lang="scss">
.list {
  position: absolute;
  left: 20px;
  bottom: 85px;
  //border: 1px dashed white;
}

@keyframes fade {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  50% {
    opacity: 0.7;
  }
  100% {
    opacity: 0;
    transform: translateY(-200px);
  }
}
.item {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  animation: fade 10s linear;
  padding: 5px 0;
  opacity: 0;
}
</style>
