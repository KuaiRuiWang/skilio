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
import { defineComponent, onMounted, nextTick } from 'vue'
import { useCategoryStore } from '../stores/category'

export default defineComponent({
  name: 'SkillTags',
  emits: ['categoryChange'],
  setup(_, { emit }) {
    const categoryStore = useCategoryStore()

    // 处理分类点击
    const handleCategoryClick = (categoryId: number) => {
      console.log('用户点击分类:', categoryId)
      categoryStore.setCurrentCategory(categoryId)
      // 触发父组件的事件，通知分类变化
      emit('categoryChange', categoryId)
    }

    // 页面加载时获取数据
    onMounted(async () => {
      console.log('SkillTags组件挂载，当前分类ID:', categoryStore.currentCategoryId)
      const savedId = localStorage.getItem('currentCategoryId')
      console.log('localStorage中保存的分类ID:', savedId)

      await categoryStore.fetchCategories()

      // 确保渲染完成后再触发事件
      await nextTick()

      // 如果已经有存储的分类ID，确保它被正确应用
      if (categoryStore.currentCategoryId) {
        console.log('应用存储的分类ID:', categoryStore.currentCategoryId)
        emit('categoryChange', categoryStore.currentCategoryId)
      }
      // 如果没有选中的分类，选中第一个
      else if (categoryStore.categories.length > 0) {
        console.log('没有选中的分类，选择第一个:', categoryStore.categories[0].id)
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