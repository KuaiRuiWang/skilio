<template>
  <view class="search-page">
    <!-- 搜索头部 -->
    <view class="search-header">
      <view class="search-input-box">
        <image class="search-icon" src="/static/icons/搜索_填充.png"></image>
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="搜索你感兴趣的技能或者用户"
          @confirm="handleSearch"
          focus
        />
        <text class="cancel-btn" @click="goBack">取消</text>
      </view>
    </view>

    <!-- 搜索历史 -->
    <view class="search-history" v-if="!searchQuery && searchHistory.length > 0">
      <view class="section-header">
        <text class="title">搜索历史</text>
        <text class="clear-btn" @click="clearHistory">清空</text>
      </view>
      <view class="history-tags">
        <text 
          v-for="(item, index) in searchHistory" 
          :key="index"
          class="history-tag"
          @click="searchHistoryItem(item)"
        >{{ item }}</text>
      </view>
    </view>

    <!-- 热门搜索 -->
    <view class="hot-searches" v-if="!searchQuery">
      <view class="section-header">
        <text class="title">热门搜索</text>
      </view>
      <view class="hot-tags">
        <text 
          v-for="(item, index) in hotSearches" 
          :key="index"
          class="hot-tag"
          @click="searchHotItem(item)"
        >{{ item }}</text>
      </view>
    </view>

    <!-- 搜索结果 -->
    <view class="search-results" v-if="searchQuery">
      <view class="result-tabs">
        <text 
          v-for="tab in tabs" 
          :key="tab.value"
          :class="['tab-item', currentTab === tab.value ? 'active' : '']"
          @click="switchTab(tab.value)"
        >{{ tab.label }}</text>
      </view>
      
      <!-- 加载状态 -->
      <view class="loading-state" v-if="loading">
        <image src="/static/icons/loading.gif" class="loading-icon"></image>
        <text>正在搜索...</text>
      </view>
      
      <!-- 空状态 -->
      <view class="empty-state" v-else-if="searchResults.length === 0">
        <image src="/static/icons/empty.png" class="empty-icon"></image>
        <text>未找到相关结果</text>
        <text class="empty-hint">换个关键词试试吧</text>
      </view>
      
      <!-- 结果列表 -->
      <view class="result-list" v-else>
        <view class="skill-card" v-for="(skill, index) in searchResults" :key="index" @click="goToSkillDetail(skill)">
          <view class="card-image">
            <image :src="skill.image" :alt="skill.title"></image>
          </view>
          <view class="card-content">
            <text :class="['card-type', skill.type === 'teach' ? 'type-teach' : 'type-learn']">{{ skill.typeText }}</text>
            <text class="card-title">{{ skill.title }}</text>
            <text class="card-description">{{ skill.description }}</text>
            <view class="card-footer">
              <view class="user-info">
                <image :src="skill.userImage" alt="用户头像"></image>
                <text>{{ skill.userName }}</text>
              </view>
              <text class="skill-price">{{ skill.price }}币/小时</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { searchCourses } from '@/api/course.js';

const searchQuery = ref('');
const currentTab = ref('all');
const searchHistory = ref([]);
const hotSearches = ref(['前端开发', 'UI设计', '英语学习', '健身指导', '摄影技巧']);

const tabs = [
  { label: '全部', value: 'all' },
  { label: '我能教', value: 'teach' },
  { label: '想学习', value: 'learn' }
];

const searchResults = ref([]);
const loading = ref(false);

// 处理搜索
const handleSearch = async () => {
  if (!searchQuery.value.trim()) return;
  console.log('Performing search for:', searchQuery.value);
  
  // 添加到搜索历史
  if (!searchHistory.value.includes(searchQuery.value)) {
    searchHistory.value.unshift(searchQuery.value);
    if (searchHistory.value.length > 10) {
      searchHistory.value.pop();
    }
    // 保存搜索历史到本地存储
    uni.setStorageSync('searchHistory', JSON.stringify(searchHistory.value));
  }
  
  // 设置加载状态
  loading.value = true;
  
  try {
    // 根据当前标签确定搜索类型
    let type = null;
    if (currentTab.value === 'teach') {
      type = 1; // 能教
    } else if (currentTab.value === 'learn') {
      type = 0; // 想学习
    }
    
    // 调用搜索API
    const res = await searchCourses(searchQuery.value, type);
    
    if (res && res.code === 1 && res.data) {
      // 处理返回数据
      searchResults.value = res.data.map(course => ({
        id: course.id,
        image: course.imageUrl || 'https://images.unsplash.com/photo-1587620962725-abab7fe55159',
        title: course.courseName,
        description: course.description,
        type: course.type === 1 ? 'teach' : 'learn',
        typeText: course.type === 1 ? '我能教' : '想学习',
        userImage: course.avatarUrl,
        userName: course.userName,
        price: course.skillcoinPrice,
        categoryId: course.categoryId,
        categoryName: course.categoryName
      }));
    } else {
      console.error('搜索失败', res);
      searchResults.value = [];
      uni.showToast({
        title: '搜索失败，请重试',
        icon: 'none'
      });
    }
  } catch (error) {
    console.error('搜索请求失败', error);
    searchResults.value = [];
    uni.showToast({
      title: '搜索失败，请重试',
      icon: 'none'
    });
  } finally {
    loading.value = false;
  }
};

