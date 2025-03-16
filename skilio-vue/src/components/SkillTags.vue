<template>
  <div class="skill-tags">
    <el-tag v-for="(tag, index) in tags" :key="index" :class="{ active: activeTagIndex === index }"
      @click="setActiveTag(index)" class="skill-tag" :effect="activeTagIndex === index ? 'dark' : 'plain'">
      {{ tag }}
    </el-tag>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tags = ref(['全部', '编程开发', '设计创意', '语言学习', '音乐艺术', '运动健身', '职场技能', '生活技巧'])
const activeTagIndex = ref(0)

const setActiveTag = (index: number) => {
  activeTagIndex.value = index
  // 添加筛选逻辑
}
</script>

<style scoped>
.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 20px 0;
}

.skill-tag {
  background-color: #eef1ff;
  color: #4a6bff;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
}

.skill-tag:hover {
  background-color: #4a6bff;
  color: white;
}

.skill-tag.active {
  background-color: #4a6bff;
  color: white;
}

.el-tag.active {
  background-color: #4a6bff !important;
  color: white !important;
  border-color: #4a6bff !important;
}
</style>