<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <text class="page-title">{{ pageTitle }}</text>
      <text class="page-description">{{ pageDescription }}</text>
    </view>

    <!-- 匹配类型标签 -->
    <scroll-view class="match-tabs" scroll-x show-scrollbar="false" enhanced>
      <text 
        class="match-tab" 
        :class="{active: activeTab === 'all'}"
        @tap="switchTab('all')"
      >全部</text>
      <text 
        class="match-tab"
        :class="{active: activeTab === 'teach'}"
        @tap="switchTab('teach')"
      >我能教</text>
      <text 
        class="match-tab"
        :class="{active: activeTab === 'learn'}"
        @tap="switchTab('learn')"
      >想学习</text>
    </scroll-view>

    <!-- 筛选区域 -->
    <scroll-view class="filter-section" scroll-x show-scrollbar="false" enhanced>
      <view class="filter-options">
        <text 
          class="filter-option"
          :class="{active: filterIndex === 0}"
          @tap="selectFilter(0)"
        >全部</text>
        <text 
          class="filter-option"
          :class="{active: filterIndex === 1}"
          @tap="selectFilter(1)"
        >
          <text class="filter-icon">⚡</text>
          匹配度优先
        </text>
        <text 
          class="filter-option"
          :class="{active: filterIndex === 2}"
          @tap="selectFilter(2)"
        >
          <text class="filter-icon">⭐</text>
          评分优先
        </text>
        <text 
          class="filter-option"
          :class="{active: filterIndex === 3}"
          @tap="selectFilter(3)"
        >
          <text class="filter-icon">💰</text>
          价格低到高
        </text>
      </view>
    </scroll-view>

    <!-- 匹配结果列表 -->
    <scroll-view class="match-list" scroll-y enhanced show-scrollbar="false">
      <!-- 我能教列表 -->
      <block v-if="activeTab === 'all' || activeTab === 'teach'">
        <view 
          class="match-item"
          v-for="item in teachList"
          :key="item.id"
          @tap="navigateToDetail(item)"
        >
          <view class="match-banner high"></view>
          <view class="match-header">
            <view class="match-score score-high">
              <text class="icon">⚡</text>
              {{item.matchRate}}% 匹配
            </view>
            <text class="match-skill">{{item.skill}}</text>
            <view class="match-skill-tags">
              <text 
                class="match-tag"
                v-for="(tag, index) in item.tags"
                :key="index"
              >{{tag}}</text>
            </view>
          </view>
          
          <view class="match-user">
            <image class="user-avatar" :src="item.avatar" mode="aspectFill"></image>
            <view class="user-info">
              <text class="user-name">{{item.name}}</text>
              <text class="user-bio">{{item.bio}}</text>
            </view>
          </view>
          
          <view class="match-footer">
            <text class="match-type type-teach">我能教</text>
            <view class="match-actions">
              <text class="btn btn-outline" @tap.stop="viewDetail(item)">查看详情</text>
              <text class="btn btn-primary" @tap.stop="contactUser(item)">立即联系</text>
            </view>
          </view>
        </view>
      </block>

      <!-- 想学习列表 -->
      <block v-if="activeTab === 'all' || activeTab === 'learn'">
        <view 
          class="match-item"
          v-for="item in learnList"
          :key="item.id"
          @tap="navigateToDetail(item)"
        >
          <view class="match-banner high"></view>
          <view class="match-header">
            <view class="match-score score-high">
              <text class="icon">⚡</text>
              {{item.matchRate}}% 匹配
            </view>
            <text class="match-skill">{{item.skill}}</text>
            <view class="match-skill-tags">
              <text 
                class="match-tag"
                v-for="(tag, index) in item.tags"
                :key="index"
              >{{tag}}</text>
            </view>
          </view>
          
          <view class="match-user">
            <image class="user-avatar" :src="item.avatar" mode="aspectFill"></image>
            <view class="user-info">
              <text class="user-name">{{item.name}}</text>
              <text class="user-bio">{{item.bio}}</text>
            </view>
          </view>
          
          <view class="match-footer">
            <text class="match-type type-learn">想学习</text>
            <view class="match-actions">
              <text class="btn btn-outline" @tap.stop="viewDetail(item)">查看详情</text>
              <text class="btn btn-primary" @tap.stop="contactUser(item)">立即联系</text>
            </view>
          </view>
        </view>
      </block>

      <!-- 空状态 -->
      <view class="empty-state" v-if="showEmpty">
        <view class="empty-icon">🔍</view>
        <text class="empty-title">暂无匹配结果</text>
        <text class="empty-description">调整筛选条件或发布新需求</text>
        <text class="btn btn-primary" @tap="publishSkill">发布新技能</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getRecommendedCourses } from '@/api/course.js';

