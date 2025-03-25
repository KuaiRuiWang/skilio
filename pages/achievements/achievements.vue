<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <text class="page-title">我的成就</text>
      <text class="page-subtitle">记录你的技能成长历程</text>
    </view>
    
    <!-- 成就概览卡片 -->
    <view class="overview-card">
      <text class="card-title">成就概览</text>
      <view class="stats-summary">
        <view class="stats-item">
          <text class="stats-value">5/20</text>
          <text class="stats-label">已解锁成就</text>
        </view>
        <view class="stats-item">
          <text class="stats-value">3</text>
          <text class="stats-label">成就等级</text>
        </view>
        <view class="stats-item">
          <text class="stats-value">130</text>
          <text class="stats-label">累计奖励技能币</text>
        </view>
      </view>
    </view>
    
    
    
    <!-- 已完成成就 -->
    <view class="achievement-section">
      <text class="section-title">已完成成就</text>
      <view class="achievement-list">
        <view class="achievement-item" v-for="(item, index) in completedAchievements" :key="index">
          <view class="achievement-icon">
            <uni-icons :type="item.icon" size="30" color="#4a6bff"></uni-icons>
          </view>
          <text class="achievement-title">{{ item.title }}</text>
          <text class="achievement-desc">{{ item.description }}</text>
          <view class="achievement-progress">
            <view class="progress-bar" :style="{ width: '100%' }"></view>
          </view>
          <text class="achievement-status">已完成</text>
          <text class="achievement-date">获得于 {{ item.date }}</text>
          <text class="achievement-reward">奖励: {{ item.reward }} 技能币</text>
        </view>
      </view>
    </view>
    
    <!-- 进行中成就 -->
    <view class="achievement-section">
      <text class="section-title">进行中成就</text>
      <view class="achievement-list">
        <view class="achievement-item" v-for="(item, index) in inProgressAchievements" :key="index">
          <view class="achievement-icon">
            <uni-icons :type="item.icon" size="30" color="#4a6bff"></uni-icons>
          </view>
          <text class="achievement-title">{{ item.title }}</text>
          <text class="achievement-desc">{{ item.description }}</text>
          <view class="achievement-progress">
            <view class="progress-bar" :style="{ width: item.progressPercent + '%' }"></view>
          </view>
          <text class="achievement-status">进行中 ({{ item.current }}/{{ item.total }})</text>
          <text class="achievement-reward">奖励: {{ item.reward }} 技能币</text>
        </view>
      </view>
    </view>
    
    <!-- 未解锁成就 -->
    <view class="achievement-section">
      <text class="section-title">未解锁成就</text>
      <view class="achievement-list">
        <view class="achievement-item" v-for="(item, index) in lockedAchievements" :key="index">
          <view class="achievement-icon locked">
            <uni-icons type="lock" size="30" color="#ccc"></uni-icons>
          </view>
          <text class="achievement-title">{{ item.title }}</text>
          <text class="achievement-desc">{{ item.description }}</text>
          <view class="achievement-progress">
            <view class="progress-bar" :style="{ width: item.progressPercent + '%' }"></view>
          </view>
          <text class="achievement-status">{{ item.status }}</text>
          <text class="achievement-reward">奖励: {{ item.reward }} 技能币</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';

// 已完成成就数据
const completedAchievements = ref([
  {
    title: '初入江湖',
    description: '完成第一次技能交换',
    icon: 'star-filled',
    date: '2023-09-15',
    reward: 20
  },
  {
    title: '社交达人',
    description: '关注 10 位用户',
    icon: 'personadd-filled',
    date: '2023-09-20',
    reward: 30
  },
  {
    title: '知识启蒙',
    description: '发布第一个技能教学',
    icon: 'book',
    date: '2023-09-25',
    reward: 50
  },
  {
    title: '热心评价',
    description: '给 5 个技能交换评分',
    icon: 'chat',
    date: '2023-10-05',
    reward: 15
  },
  {
    title: '坚持不懈',
    description: '连续登录 7 天',
    icon: 'calendar',
    date: '2023-10-10',
    reward: 15
  }
]);

