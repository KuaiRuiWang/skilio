<template>
  <view class="container">
    <!-- 个人信息卡片 -->
    <view class="profile-header">
      <view class="profile-avatar">
        <image :src="userInfo.avatar || 'https://randomuser.me/api/portraits/men/32.jpg'" mode="aspectFill"></image>
      </view>
      <view class="profile-info">
        <text class="profile-name">{{ userInfo.name || '张三' }}</text>
        <text class="profile-bio">{{ userInfo.bio || '北京大学计算机科学专业大三学生，热爱编程和设计，擅长前端开发和UI设计，希望在平台上交流学习更多技能。' }}</text>
        <view class="profile-stats">
          <view class="stat-item">
            <image class="icon-image" src="/static/icons/time_b.png"></image>
            <text class="stat-value">{{ userInfo.teachHours || 12 }}</text>
            <text class="stat-label">教授时长</text>
          </view>
          <view class="stat-item">
            <image class="icon-image" src="/static/icons/累计学习时长.png"></image>
            <text class="stat-value">{{ userInfo.learnHours || 8 }}</text>
            <text class="stat-label">学习时长</text>
          </view>
          <view class="stat-item">
            <image class="icon-image" src="/static/icons/技能分.png"></image>
            <text class="stat-value">{{ userInfo.skillsCount || 5 }}</text>
            <text class="stat-label">技能数</text>
          </view>
          <view class="stat-item">
            <image class="icon-image" src="/static/icons/评分.png"></image>
            <text class="stat-value">{{ userInfo.rating || 4.8 }}</text>
            <text class="stat-label">评分</text>
          </view>
        </view>
        <view class="profile-actions">
          <button class="btn btn-primary" @click="navigateTo('/pages/settings/settings?tab=profile-settings')">
            <image class="icon-image" style="margin-right: 20rpx;" src="/static/icons/编辑资料.png"></image>
            <text>编辑资料</text>
          </button>
          <button class="btn btn-outline" @click="shareProfile">
            <image class="icon-image" style="margin-right: 20rpx;" src="/static/icons/分享主页.png"></image>
            <text>分享主页</text>
          </button>
        </view>
      </view>
    </view>
    
    <!-- 技能币卡片 -->
    <view class="skill-coin-card">
      <view class="coin-header">
        <text class="coin-title">
          <text class="iconfont icon-coin"></text>
          我的技能币
        </text>
        <text class="coin-balance">{{ userInfo.coins || 120 }}</text>
      </view>
      <view class="coin-actions">
        <view class="coin-btn" @click="navigateTo('/pages/wallet/wallet')">
          <image class="icon-image" src="/static/icons/钱包.png"></image>
          <text>钱包总览</text>
        </view>
        <view class="coin-btn" @click="showRechargeModal">
          <image class="icon-image" src="/static/icons/充值.png"></image>
          <text>充值</text>
        </view>
        <view class="coin-btn" @click="showWithdrawModal">
          <image class="icon-image" src="/static/icons/提现.png"></image>
          <text>提现</text>
        </view>
      </view>
    </view>
    
    <!-- 成就卡片 -->
    <view class="achievements-card">
      <view class="card-header">
        <text class="card-title">我的成就</text>
        <text class="card-link" @click="navigateTo('/pages/achievements/achievements')">查看全部</text>
      </view>
      
      <!-- 成就概览 -->
      <view class="achievement-stats">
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
      
      <view class="achievements-list">
        <view class="achievement-item" v-for="(item, index) in achievements" :key="index">
          <view class="achievement-icon">
            <image v-if="item.icon.startsWith('http')" :src="item.icon" mode="aspectFit"></image>
            <text v-else class="iconfont" :class="item.icon"></text>
          </view>
          <text class="achievement-name">{{ item.name }}</text>
          <text class="achievement-progress">{{ item.progress }}</text>
        </view>
      </view>
      
      <!-- 查看排行榜按钮 -->
      <view class="leaderboard-btn-container">
        <button class="btn btn-outline leaderboard-btn" @click="navigateToLeaderboard">
          <image class="icon-image" src="/static/icons/排行榜 (2).png" style="margin-right: 20rpx;"></image>
          <text>查看技能排行榜</text>
        </button>
      </view>
    </view>
    
    <!-- 技能标签页 -->
    <view class="skills-tabs">
      <view 
        class="tab" 
        v-for="(tab, index) in tabs" 
        :key="index" 
        :class="{ active: currentTab === tab.id }"
        @click="switchTab(tab.id)"
      >
        {{ tab.name }}
      </view>
    </view>
    
    <!-- 技能内容 -->
    <view class="skills-content">
      <view class="skill-list" v-if="currentTab === 'teach'">
        <view class="skill-item" v-for="(skill, index) in teachSkills" :key="index" @click="navigateToSkillDetail(skill, 'teach')">
          <view class="skill-header">
            <text class="skill-type type-teach">我能教</text>
            <text class="skill-status">{{ skill.status }}</text>
          </view>
          <text class="skill-title">{{ skill.title }}</text>
          <text class="skill-description">{{ skill.description }}</text>
          <view class="skill-footer">
            <text class="skill-price">{{ skill.price }}币/小时</text>
            <text class="skill-matches">{{ skill.matches }}</text>
          </view>
        </view>
      </view>
      
      <view class="skill-list" v-if="currentTab === 'learn'">
        <view class="skill-item" v-for="(skill, index) in learnSkills" :key="index" @click="navigateToSkillDetail(skill, 'learn')">
          <view class="skill-header">
            <text class="skill-type type-learn">想学习</text>
            <text class="skill-status">{{ skill.status }}</text>
          </view>
          <text class="skill-title">{{ skill.title }}</text>
          <text class="skill-description">{{ skill.description }}</text>
          <view class="skill-footer">
            <text class="skill-price">{{ skill.price }}币/小时</text>
            <text class="skill-matches">{{ skill.matches }}</text>
          </view>
        </view>
      </view>
      
      <view class="skill-list" v-if="currentTab === 'history'">
        <view class="skill-item" v-for="(skill, index) in historySkills" :key="index" @click="navigateToSkillDetail(skill, skill.type)">
          <view class="skill-header">
            <text class="skill-type" :class="'type-' + skill.type">{{ skill.type === 'teach' ? '我能教' : '想学习' }}</text>
            <text class="skill-status">{{ skill.status }}</text>
          </view>
          <text class="skill-title">{{ skill.title }}</text>
          <text class="skill-description">{{ skill.description }}</text>
          <view class="skill-footer">
            <text class="skill-price">{{ skill.price }}币/小时</text>
            <text class="skill-matches">{{ skill.rating }}分评价</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { onLoad } from '@dcloudio/uni-app';

