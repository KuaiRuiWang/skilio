import { defineStore } from 'pinia'
import { ref } from 'vue'
import { listCategories } from '../api/course'
import type { SkillCategory } from '../api/course'

export const useCategoryStore = defineStore('category', () => {
  // 所有分类列表
  const categories = ref<SkillCategory[]>([])
  // 当前选中的分类ID
  const currentCategoryId = ref<number | null>(null)

  // 获取所有分类
  const fetchCategories = async () => {
    try {
      const categoryList = await listCategories()
      categories.value = categoryList.filter(category => category.status)
      // 如果还没有选中的分类，默认选中第一个
      if (categories.value.length > 0 && !currentCategoryId.value) {
        currentCategoryId.value = categories.value[0].id
      }
    } catch (error) {
      console.error('获取分类列表失败:', error)
    }
  }

  // 设置当前选中的分类
  const setCurrentCategory = (categoryId: number) => {
    currentCategoryId.value = categoryId
  }

  // 获取当前选中的分类信息
  const getCurrentCategory = () => {
    if (!currentCategoryId.value) return null
    return categories.value.find(category => category.id === currentCategoryId.value)
  }

  // 重置状态
  const reset = () => {
    categories.value = []
    currentCategoryId.value = null
  }

  return {
    categories,
    currentCategoryId,
    fetchCategories,
    setCurrentCategory,
    getCurrentCategory,
    reset
  }
}) 