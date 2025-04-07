<template>
  <div class="skill-tags">
    <el-tag v-for="category in categories" :key="category.id" :class="{ active: activeCategoryId === category.id }"
      @click="setActiveCategory(category.id)" class="skill-tag"
      :effect="activeCategoryId === category.id ? 'dark' : 'plain'">
      {{ category.categoryName }}
    </el-tag>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import { listCategories } from '../api/course'
import type { SkillCategory } from '../api/course'

export default defineComponent({
  name: 'SkillTags',
  emits: ['categoryChange'],
  setup(_, { emit }) {
    // 分类列表数据
    const categories = ref<SkillCategory[]>([])
    // 当前选中的分类ID
    const activeCategoryId = ref<number | null>(null)

    // 设置选中的分类
    const setActiveCategory = (categoryId: number) => {
      activeCategoryId.value = categoryId
      // 触发父组件的事件，通知分类变化
      emit('categoryChange', categoryId)
    }

    // 获取分类数据
    const fetchCategories = async () => {
      try {
        const categoryList = await listCategories()
        // 只显示状态为启用的分类
        categories.value = categoryList.filter(category => category.status)
        // 默认选中第一个分类
        if (categories.value.length > 0 && !activeCategoryId.value) {
          setActiveCategory(categories.value[0].id)
        }
      } catch (error) {
        console.error('获取分类数据失败:', error)
      }
    }

    // 页面加载时获取数据
    onMounted(() => {
      fetchCategories()
    })

    return {
      categories,
      activeCategoryId,
      setActiveCategory
    }
  }
})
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