// 用户信息
const userInfo = reactive({
  name: '张三',
  bio: '北京大学计算机科学专业大三学生，热爱编程和设计，擅长前端开发和UI设计，希望在平台上交流学习更多技能。',
  avatar: 'http://8.134.185.186:9000/skilio/image/2025-03-17/e451e815-3b4c-466a-8a38-80fc94d1544b.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minio_twTcAx%2F20250317%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250317T023103Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=64d10831595b44eeb178c5313699e6a20f7bebf3ddcf9104f208a6a53d14afbc',
  teachHours: 12,
  learnHours: 8,
  skillsCount: 5,
  rating: 4.8,
  coins: 120
});

// 成就列表
const achievements = reactive([
  { 
    name: '初入江湖', 
    progress: '已完成', 
    icon: 'http://8.134.185.186:9000/skilio/achievement/beginner.png'
  },
  { 
    name: '社交达人', 
    progress: '已完成', 
    icon: 'http://8.134.185.186:9000/skilio/achievement/social.png'
  },
  { 
    name: '知识启蒙', 
    progress: '已完成', 
    icon: 'http://8.134.185.186:9000/skilio/achievement/knowledge.png'
  },
  { 
    name: '备受好评', 
    progress: '7/10', 
    icon: 'http://8.134.185.186:9000/skilio/achievement/rating.png'
  },
  { 
    name: '技能传授者', 
    progress: '3/5', 
    icon: 'http://8.134.185.186:9000/skilio/achievement/teacher.png'
  }
]);

// 标签页设置
const tabs = [
  { id: 'teach', name: '我能教' },
  { id: 'learn', name: '想学习' },
  { id: 'history', name: '历史记录' }
];
const currentTab = ref('teach');

// 我能教技能列表
const teachSkills = reactive([
  {
    title: 'Vue.js前端开发入门到精通',
    description: '3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。',
    price: 20,
    matches: '5人想学',
    status: '已发布'
  },
  {
    title: 'UI设计基础与实战',
    description: '熟悉Figma、Sketch等设计工具，可教授界面设计原则、交互设计和原型制作，有实际项目经验。',
    price: 25,
    matches: '3人想学',
    status: '已发布'
  },
  {
    title: 'Python数据分析入门',
    description: '可教授Python基础、Pandas数据处理、Matplotlib数据可视化等内容，适合数据分析初学者。',
    price: 15,
    matches: '-',
    status: '草稿'
  }
]);

