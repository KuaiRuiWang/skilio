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
      
      <view class="result-list">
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

const searchQuery = ref('');
const currentTab = ref('all');
const searchHistory = ref(['Vue.js', '吉他', '英语口语', 'Python']);
const hotSearches = ref(['前端开发', 'UI设计', '英语学习', '健身指导', '摄影技巧']);

const tabs = [
  { label: '全部', value: 'all' },
  { label: '技能', value: 'skills' },
  { label: '用户', value: 'users' }
];

const searchResults = ref([
  {
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    title: 'Vue.js前端开发入门到精通',
    description: '3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。',
    type: 'teach',
    typeText: '我能教',
    userImage: 'https://randomuser.me/api/portraits/men/42.jpg',
    userName: '张开发',
    price: 20
  },
  // 更多搜索结果...
]);

// 处理搜索
const handleSearch = () => {
  if (!searchQuery.value.trim()) return;
  // 添加到搜索历史
  if (!searchHistory.value.includes(searchQuery.value)) {
    searchHistory.value.unshift(searchQuery.value);
    if (searchHistory.value.length > 10) {
      searchHistory.value.pop();
    }
  }
  // TODO: 调用搜索API
};

// 获取URL参数中的查询内容
const getUrlQuery = () => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  const query = currentPage.options.query;
  if (query) {
    searchQuery.value = decodeURIComponent(query);
    handleSearch();
  }
};

// 页面加载时执行
onLoad(() => {
  getUrlQuery();
});

// 清空搜索历史
const clearHistory = () => {
  searchHistory.value = [];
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
  // TODO: 根据标签重新搜索
};

// 返回上一页
const goBack = () => {
  uni.navigateBack();
};

// 跳转到技能详情
const goToSkillDetail = (skill) => {
  uni.navigateTo({
    url: `/pages/item/item?id=${encodeURIComponent(skill.id || '1')}&image=${encodeURIComponent(skill.image)}&title=${encodeURIComponent(skill.title)}&description=${encodeURIComponent(skill.description)}&type=${skill.type}&userImage=${encodeURIComponent(skill.userImage)}&userName=${encodeURIComponent(skill.userName)}&price=${skill.price}`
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
</style>
