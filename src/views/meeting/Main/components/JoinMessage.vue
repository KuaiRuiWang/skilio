<!--
  @Description: 加入会议的弹窗内容
  @Author: Mr.Li
  @E-mail: 
  @Date: 10/28/2024 20:05
-->
<template>
  <div class="wrapper">
    <div class="content">
      <div class="avatar">
        <img :src="avatar" alt="" />
      </div>
      <div class="text">{{ name }}申请加入会议！</div>
    </div>
    <div class="footer">
      <el-button type="danger" @click="cancel">拒绝</el-button>
      <el-button type="primary" @click="success">通过</el-button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  name: {
    type: String,
    default: '',
  },
  avatar: {
    type: String,
    default: '',
  },
  onSuccess: {
    type: Function,
    default: () => {},
  },
  onCancel: {
    type: Function,
    default: () => {},
  },
});

function success() {
  props.onSuccess();
}

function cancel() {
  props.onCancel();
}
</script>

<style scoped lang="scss">
.content {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;
  width: 280px;
  padding-top: 5px;
}

.avatar {
  font-size: 0;
  width: 36px;
  height: 36px;
  img {
    width: 36px;
    height: 36px;
    border-radius: 50%;
  }
}

.text {
  font-size: 16px;
  color: #333;
}

.footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 5px;
}
</style>
