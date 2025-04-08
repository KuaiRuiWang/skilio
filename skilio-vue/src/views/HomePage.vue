<template>
  <div class="main-content">
    <div class="container">
      <SearchSection />
      <SkillTags />
      <div class="skill-section">
        <div class="section-title">
          <h3>为你推荐</h3>
          <div class="right-section">
            <div class="type-switch">
              <button :class="['switch-btn', { active: currentType === 0 }]" @click="currentType = 0">
                <i class="fas fa-graduation-cap"></i> 想学
              </button>
              <button :class="['switch-btn', { active: currentType === 1 }]" @click="currentType = 1">
                <i class="fas fa-chalkboard-teacher"></i> 想教
              </button>
            </div>
            <router-link :to="{ path: '/match', query: { type: currentType } }">查看更多</router-link>
          </div>
        </div>
        <div class="skill-cards">
          <SkillCard v-for="course in recommendedCourses" :key="course.id" :skill="{
            id: course.id,
            type: course.type === 0 ? 'learn' : 'teach',
            title: course.courseName,
            description: course.description || '',
            imageUrl: course.imageUrl || '',
            price: course.skillcoinPrice,
            userName: course.userName,
            userAvatar: course.userAvatar
          }" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from 'vue'
import SearchSection from '../components/SearchSection.vue'
import SkillTags from '../components/SkillTags.vue'
import SkillCard from '../components/SkillCard.vue'
import { getRecommendedCourses } from '../api/course'
import type { CourseWithUser } from '../api/course'
import { useCategoryStore } from '../stores/category'
import { useSearchStore } from '../stores/search'

export default defineComponent({
  name: 'HomePage',
  components: {
    SearchSection,
    SkillTags,
    SkillCard
  },
  setup() {
    // 获取分类 store
    const categoryStore = useCategoryStore()
    // 获取搜索 store
    const searchStore = useSearchStore()

    // 当前选中的类型（0: 想学, 1: 想教）
    const currentType = ref(0)
    // 推荐课程列表
    const recommendedCourses = ref<CourseWithUser[]>([])

    // 获取推荐课程
    const fetchRecommendedCourses = async () => {
      try {
        // 从 store 中获取当前分类 ID 和搜索关键字
        const categoryId = categoryStore.currentCategoryId
        const keyword = searchStore.searchKeyword
        console.log('当前搜索条件:', {
          type: currentType.value,
          categoryId: categoryId || undefined,
          keyword
        })
        const courses = await getRecommendedCourses(
          currentType.value,
          categoryId !== null ? categoryId : undefined,
          keyword
        )
        recommendedCourses.value = courses
      } catch (error) {
        console.error('获取推荐课程失败:', error)
      }
    }

    // 同时监听类型、分类和搜索关键字变化
    watchEffect(() => {
      // 显式地访问所有需要监听的响应式变量
      const categoryId = categoryStore.currentCategoryId
      const keyword = searchStore.searchKeyword
      const type = currentType.value
      console.log('状态变化:', { type, categoryId, keyword })
      fetchRecommendedCourses()
    })

    return {
      currentType,
      recommendedCourses,
      categoryStore,
      searchStore
    }
  }
})
</script>

<style scoped>
.main-content {
  margin-top: 80px;
  padding-bottom: 70px;
}

.section-title {
  font-size: 20px;
  margin: 30px 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-title h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.right-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.right-section a {
  font-size: 14px;
  color: #4a6bff;
  text-decoration: none;
}

.type-switch {
  display: flex;
  gap: 10px;
  background: #f5f5f5;
  padding: 4px;
  border-radius: 12px;
}

.switch-btn {
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.3s ease;
  background: transparent;
  color: #666;
}

.switch-btn.active {
  background: #fff;
  color: #1890ff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.switch-btn i {
  font-size: 1rem;
}

.switch-btn:hover:not(.active) {
  background: rgba(255, 255, 255, 0.5);
}

.skill-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

@media (max-width: 768px) {
  .main-content {
    margin-top: 70px;
  }

  .section-title {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .right-section {
    width: 100%;
    justify-content: space-between;
  }

  .skill-cards {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
}
</style>