// 进行中成就数据
const inProgressAchievements = ref([
  {
    title: '备受好评',
    description: '获得 10 个五星评价',
    icon: 'medal',
    current: 7,
    total: 10,
    progressPercent: 70,
    reward: 50
  },
  {
    title: '技能传授者',
    description: '完成 5 次技能教学',
    icon: 'staff',
    current: 3,
    total: 5,
    progressPercent: 60,
    reward: 60
  },
  {
    title: '技能多面手',
    description: '在 3 个不同领域发布技能',
    icon: 'star',
    current: 1,
    total: 3,
    progressPercent: 33,
    reward: 40
  },
  {
    title: '学习先锋',
    description: '学习 10 种不同技能',
    icon: 'folder',
    current: 2,
    total: 10,
    progressPercent: 20,
    reward: 80
  }
]);

// 未解锁成就数据
const lockedAchievements = ref([
  {
    title: '超级导师',
    description: '累计教授超过 50 小时',
    icon: 'lock',
    current: 12,
    total: 50,
    progressPercent: 24,
    status: '进行中 (12/50)',
    reward: 100
  },
  {
    title: '终身学习者',
    description: '累计学习超过 100 小时',
    icon: 'lock',
    current: 8,
    total: 100,
    progressPercent: 8,
    status: '进行中 (8/100)',
    reward: 150
  },
  {
    title: '推广大使',
    description: '成功邀请 5 名好友注册平台',
    icon: 'lock',
    current: 0,
    total: 5,
    progressPercent: 0,
    status: '未开始 (0/5)',
    reward: 200
  }
]);

// 导航函数
const navigateTo = (url) => {
  uni.navigateTo({
    url
  });
};
</script>

<style lang="scss">
page {
  background-color: #f5f7fa;
  color: #333;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

/* Add a global image style for direct image tags */
image {
  width: 40rpx;
  height: 40rpx;
}

.container {
  padding: 30rpx;
  padding-bottom: 100rpx;
}

/* 页面标题 */
.page-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 30rpx 0 40rpx;
}

.page-title {
  font-size: 40rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.page-subtitle {
  color: #666;
  font-size: 28rpx;
}

/* 卡片样式 */
.overview-card {
  background-color: white;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 30rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.stats-summary {
  display: flex;
  justify-content: space-around;
  text-align: center;
}

.stats-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stats-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #4a6bff;
}

.stats-label {
  font-size: 24rpx;
  color: #666;
  margin-top: 10rpx;
}

/* 导航按钮 */
.navigation-buttons {
  display: flex;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.btn {
  flex: 1;
  padding: 20rpx 0;
  border-radius: 40rpx;
  font-size: 28rpx;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-outline {
  background-color: transparent;
  color: #4a6bff;
  border: 1px solid #4a6bff;
}

.btn uni-icons {
  margin-right: 10rpx;
}

/* 成就部分 */
.achievement-section {
  margin-bottom: 40rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.achievement-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.achievement-item {
  background-color: white;
  border-radius: 20rpx;
  padding: 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
  transition: transform 0.3s, box-shadow 0.3s;
}

.achievement-item:active {
  transform: translateY(-2rpx);
  box-shadow: 0 5rpx 15rpx rgba(0, 0, 0, 0.1);
}

.achievement-icon {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: #f0f3ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20rpx;
}

.achievement-icon.locked {
  background-color: #f5f5f5;
}

.achievement-title {
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 10rpx;
}

.achievement-desc {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 20rpx;
}

.achievement-progress {
  width: 100%;
  height: 12rpx;
  background-color: #eee;
  border-radius: 6rpx;
  overflow: hidden;
  margin-bottom: 15rpx;
}

.progress-bar {
  height: 100%;
  background-color: #4a6bff;
  border-radius: 6rpx;
}

.achievement-status {
  font-size: 26rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.achievement-date {
  font-size: 22rpx;
  color: #999;
  margin-bottom: 20rpx;
}

.achievement-reward {
  display: inline-block;
  padding: 10rpx 20rpx;
  background-color: #ffe9d6;
  color: #ff6b4a;
  border-radius: 30rpx;
  font-size: 24rpx;
  font-weight: 500;
}
</style>