// 响应式状态
const activeTab = ref('all');
const filterIndex = ref(0);
const source = ref('');
const teachList = ref([]);
const learnList = ref([]);
const showEmpty = ref(false);
const pageTitle = ref('');
const pageDescription = ref('');
const searchKeyword = ref('');
const categoryId = ref(null);

// 生成随机匹配率
const generateMatchRate = () => {
  return Math.floor(Math.random() * 30) + 70; // 70-99之间的随机数
};

// 将课程标签字符串分割为数组
const splitTags = (categoryName) => {
  if (!categoryName) return ['技能'];
  // 假设从后端获取的分类名可能包含多个标签，用逗号分隔
  return [categoryName];
};

// 处理课程数据，转换为UI需要的格式
const processCoursesData = (courses, type) => {
  if (!courses || !courses.length) return [];
  
  return courses.map(course => {
    // 生成随机匹配率，实际项目中应该由算法计算
    const matchRate = generateMatchRate();
    const tags = splitTags(course.categoryName);
    
    // 返回UI需要的数据格式
    return {
      id: course.id,
      skill: course.courseName,
      matchRate,
      tags,
      avatar: course.userAvatar || 'https://randomuser.me/api/portraits/men/32.jpg',
      name: course.userName || '未知用户',
      bio: course.description || '暂无介绍',
      type: type === 1 ? 'teach' : 'learn',
      imageUrl: course.imageUrl,
      price: course.skillcoinPrice || 10,
      categoryId: course.categoryId,
      categoryName: course.categoryName
    };
  });
};

// 加载推荐数据
const loadRecommendedData = async () => {
  try {
    // 根据当前活跃标签决定加载什么类型的数据
    if (activeTab.value === 'all' || activeTab.value === 'teach') {
      const teachRes = await getRecommendedCourses(1, categoryId.value, searchKeyword.value);
      if (teachRes && teachRes.code === 1 && teachRes.data) {
        teachList.value = processCoursesData(teachRes.data, 1);
      } else {
        console.error('获取"我能教"课程列表失败', teachRes);
        teachList.value = [];
      }
    }
    
    if (activeTab.value === 'all' || activeTab.value === 'learn') {
      const learnRes = await getRecommendedCourses(0, categoryId.value, searchKeyword.value);
      if (learnRes && learnRes.code === 1 && learnRes.data) {
        learnList.value = processCoursesData(learnRes.data, 0);
      } else {
        console.error('获取"想学习"课程列表失败', learnRes);
        learnList.value = [];
      }
    }
    
    // 检查是否有数据
    checkEmptyState();
  } catch (error) {
    console.error('加载推荐数据失败', error);
    showEmpty.value = true;
  }
};

// 加载热门数据 - 实际上也是调用推荐接口，但可能有不同的排序或过滤
const loadPopularData = async () => {
  try {
    // 这里我们先只加载"想学习"的数据
    const learnRes = await getRecommendedCourses(0, categoryId.value, searchKeyword.value);
    if (learnRes && learnRes.code === 1 && learnRes.data) {
      learnList.value = processCoursesData(learnRes.data, 0);
      // 如果是全部标签，也要清空教授列表
      if (activeTab.value === 'all') {
        teachList.value = [];
      }
    } else {
      console.error('获取热门想学课程列表失败', learnRes);
      learnList.value = [];
    }
    
    // 检查是否有数据
    checkEmptyState();
  } catch (error) {
    console.error('加载热门数据失败', error);
    showEmpty.value = true;
  }
};

// 加载默认数据
const loadDefaultData = async () => {
  // 默认情况下，我们加载所有类型的数据
  await loadRecommendedData();
};

// 根据来源设置页面标题和描述
const setPageHeaderBySource = (sourceValue) => {
  if (sourceValue === 'recommended') {
    pageTitle.value = '推荐技能匹配';
    pageDescription.value = '为你精选的推荐技能和优质导师';
  } else if (sourceValue === 'popular') {
    pageTitle.value = '热门想学技能';
    pageDescription.value = '当前最受欢迎的学习需求';
  } else {
    setDefaultPageHeader();
  }
};

// 设置默认页面标题和描述
const setDefaultPageHeader = () => {
  pageTitle.value = '为你找到的技能匹配';
  pageDescription.value = '根据你的技能需求和偏好推荐以下匹配';
};

// 根据来源加载相应的数据
const loadDataBySource = (sourceValue) => {
  if (sourceValue === 'recommended') {
    loadRecommendedData();
  } else if (sourceValue === 'popular') {
    loadPopularData();
  } else {
    loadDefaultData();
  }
};

// 切换标签
const switchTab = (tab) => {
  activeTab.value = tab;
  // 重新加载数据
  loadDataBySource(source.value);
};

