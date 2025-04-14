<!--
  @Description: App.vue
  @Author: Mr.Li
  @E-mail: 
  @Date: 10/30/2023 21:24
-->
<template>
  <el-config-provider :locale="zhCn" size="default" :z-index="200">
    <router-view />
  </el-config-provider>
</template>

<script setup>
import { ElConfigProvider } from 'element-plus';
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';
// 一键复制文本
import { useCopy } from '@/hooks/use-copy.js';
useCopy();
</script>

<style scoped></style>
