<template>
  <div class="search-section">
    <div class="search-container">
      <h2>发现你感兴趣的技能</h2>
      <div class="search-box">
        <el-input v-model="searchStore.searchKeyword" placeholder="搜索技能、兴趣或用户..." :prefix-icon="Search"
          @input="handleInput" @keyup.enter="handleSearch" clearable />
        <el-button type="primary" color="#ff6b4a" @click="handleSearch" :disabled="!searchStore.searchKeyword">
          <el-icon>
            <Search />
          </el-icon>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { Search, Close } from '@element-plus/icons-vue'
import { useSearchStore } from '../stores/search'

export default defineComponent({
  name: 'SearchSection',
  setup() {
    const searchStore = useSearchStore()
    const isSearching = ref(false)

    // 处理输入
    const handleInput = (value: string) => {
      searchStore.setSearchKeyword(value)
    }

    // 处理搜索按钮点击
    const handleSearch = () => {
      isSearching.value = true
      searchStore.setSearchKeyword(searchStore.searchKeyword) // 强制触发搜索
      setTimeout(() => {
        isSearching.value = false
      }, 500)
    }

    // 处理清空
    const handleClear = () => {
      searchStore.clearSearchKeyword()
    }

    return {
      searchStore,
      handleInput,
      handleSearch,
      handleClear,
      isSearching,
      Search,
      Close
    }
  }
})
</script>

<style scoped>
.search-section {
  background-color: #4a6bff;
  padding: 30px 0;
  border-radius: 10px;
  margin-bottom: 30px;
  color: white;
}

.search-container {
  text-align: center;
}

.search-container h2 {
  margin-bottom: 20px;
  font-size: 24px;
}

.search-box {
  display: flex;
  max-width: 600px;
  margin: 0 auto;
  background: white;
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  align-items: center;
}

.search-box :deep(.el-input__wrapper) {
  background-color: transparent;
  box-shadow: none !important;
  padding: 0 20px;
  border: none;
}

.search-box :deep(.el-input__inner) {
  height: 50px;
  font-size: 16px;
}

.search-box :deep(.el-input) {
  flex: 1;
}

.search-box .el-button {
  border-radius: 0 30px 30px 0;
  font-weight: bold;
  height: 65px;
  padding: 0 25px;
  margin: 0;
}

.search-box .el-button:disabled {
  background-color: #ff6b4a !important;
  border-color: #ff6b4a !important;
  opacity: 0.8;
  cursor: not-allowed;
}

.search-box .el-button :deep(.el-icon) {
  font-size: 40px;
  width: 28px;
  height: 28px;
  color: white;
}

@media (max-width: 768px) {
  .search-section {
    padding: 20px 0;
  }

  .search-container h2 {
    font-size: 20px;
  }
}
</style>