<!--
  @Description: index
  @Author: Mr.Li
  @E-mail: 
  @Date: 10/26/2024 13:11
-->
<template>
  <div class="container">
    <Ready v-if="actCard === 'Ready'" @on-confirm="onConfirm" />
    <Main v-else @hangup="onHangup" />
  </div>
</template>

<script setup>
import Main from './Main/index.vue';
import Ready from '@/views/meeting/Ready/index.vue';
import socket from '@/utils/socket';

const actCard = ref('Ready');

function onConfirm() {
  actCard.value = 'Main';
}

function onHangup() {
  actCard.value = 'Ready';
}

onUnmounted(() => {
  socket?.close();
});
</script>

<style scoped lang="scss"></style>
