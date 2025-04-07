<template>
  <div class="skill-tags">
    <el-tag v-for="category in categoryStore.categories" :key="category.id"
      :class="{ active: categoryStore.currentCategoryId === category.id }" @click="handleCategoryClick(category.id)"
      class="skill-tag" :effect="categoryStore.currentCategoryId === category.id ? 'dark' : 'plain'">
      {{ category.categoryName }}
    </el-tag>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue'
import { useCategoryStore } from '../stores/category'

export default defineComponent({
  name: 'SkillTags',
  emits: ['categoryChange'],
  setup(_, { emit }) {
    const categoryStore = useCategoryStore()

    // 处理分类点击
    const handleCategoryClick = (categoryId: number) => {
      categoryStore.setCurrentCategory(categoryId)
      // 触发父组件的事件，通知分类变化
      emit('categoryChange', categoryId)
    }

    // 页面加载时获取数据
    onMounted(async () => {
      await categoryStore.fetchCategories()
      // 如果没有选中的分类，选中第一个
      if (!categoryStore.currentCategoryId && categoryStore.categories.length > 0) {
        handleCategoryClick(categoryStore.categories[0].id)
      }
    })

    return {
      categoryStore,
      handleCategoryClick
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