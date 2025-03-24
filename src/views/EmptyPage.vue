<script setup lang="ts">
// 通用空页面组件，用于创建其他页面
import { Document } from '@element-plus/icons-vue';

const props = defineProps<{
  title: string;
}>();
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">{{ title }}</h2>
    </div>
    
    <el-card class="empty-content">
      <div class="empty-placeholder">
        <el-empty description="这是{{ title }}页面">
          <template #image>
            <el-icon :size="60"><Document /></el-icon>
          </template>
        </el-empty>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.empty-content {
  min-height: 400px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.empty-placeholder {
  text-align: center;
}
</style> 