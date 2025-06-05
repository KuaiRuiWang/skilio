import { defineStore } from 'pinia'
import { ref } from 'vue'

// 防抖函数
let searchTimer: NodeJS.Timeout | null = null

export const useSearchStore = defineStore('search', () => {
  // 搜索关键字
  const searchKeyword = ref<string>('')
  // 搜索回调函数数组
  const searchCallbacks: ((keyword: string) => void)[] = []

  // 设置搜索关键字
  const setSearchKeyword = (keyword: string) => {
    searchKeyword.value = keyword

    // 防抖处理，避免频繁触发搜索
    if (searchTimer) {
      clearTimeout(searchTimer)
    }

    searchTimer = setTimeout(() => {
      // 通知所有注册的回调函数
      searchCallbacks.forEach(callback => callback(keyword))
    }, 300) // 300ms防抖时间
  }

  // 清空搜索关键字
  const clearSearchKeyword = () => {
    searchKeyword.value = ''
    // 立即通知搜索已清空
    searchCallbacks.forEach(callback => callback(''))
  }

  // 注册搜索回调
  const onSearch = (callback: (keyword: string) => void) => {
    searchCallbacks.push(callback)
    return () => {
      // 返回取消注册的函数
      const index = searchCallbacks.indexOf(callback)
      if (index !== -1) {
        searchCallbacks.splice(index, 1)
      }
    }
  }

  // 重置状态
  const reset = () => {
    searchKeyword.value = ''
    // 清理定时器
    if (searchTimer) {
      clearTimeout(searchTimer)
      searchTimer = null
    }
    // 不触发回调，因为通常是在组件卸载时调用
  }

  return {
    searchKeyword,
    setSearchKeyword,
    clearSearchKeyword,
    onSearch,
    reset
  }
}) 