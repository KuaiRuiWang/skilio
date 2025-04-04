<template>
  <div class="main-content">
    <div class="container">
      <SearchSection />
      <SkillTags />
      <SkillCardSection title="为你推荐" :skills="recommendedSkills" sectionType="recommended" defaultType="all" />
      <SkillCardSection title="热门想学" :skills="popularLearningSkills" sectionType="popular" defaultType="learn" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SearchSection from '../components/SearchSection.vue'
import SkillTags from '../components/SkillTags.vue'
import SkillCardSection from '../components/SkillCardSection.vue'
import type { Skill } from '../components/SkillCard.vue'

// Mock data for skills
const recommendedSkills = ref<Skill[]>([
  {
    id: 1,
    type: 'teach',
    title: 'Vue.js前端开发入门到精通',
    description: '3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。',
    imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '张开发',
    userAvatar: 'https://randomuser.me/api/portraits/men/42.jpg',
    price: 20
  },
  {
    id: 2,
    type: 'teach',
    title: '民谣吉他弹唱教学',
    description: '5年吉他教学经验，可教授基础指法、和弦转换、节奏型，一个月让你能够自弹自唱。',
    imageUrl: 'https://images.unsplash.com/photo-1549213783-8284d0336c4f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '李音乐',
    userAvatar: 'https://randomuser.me/api/portraits/women/42.jpg',
    price: 15
  },
  {
    id: 3,
    type: 'learn',
    title: '商务英语口语提升',
    description: '即将进入外企工作，希望能提升商务英语口语能力，特别是会议发言和谈判技巧。',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '王职场',
    userAvatar: 'https://randomuser.me/api/portraits/women/22.jpg',
    price: 25
  },
  {
    id: 4,
    type: 'teach',
    title: 'Python数据分析与可视化',
    description: '数据分析师，精通Pandas、Numpy、Matplotlib等库，可教授从数据清洗到可视化全流程。',
    imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '赵数据',
    userAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    price: 30
  }
])

const popularLearningSkills = ref<Skill[]>([
  {
    id: 5,
    type: 'learn',
    title: '手机摄影入门技巧',
    description: '想学习如何用手机拍出好看的照片，包括构图、光线运用和后期修图等基础知识。',
    imageUrl: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '陈同学',
    userAvatar: 'https://randomuser.me/api/portraits/men/62.jpg',
    price: 10
  },
  {
    id: 6,
    type: 'learn',
    title: 'Java后端开发基础',
    description: '计算机专业大二学生，想学习Java后端开发，希望能找到有实际项目经验的老师指导。',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '林同学',
    userAvatar: 'https://randomuser.me/api/portraits/women/62.jpg',
    price: 20
  },
  {
    id: 7,
    type: 'learn',
    title: '数字插画设计入门',
    description: '对插画设计很感兴趣，想学习Procreate或PS进行创作，希望能有系统的指导。',
    imageUrl: 'https://images.unsplash.com/photo-1483058712412-4245e9b90334?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '黄同学',
    userAvatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    price: 15
  },
  {
    id: 8,
    type: 'learn',
    title: '居家健身计划指导',
    description: '想学习科学的居家健身方法，希望能有专业教练指导制定适合自己的健身计划。',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '刘同学',
    userAvatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    price: 25
  }
])
</script>

<style scoped>
.main-content {
  margin-top: 80px;
  padding-bottom: 70px;
}

@media (max-width: 768px) {
  .main-content {
    margin-top: 70px;
  }
}
</style>