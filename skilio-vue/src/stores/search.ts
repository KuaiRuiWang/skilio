import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSearchStore = defineStore('search', () => {
  // 搜索关键字
  const searchKeyword = ref<string>('')

  // 设置搜索关键字
  const setSearchKeyword = (keyword: string) => {
    searchKeyword.value = keyword
  }

  // 清空搜索关键字
  const clearSearchKeyword = () => {
    searchKeyword.value = ''
  }

  // 重置状态
  const reset = () => {
    searchKeyword.value = ''
  }

  return {
    searchKeyword,
    setSearchKeyword,
    clearSearchKeyword,
    reset
  }
}) 