// 想学习技能列表
const learnSkills = reactive([
  {
    title: '吉他弹唱入门',
    description: '想学习基础的吉他弹唱技巧，希望能够自弹自唱简单的民谣歌曲，完全零基础。',
    price: 15,
    matches: '2人能教',
    status: '已发布'
  },
  {
    title: '摄影构图与后期',
    description: '想学习摄影的基本构图技巧和Lightroom后期处理，提升照片质量，有一定基础。',
    price: 20,
    matches: '4人能教',
    status: '已发布'
  }
]);

// 历史记录技能列表
const historySkills = reactive([
  {
    title: 'HTML/CSS基础教学',
    description: '教授了网页开发的基础知识，包括HTML标签、CSS样式和简单的页面布局。',
    price: 15,
    rating: '4.9',
    status: '已完成',
    type: 'teach'
  },
  {
    title: 'Java基础编程',
    description: '学习了Java语言基础、面向对象编程概念和简单的算法实现。',
    price: 20,
    rating: '4.7',
    status: '已完成',
    type: 'learn'
  }
]);

// 方法
const switchTab = (tabId) => {
  currentTab.value = tabId;
};

const navigateTo = (url) => {
  uni.navigateTo({
    url: url
  });
};

const shareProfile = () => {
  uni.showToast({
    title: '分享功能开发中',
    icon: 'none'
  });
};

const showRechargeModal = () => {
  uni.showToast({
    title: '充值功能开发中',
    icon: 'none'
  });
};

const showWithdrawModal = () => {
  uni.showToast({
    title: '提现功能开发中',
    icon: 'none'
  });
};

const navigateToSkillDetail = (skill, type) => {
  uni.navigateTo({
    url: `/pages/item/item?id=${type}-${skill.title}&type=${type}&title=${encodeURIComponent(skill.title)}`
  });
};

const navigateToLeaderboard = () => {
  uni.switchTab({
    url: '/pages/leaderboard/leaderboard'
  });
};

// 生命周期钩子
onMounted(() => {
  // 这里可以加载用户数据
  // loadUserData();
});
</script>

<style lang="scss">
.container {
  padding: 20rpx;
  background-color: #f5f7fa;
}

