<template>
  <div class="search-section">
    <div class="search-container">
      <h2>发现你感兴趣的技能</h2>
      <div class="search-box">
        <el-input v-model="searchQuery" placeholder="搜索技能、兴趣或用户..." :prefix-icon="Search" clearable />
        <el-button type="primary" color="#ff6b4a" @click="handleSearch">搜索</el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { Search } from '@element-plus/icons-vue'

export default defineComponent({
  name: 'SearchSection',
  setup() {
    const searchQuery = ref('')

    const handleSearch = () => {
      console.log('搜索:', searchQuery.value)
      // 实际搜索逻辑
    }

    return {
      searchQuery,
      handleSearch,
      Search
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
  box-shadow: none;
  padding-left: 20px;
  border: none;
}

.search-box :deep(.el-input__inner) {
  height: 50px;
  font-size: 16px;
}

.search-box .el-button {
  border-radius: 0 30px 30px 0;
  font-weight: bold;
  height: 65px;
  padding: 0 25px;
  margin: 0;
}

.search-box :deep(.el-input) {
  flex: 1;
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