// 选择筛选条件
const selectFilter = async (index) => {
  filterIndex.value = index;
  // 根据筛选条件重新加载数据，实际项目中可能需要调整API参数
  await loadDataBySource(source.value);
};

// 检查是否显示空状态
const checkEmptyState = () => {
  if (activeTab.value === 'all') {
    showEmpty.value = teachList.value.length === 0 && learnList.value.length === 0;
  } else if (activeTab.value === 'teach') {
    showEmpty.value = teachList.value.length === 0;
  } else {
    showEmpty.value = learnList.value.length === 0;
  }
};

// 导航到详情页
const navigateToDetail = (item) => {
  uni.navigateTo({
    url: `/pages/item/item?id=${item.id}&title=${encodeURIComponent(item.skill)}&type=${item.type}&imageUrl=${encodeURIComponent(item.imageUrl || '')}&userImage=${encodeURIComponent(item.avatar)}&userName=${encodeURIComponent(item.name)}&price=${item.price}&description=${encodeURIComponent(item.bio)}${item.categoryId ? `&categoryId=${item.categoryId}` : ''}${item.categoryName ? `&categoryName=${encodeURIComponent(item.categoryName)}` : ''}`
  });
};

// 查看详情
const viewDetail = (item) => {
  navigateToDetail(item);
};

// 联系用户
const contactUser = (item) => {
  uni.navigateTo({
    url: `/pages/chat/contact?id=${item.id}&name=${encodeURIComponent(item.name)}&avatar=${encodeURIComponent(item.avatar)}`
  });
};

// 发布新技能
const publishSkill = () => {
  uni.navigateTo({
    url: '/pages/release/release'
  });
};

// 监听标签和筛选条件变化，自动重新检查空状态
watch([activeTab, teachList, learnList], () => {
  checkEmptyState();
});

// 页面加载处理
onLoad((options) => {
  console.log('Matching page options:', options);
  
  // 处理从其他页面传递的参数
  if (options.tab) {
    activeTab.value = options.tab;
  }
  
  // 处理分类ID参数
  if (options.categoryId) {
    categoryId.value = parseInt(options.categoryId);
  }
  
  // 处理搜索关键词参数
  if (options.keyword) {
    searchKeyword.value = options.keyword;
  }
  
  if (options.source) {
    source.value = options.source;
    // 设置页面标题和描述
    setPageHeaderBySource(options.source);
    // 根据来源显示不同的数据
    loadDataBySource(options.source);
  } else {
    // 设置默认页面标题和描述
    setDefaultPageHeader();
    // 加载默认数据
    loadDefaultData();
  }
});
</script>

<style lang="scss">
.container {
  padding: 30rpx;
  background-color: #f8f9fc;
  min-height: 100vh;
}

.page-header {
  padding: 30rpx 0;
  display: flex;
  flex-direction: column;
  .page-title {
    font-size: 42rpx;
    font-weight: 700;
    color: #222;
    margin-bottom: 16rpx;
    letter-spacing: 1px;
  }
  .page-description {
    font-size: 28rpx;
    color: #666;
    line-height: 1.5;
  }
}

.match-tabs {
  white-space: nowrap;
  margin: 30rpx 0;
  .match-tab {
    display: inline-block;
    padding: 20rpx 40rpx;
    margin-right: 20rpx;
    border-radius: 40rpx;
    background: #fff;
    color: #666;
    font-size: 28rpx;
    box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.05);
    transition: all 0.3s;
    
    &.active {
      background: linear-gradient(135deg, #5278ff, #4a6bff);
      color: white;
      box-shadow: 0 8rpx 20rpx rgba(74, 107, 255, 0.25);
      transform: translateY(-2rpx);
    }
  }
}