/* 个人信息卡片 */
.profile-header {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.profile-avatar {
  width: 150rpx;
  height: 150rpx;
  border-radius: 50%;
  overflow: hidden;
  border: 6rpx solid #4a6bff;
  margin-bottom: 20rpx;
  
  image {
    width: 100%;
    height: 100%;
  }
}

.profile-info {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.profile-name {
  font-size: 40rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.profile-bio {
  color: #666;
  font-size: 28rpx;
  margin-bottom: 30rpx;
  text-align: center;
  line-height: 1.5;
}

.profile-stats {
  display: flex;
  justify-content: space-around;
  width: 100%;
  margin-bottom: 30rpx;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .iconfont {
    font-size: 40rpx;
    color: #4a6bff;
    margin-bottom: 10rpx;
  }
}

.stat-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #4a6bff;
}

.stat-label {
  font-size: 24rpx;
  color: #666;
}

.profile-actions {
  display: flex;
  gap: 20rpx;
  width: 100%;
}

.btn {
  flex: 1;
  padding: 20rpx 0;
  border-radius: 40rpx;
  font-size: 28rpx;
  font-weight: 500;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .iconfont {
    margin-right: 10rpx;
    font-size: 32rpx;
  }
}

.btn-primary {
  background-color: #4a6bff;
  color: white;
  border: none;
}

.btn-outline {
  background-color: transparent;
  color: #4a6bff;
  border: 2rpx solid #4a6bff;
}

/* 技能币卡片 */
.skill-coin-card {
  background: linear-gradient(135deg, #ff6b4a, #ff8f6c);
  border-radius: 20rpx;
  padding: 30rpx;
  color: white;
  box-shadow: 0 3rpx 15rpx rgba(255, 107, 74, 0.3);
  margin-bottom: 20rpx;
}

.coin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.coin-title {
  font-size: 32rpx;
  font-weight: 500;
  display: flex;
  align-items: center;
  
  .iconfont {
    margin-right: 10rpx;
    font-size: 36rpx;
  }
}

.coin-balance {
  font-size: 48rpx;
  font-weight: bold;
}

.coin-actions {
  display: flex;
  gap: 20rpx;
}

.coin-btn {
  flex: 1;
  padding: 20rpx 0;
  border-radius: 10rpx;
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
}

.coin-btn .iconfont {
  font-size: 36rpx;
  margin-bottom: 8rpx;
}

/* 成就卡片 */
.achievements-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: 600;
}

.card-link {
  color: #4a6bff;
  font-size: 26rpx;
}

.achievement-stats {
  display: flex;
  justify-content: space-around;
  text-align: center;
  margin-bottom: 30rpx;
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
}

.achievements-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20rpx;
}

.achievement-item {
  width: 130rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.achievement-icon {
  width: 90rpx;
  height: 90rpx;
  background-color: #f0f3ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4a6bff;
  margin-bottom: 10rpx;
  overflow: hidden;
  
  .iconfont {
    font-size: 45rpx;
  }
  
  image {
    width: 60%;
    height: 60%;
    object-fit: contain;
  }
}

.achievement-name {
  font-size: 24rpx;
  color: #333;
  margin-bottom: 5rpx;
  text-align: center;
}

.achievement-progress {
  font-size: 20rpx;
  color: #666;
}

.leaderboard-btn-container {
  margin-top: 30rpx;
}

.leaderboard-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.leaderboard-btn .iconfont {
  margin-right: 10rpx;
}

/* 技能标签页 */
.skills-tabs {
  display: flex;
  background-color: white;
  border-radius: 20rpx 20rpx 0 0;
  overflow: hidden;
  margin-bottom: 0;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
}

.tab {
  flex: 1;
  padding: 20rpx 0;
  text-align: center;
  font-weight: 500;
  border-bottom: 4rpx solid transparent;
  font-size: 28rpx;
}

.tab.active {
  color: #4a6bff;
  border-bottom-color: #4a6bff;
  background-color: #f8faff;
}

/* 技能列表 */
.skills-content {
  background-color: white;
  border-radius: 0 0 20rpx 20rpx;
  padding: 20rpx;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 20rpx;
}

.skill-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.skill-item {
  border: 2rpx solid #eee;
  border-radius: 16rpx;
  padding: 20rpx;
  transition: all 0.3s;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15rpx;
}

.skill-type {
  display: inline-block;
  padding: 4rpx 16rpx;
  border-radius: 30rpx;
  font-size: 22rpx;
}

.type-teach {
  background-color: #e6f7ff;
  color: #1890ff;
}

.type-learn {
  background-color: #f6ffed;
  color: #52c41a;
}

.skill-status {
  font-size: 22rpx;
  color: #999;
}

.skill-title {
  font-size: 30rpx;
  font-weight: 600;
  margin-bottom: 10rpx;
}

.skill-description {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 15rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.skill-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 24rpx;
}

.skill-price {
  color: #ff6b4a;
  font-weight: bold;
}

.skill-matches {
  color: #4a6bff;
}

/* 图标字体 */
@font-face {
  font-family: 'iconfont';
  src: url('//at.alicdn.com/t/c/font_4456446_l2atrpqq0w.woff2?t=1710820747039') format('woff2'),
       url('//at.alicdn.com/t/c/font_4456446_l2atrpqq0w.woff?t=1710820747039') format('woff'),
       url('//at.alicdn.com/t/c/font_4456446_l2atrpqq0w.ttf?t=1710820747039') format('truetype');
}

.iconfont {
  font-family: "iconfont" !important;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.icon-wallet:before {
  content: "\e6e0";
}

.icon-plus-circle:before {
  content: "\e781";
}

.icon-exchange:before {
  content: "\e6af";
}

.icon-star:before {
  content: "\e68d";
}

.icon-users:before {
  content: "\e814";
}

.icon-book:before {
  content: "\e67c";
}

.icon-medal:before {
  content: "\e7f0";
}

.icon-teacher:before {
  content: "\e64e";
}

.icon-trophy:before {
  content: "\e648";
}

.icon-camera:before {
  content: "\e8c7";
}

.icon-share:before {
  content: "\e739";
}

.icon-edit:before {
  content: "\e66e";
}

.icon-forward:before {
  content: "\e8c5";
}

.icon-compass:before {
  content: "\e67d";
}

.icon-message:before {
  content: "\e78a";
}

.icon-user:before {
  content: "\e7ae";
}

.icon-crown:before {
  content: "\e842";
}

.icon-fire:before {
  content: "\e842";
}

.icon-time:before {
  content: "\e65f";
}

.icon-skill:before {
  content: "\e7e6";
}

.icon-rating:before {
  content: "\e7f1";
}

.icon-coin:before {
  content: "\e77f";
}

.icon-check:before {
  content: "\e82c";
}

.icon-close:before {
  content: "\e646";
}

.icon-image{
  width: 40rpx;
  height: 40rpx;
}
</style>