// 获取URL参数中的查询内容
const getUrlQuery = () => {
  try {
    const pages = getCurrentPages();
    const currentPage = pages[pages.length - 1];
    console.log('Current page options:', currentPage.options);
    const query = currentPage.options.query;
    if (query) {
      console.log('Received search query:', query);
      searchQuery.value = decodeURIComponent(query);
      handleSearch();
    }
  } catch (error) {
    console.error('Error getting URL query:', error);
  }
};

// 初始化搜索历史
const initSearchHistory = () => {
  try {
    const storedHistory = uni.getStorageSync('searchHistory');
    if (storedHistory) {
      searchHistory.value = JSON.parse(storedHistory);
    }
  } catch (error) {
    console.error('Error loading search history:', error);
    searchHistory.value = [];
  }
};

// 页面加载时执行
onLoad((options) => {
  console.log('Search page loaded with options:', options);
  
  // 初始化搜索历史
  initSearchHistory();
  
  if (options && options.query) {
    searchQuery.value = decodeURIComponent(options.query);
    console.log('Setting search query from options:', searchQuery.value);
    handleSearch();
  } else {
    // Still try the getCurrentPages approach as fallback
    getUrlQuery();
  }
});

// 清空搜索历史
const clearHistory = () => {
  searchHistory.value = [];
  uni.removeStorageSync('searchHistory');
};

// 点击历史记录
const searchHistoryItem = (item) => {
  searchQuery.value = item;
  handleSearch();
};

// 点击热门搜索
const searchHotItem = (item) => {
  searchQuery.value = item;
  handleSearch();
};

// 切换标签
const switchTab = (tab) => {
  currentTab.value = tab;
  // 如果有搜索词，切换标签时重新搜索
  if (searchQuery.value.trim()) {
    handleSearch();
  }
};

// 返回上一页
const goBack = () => {
  uni.navigateBack();
};

// 跳转到技能详情
const goToSkillDetail = (skill) => {
  const params = {
    id: skill.id || '1', // Provide a default or handle missing ID
    image: skill.imageUrl, // Use imageUrl from CourseVO
    title: skill.courseName, // Use courseName from CourseVO
    description: skill.description,
    type: skill.type === 1 ? 'teach' : 'learn', // Convert type
    userImage: skill.avatarUrl, // Use avatarUrl from CourseVO
    userName: skill.userName,
    price: skill.skillcoinPrice, // Use skillcoinPrice from CourseVO
    categoryId: skill.categoryId, // Add categoryId
    categoryName: skill.categoryName // Add categoryName
  };
  
  // Build query string, ensuring proper encoding and handling undefined values
  const queryString = Object.entries(params)
    .filter(([_, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

  uni.navigateTo({
    url: `/pages/item/item?${queryString}`
  });
};
</script>

<style lang="scss">
.search-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.search-header {
  background-color: #ffffff;
  padding: 10px 15px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

.search-input-box {
  display: flex;
  align-items: center;
  background: #f5f7fa;
  border-radius: 8px;
  padding: 8px 15px;
  height: 40px;
}

.search-icon {
  width: 20px;
  height: 20px;
  margin-right: 10px;
}

.search-input-box input {
  flex: 1;
  height: 100%;
  font-size: 14px;
  color: #333;
}

.cancel-btn {
  color: #666;
  font-size: 14px;
  padding-left: 15px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: #fff;
  margin-top: 10px;
}

.title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.clear-btn {
  font-size: 14px;
  color: #999;
}

.history-tags, .hot-tags {
  display: flex;
  flex-wrap: wrap;
  padding: 10px 15px;
  gap: 10px;
  background: #fff;
}

.history-tag, .hot-tag {
  background: #f5f7fa;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
}

.result-tabs {
  display: flex;
  background: #fff;
  padding: 10px 15px;
  margin-top: 60px;
  border-bottom: 1px solid #eee;
}

.tab-item {
  padding: 8px 20px;
  font-size: 14px;
  color: #666;
  position: relative;
  
  &.active {
    color: #4a6bff;
    font-weight: 500;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 20px;
      height: 2px;
      background: #4a6bff;
    }
  }
}

.result-list {
  padding: 15px;
}

.skill-card {
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.card-image {
  height: 160px;
  overflow: hidden;
  
  image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.card-content {
  padding: 15px;
}

.card-type {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 15px;
  font-size: 12px;
  margin-bottom: 10px;
  
  &.type-teach {
    background-color: #e6f7ff;
    color: #1890ff;
  }
  
  &.type-learn {
    background-color: #f6ffed;
    color: #52c41a;
  }
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
}

.card-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #f0f0f0;
  padding-top: 10px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  
  image {
    width: 24px;
    height: 24px;
    border-radius: 50%;
  }
  
  text {
    font-size: 13px;
    color: #666;
  }
}

.skill-price {
  color: #ff6b4a;
  font-weight: 500;
  font-size: 14px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px;
  background: #fff;
  margin-top: 15px;
}

.loading-icon {
  width: 40px;
  height: 40px;
  margin-bottom: 10px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 60px 20px;
  background: #fff;
  margin-top: 15px;
}

.empty-icon {
  width: 80px;
  height: 80px;
  margin-bottom: 15px;
  opacity: 0.6;
}

.empty-hint {
  font-size: 13px;
  color: #999;
  margin-top: 5px;
}
</style>
