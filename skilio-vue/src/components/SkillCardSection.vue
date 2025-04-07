<template>
  <div class="skill-section">
    <div class="section-title">
      <h3>{{ title }}</h3>
      <router-link :to="{ path: '/match', query: { section: sectionType, type: defaultType } }">查看更多</router-link>
    </div>
    <div class="skill-cards">
      <SkillCard v-for="skill in skills" :key="skill.id" :skill="skill" />
    </div>
  </div>
</template>

<script setup lang="ts">
import SkillCard from './SkillCard.vue'

// Define the skill interface
interface Skill {
  id: number
  type: 'teach' | 'learn'
  title: string
  description: string
  imageUrl: string
  userName: string
  userAvatar: string
  price: string
}

// Define props
defineProps({
  title: {
    type: String,
    required: true
  },
  skills: {
    type: Array as () => Skill[],
    required: true
  },
  sectionType: {
    type: String,
    default: 'all'
  },
  defaultType: {
    type: String,
    default: 'all'
  }
})

defineOptions({
  name: 'SkillCardSection'
})
</script>

<style scoped>
.section-title {
  font-size: 20px;
  margin: 30px 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-title a {
  font-size: 14px;
  color: #4a6bff;
  text-decoration: none;
}

.skill-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

@media (max-width: 768px) {
  .skill-cards {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
}
</style>