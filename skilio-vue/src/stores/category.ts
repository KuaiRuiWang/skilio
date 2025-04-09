import { defineStore } from 'pinia'
import { ref } from 'vue'
import { listCategories } from '../api/course'
import type { SkillCategory } from '../api/course'

export const useCategoryStore = defineStore('category', () => {
  // 所有分类列表
  const categories = ref<SkillCategory[]>([])
  // 从localStorage获取上次选择的分类ID，如果没有则为null
  const savedCategoryId = localStorage.getItem('currentCategoryId')
  // 当前选中的分类ID
  const currentCategoryId = ref<number | null>(savedCategoryId ? parseInt(savedCategoryId) : null)

  // 获取所有分类
  const fetchCategories = async () => {
    try {
      console.log('开始获取分类数据，当前选中的分类ID:', currentCategoryId.value)
      const categoryList = await listCategories()
      
      // 如果返回的列表为空，保持当前选择不变
      if (!categoryList || categoryList.length === 0) {
        console.warn('获取到的分类列表为空，保持当前选择')
        return
      }
      
      // 更新分类列表
      categories.value = categoryList.filter(category => category.status)
      console.log('过滤后的分类列表:', categories.value)
      
      // 如果从localStorage读取了分类ID但该分类不存在于新列表中
      if (currentCategoryId.value && !categories.value.some(cat => cat.id === currentCategoryId.value)) {
        console.warn('保存的分类ID不在可用列表中，重置为第一个分类')
        if (categories.value.length > 0) {
          currentCategoryId.value = categories.value[0].id
          localStorage.setItem('currentCategoryId', currentCategoryId.value.toString())
        } else {
          currentCategoryId.value = null
          localStorage.removeItem('currentCategoryId')
        }
      }
      
      // 如果还没有选中的分类且有可用分类，默认选中第一个
      if (!currentCategoryId.value && categories.value.length > 0) {
        console.log('没有选中的分类，默认选择第一个:', categories.value[0].id)
        currentCategoryId.value = categories.value[0].id
        localStorage.setItem('currentCategoryId', currentCategoryId.value.toString())
      }
    } catch (error) {
      console.error('获取分类列表失败，保持当前选择:', error)
      // 错误时不重置当前选择，保持用户体验
    }
  }

  // 设置当前选中的分类
  const setCurrentCategory = (categoryId: number) => {
    currentCategoryId.value = categoryId
    // 保存到localStorage
    localStorage.setItem('currentCategoryId', categoryId.toString())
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
    // 清除localStorage中的分类ID
    localStorage.removeItem('currentCategoryId')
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