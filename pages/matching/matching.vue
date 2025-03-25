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
          :style="{ animationDelay: $index * 0.1 + 's' }"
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

      <!-- 想学习列表 -->
      <block v-if="activeTab === 'all' || activeTab === 'learn'">
        <view 
          class="match-item"
          v-for="item in learnList"
          :key="item.id"
          @tap="navigateToDetail(item)"
          :style="{ animationDelay: $index * 0.1 + 's' }"
        >
          <!-- 结构同上，根据你的数据调整 -->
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

<script>
export default {
  data() {
    return {
      activeTab: 'all',
      filterIndex: 0,
      source: '',
      teachList: [
        // 示例数据
        {
          id: 1,
          skill: "Vue.js前端开发",
          matchRate: 98,
          tags: ["前端开发", "Vue.js"],
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
          name: "陈小明",
          bio: "计算机专业学生，希望系统学习Vue.js框架"
        }
      ],
      learnList: [],
      showEmpty: false,
      pageTitle: '',
      pageDescription: ''
    };
  },
  onLoad(options) {
    // 处理从其他页面传递的参数
    if (options.tab) {
      this.activeTab = options.tab;
    }
    
    if (options.source) {
      this.source = options.source;
      // 设置页面标题和描述
      this.setPageHeaderBySource(options.source);
      // 根据来源显示不同的数据
      this.loadDataBySource(options.source);
    } else {
      // 设置默认页面标题和描述
      this.setDefaultPageHeader();
      // 加载默认数据
      this.loadDefaultData();
    }
  },
  methods: {
    // 根据来源设置页面标题和描述
    setPageHeaderBySource(source) {
      if (source === 'recommended') {
        this.pageTitle = '推荐技能匹配';
        this.pageDescription = '为你精选的推荐技能和优质导师';
      } else if (source === 'popular') {
        this.pageTitle = '热门想学技能';
        this.pageDescription = '当前最受欢迎的学习需求';
      } else {
        this.setDefaultPageHeader();
      }
    },
    // 设置默认页面标题和描述
    setDefaultPageHeader() {
      this.pageTitle = '为你找到的技能匹配';
      this.pageDescription = '根据你的技能需求和偏好推荐以下匹配';
    },
    // 根据来源加载相应的数据
    loadDataBySource(source) {
      // 这里可以根据source的值来决定加载什么数据
      if (source === 'recommended') {
        // 加载推荐数据
        this.loadRecommendedData();
      } else if (source === 'popular') {
        // 加载热门数据
        this.loadPopularData();
      } else {
        // 默认加载所有数据
        this.loadDefaultData();
      }
    },
    // 加载推荐数据
    loadRecommendedData() {
      // 模拟API请求，实际项目中应该是调用后端接口
      // 这里只是简单示例
      console.log('Loading recommended data...');
      // TODO: 实际项目中替换为真实的API调用
    },
    // 加载热门数据
    loadPopularData() {
      // 模拟API请求
      console.log('Loading popular data...');
      // TODO: 实际项目中替换为真实的API调用
    },
    // 加载默认数据
    loadDefaultData() {
      // 模拟API请求
      console.log('Loading default data...');
      // TODO: 实际项目中替换为真实的API调用
    },
    switchTab(tab) {
      this.activeTab = tab;
      this.checkEmptyState();
    },
    selectFilter(index) {
      this.filterIndex = index;
      this.checkEmptyState();
    },
    checkEmptyState() {
      // 根据实际数据判断是否显示空状态
      this.showEmpty = false;
    },
    navigateToDetail(item) {
      uni.navigateTo({
        url: `/pages/skill/detail?id=${item.id}&type=${item.type}`
      });
    },
    viewDetail(item) {
      // 查看详情逻辑
    },
    contactUser(item) {
      uni.navigateTo({
        url: `/pages/chat/contact?id=${item.id}`
      });
    },
    publishSkill() {
      uni.navigateTo({
        url: '/pages/skill/publish'
      });
    }
  }
};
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
        
        &.type-learn {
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