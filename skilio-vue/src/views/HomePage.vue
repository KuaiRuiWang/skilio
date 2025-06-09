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
              <button :class="['switch-btn', { active: currentType === 0 }]" @click="handleTypeChange(0)">
                <i class="fas fa-graduation-cap"></i> 想学
              </button>
              <button :class="['switch-btn', { active: currentType === 1 }]" @click="handleTypeChange(1)">
                <i class="fas fa-chalkboard-teacher"></i> 想教
              </button>
            </div>
            <!-- <router-link :to="{ path: '/match', query: { type: currentType } }">查看更多</router-link> -->
          </div>
        </div>
        <div class="skill-cards">
          <SkillCard v-for="course in recommendedCourses" :key="course.id" :skill="{
            id: String(course.id),
            type: course.type,
            title: course.courseName,
            description: course.description || '',
            imageUrl: course.imageUrl || '',
            price: course.skillcoinPrice,
            userName: course.userName,
            userAvatar: course.userAvatar
          }" route-prefix="/discover" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch, onMounted, onUnmounted } from 'vue'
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
    const categoryStore = useCategoryStore()
    const searchStore = useSearchStore()

    // 从localStorage获取用户上次选择的类型，如果没有则默认为0
    const savedType = localStorage.getItem('currentSkillType')
    const currentType = ref(savedType ? parseInt(savedType) : 0)
    const recommendedCourses = ref<CourseWithUser[]>([])

    const fetchRecommendedCourses = async () => {
      try {
        const categoryId = categoryStore.currentCategoryId
        const keyword = searchStore.searchKeyword
        console.log('当前搜索条件:', {
          type: currentType.value,
          categoryId: categoryId || undefined,
          keyword
        })
        const courses = await getRecommendedCourses(
          currentType.value,
          categoryId !== null ? categoryId : 101,
          keyword
        )
        recommendedCourses.value = courses
      } catch (error) {
        console.error('获取推荐课程失败:', error)
      }
    }

    // 监听分类变化
    watch(
      () => categoryStore.currentCategoryId,
      (newVal) => {
        if (newVal !== null) {
          fetchRecommendedCourses()
        }
      }
    )

    // 手动处理类型切换
    const handleTypeChange = (type: number) => {
      currentType.value = type
      // 保存用户选择到localStorage
      localStorage.setItem('currentSkillType', type.toString())
      fetchRecommendedCourses()
    }

    // 注册搜索回调，实现实时搜索
    const unregisterSearchCallback = searchStore.onSearch((keyword) => {
      console.log('搜索关键字变化:', keyword)
      fetchRecommendedCourses()
    })

    // 组件挂载时加载推荐课程
    onMounted(() => {
      // 在控制台显示初始状态
      console.log('主页加载，当前分类ID:', categoryStore.currentCategoryId)
      console.log('主页加载，当前类型:', currentType.value)

      // 确保分类ID和类型都被正确恢复并应用
      if (localStorage.getItem('currentCategoryId')) {
        console.log('从localStorage恢复分类ID:', localStorage.getItem('currentCategoryId'))
      }

      // 无论如何都加载推荐课程
      fetchRecommendedCourses()
    })

    // 组件卸载时取消搜索回调注册
    onUnmounted(() => {
      if (unregisterSearchCallback) {
        unregisterSearchCallback()
      }
    })

    return {
      currentType,
      recommendedCourses,
      categoryStore,
      searchStore,
      handleTypeChange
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