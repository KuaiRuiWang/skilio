<!--
  @Description: index
  @Author: Mr.Li
  @E-mail: 
  @Date: 10/26/2024 14:39
-->
<template>
  <div class="container">
    <div class="content">
      <VideoCard />
      <FormCard @on-join="handleJoin" />
    </div>
    <InviteDialog />
  </div>
</template>

<script setup>
import VideoCard from './VideoCard.vue';
import FormCard from './FormCard.vue';
import InviteDialog from './InviteDialog.vue';

const emit = defineEmits(['onConfirm']);
function handleJoin() {
  emit('onConfirm');
}
</script>

<style scoped lang="scss">
@import 'index';
</style>