.filter-section {
  margin-bottom: 30rpx;
  .filter-options {
    white-space: nowrap;
    .filter-option {
      display: inline-flex;
      align-items: center;
      padding: 16rpx 32rpx;
      margin-right: 16rpx;
      border-radius: 40rpx;
      background: #eef1ff;
      color: #4a6bff;
      font-size: 26rpx;
      transition: all 0.3s;
      
      .filter-icon {
        margin-right: 8rpx;
        font-size: 24rpx;
      }
      
      &.active {
        background: linear-gradient(135deg, #5278ff, #4a6bff);
        color: white;
        box-shadow: 0 8rpx 16rpx rgba(74, 107, 255, 0.2);
        transform: translateY(-2rpx);
      }
    }
  }
}

.match-list {
  height: calc(100vh - 420rpx);
  padding-bottom: 30rpx;
  
  .match-item {
    background: white;
    border-radius: 24rpx;
    margin-bottom: 30rpx;
    padding: 24rpx;
    box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.06);
    transform: translateY(0);
    transition: transform 0.3s, box-shadow 0.3s;
    animation: fadeInUp 0.5s ease forwards;
    opacity: 0;
    
    &:active {
      transform: translateY(-2rpx);
      box-shadow: 0 8rpx 30rpx rgba(0,0,0,0.1);
    }
    
    .match-banner {
      height: 16rpx;
      border-radius: 8rpx;
      margin-bottom: 24rpx;
      
      &.high {
        background: linear-gradient(to right, #ff6b4a, #ffa04a);
        box-shadow: 0 2rpx 10rpx rgba(255, 107, 74, 0.25);
      }
    }
    
    .match-header {
      position: relative;
      margin-bottom: 10rpx;
      
      .match-score {
        position: absolute;
        right: 0;
        top: 0;
        background: rgba(255,255,255,0.95);
        padding: 10rpx 24rpx;
        border-radius: 40rpx;
        font-size: 24rpx;
        font-weight: 600;
        box-shadow: 0 4rpx 16rpx rgba(0,0,0,0.08);
        display: flex;
        align-items: center;
        
        .icon {
          margin-right: 8rpx;
          font-size: 24rpx;
        }
        
        &.score-high {
          color: #ff6b4a;
        }
      }
      
      .match-skill {
        font-size: 34rpx;
        font-weight: bold;
        margin-bottom: 24rpx;
        display: block;
        color: #222;
        padding-right: 140rpx;
        line-height: 1.4;
      }
      
      .match-skill-tags {
        .match-tag {
          display: inline-block;
          padding: 8rpx 20rpx;
          background: #f5f7fa;
          border-radius: 40rpx;
          font-size: 24rpx;
          color: #666;
          margin-right: 12rpx;
          margin-bottom: 10rpx;
        }
      }
    }
    
    .match-user {
      display: flex;
      align-items: center;
      margin-top: 30rpx;
      padding-top: 24rpx;
      border-top: 1rpx solid #f0f0f0;
      
      .user-avatar {
        width: 90rpx;
        height: 90rpx;
        border-radius: 50%;
        margin-right: 24rpx;
        box-shadow: 0 4rpx 10rpx rgba(0,0,0,0.1);
        border: 4rpx solid white;
      }
      
      .user-info {
        flex: 1;
        .user-name {
          font-size: 30rpx;
          font-weight: 600;
          color: #222;
          margin-bottom: 6rpx;
        }
        .user-bio {
          font-size: 26rpx;
          color: #666;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          line-height: 1.5;
        }
      }
    }
    
    .match-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 24rpx;
      padding-top: 24rpx;
      border-top: 1rpx solid #f0f0f0;
      
      .match-type {
        padding: 8rpx 24rpx;
        border-radius: 40rpx;
        font-size: 24rpx;
        font-weight: 600;
        
        &.type-teach {
          background: #f0f9eb;
          color: #52c41a;
        }
      }
      
      .match-actions {
        display: flex;
        gap: 20rpx;
        
        .btn {
          padding: 16rpx 32rpx;
          border-radius: 40rpx;
          font-size: 26rpx;
          transition: all 0.3s;
          
          &-primary {
            background: linear-gradient(135deg, #5278ff, #4a6bff);
            color: white;
            box-shadow: 0 6rpx 16rpx rgba(74, 107, 255, 0.25);
            
            &:active {
              transform: translateY(-2rpx);
              box-shadow: 0 8rpx 20rpx rgba(74, 107, 255, 0.3);
            }
          }
          
          &-outline {
            border: 1rpx solid #4a6bff;
            color: #4a6bff;
            background: rgba(74, 107, 255, 0.05);
            
            &:active {
              background: rgba(74, 107, 255, 0.1);
            }
          }
        }
      }
    }
  }
}

.empty-state {
  text-align: center;
  padding: 120rpx 0;
  
  .empty-icon {
    font-size: 100rpx;
    margin-bottom: 40rpx;
    display: inline-block;
    animation: pulse 2s infinite;
  }
  
  .empty-title {
    display: block;
    font-size: 36rpx;
    font-weight: bold;
    margin-bottom: 20rpx;
    color: #333;
  }
  
  .empty-description {
    display: block;
    font-size: 28rpx;
    color: #666;
    margin-bottom: 50rpx;
  }
  
  .btn-primary {
    display: inline-block;
    padding: 20rpx 60rpx;
    border-radius: 50rpx;
    background: linear-gradient(135deg, #5278ff, #4a6bff);
    color: white;
    font-size: 30rpx;
    font-weight: 600;
    box-shadow: 0 8rpx 20rpx rgba(74, 107, 255, 0.3);
    transition: all 0.3s;
    
    &:active {
      transform: translateY(-2rpx);
      box-shadow: 0 10rpx 24rpx rgba(74, 107, 255, 0.4);
    }
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(0.95);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.05);
    opacity: 1;
  }
  100% {
    transform: scale(0.95);
    opacity: 0.8;
  }
}
</style>