<template>
  <view class="container">
    <!-- 主要内容区 -->
    <view class="main-content">
      <!-- 页面标题 -->
      <view class="page-title">
        <text class="title">技能排行榜</text>
        <text class="subtitle">展示平台上最优秀的教师和学习者</text>
      </view>
      
      <!-- 排行榜切换 -->
      <view class="leaderboard-tabs">
        <scroll-view scroll-x="true" class="tabs-scroll-view" show-scrollbar="false">
          <view 
            class="leaderboard-tab" 
            :class="{ active: activeTab === 'teaching' }"
            @tap="switchTab('teaching')"
          >教学排行</view>
          <view 
            class="leaderboard-tab" 
            :class="{ active: activeTab === 'learning' }"
            @tap="switchTab('learning')"
          >学习排行</view>
          <view 
            class="leaderboard-tab" 
            :class="{ active: activeTab === 'skills' }"
            @tap="switchTab('skills')"
          >技能数排行</view>
          <view 
            class="leaderboard-tab" 
            :class="{ active: activeTab === 'coins' }"
            @tap="switchTab('coins')"
          >技能币排行</view>
        </scroll-view>
      </view>
      
      <!-- 排行榜内容 -->
      <view class="leaderboard-content">
        <!-- 教学排行榜 -->
        <view v-if="activeTab === 'teaching'" class="leaderboard-list">
          <view v-for="(item, index) in teachingLeaderboard" :key="index" 
                class="leaderboard-item" :class="{ 'my-rank': item.isMe }">
            <view class="rank" :class="getRankClass(index + 1)">{{index + 1}}</view>
            <view class="user-info">
              <view class="user-avatar">
                <image :src="item.avatar" alt="用户头像"></image>
              </view>
              <view class="user-detail">
                <text class="user-name">{{item.name}}</text>
                <text class="user-level">教学等级：{{item.level}}</text>
              </view>
            </view>
            <view class="score">{{item.score}} 课时</view>
          </view>
        </view>
        
        <!-- 学习排行榜 -->
        <view v-if="activeTab === 'learning'" class="leaderboard-list">
          <view v-for="(item, index) in learningLeaderboard" :key="index" 
                class="leaderboard-item" :class="{ 'my-rank': item.isMe }">
            <view class="rank" :class="getRankClass(index + 1)">{{index + 1}}</view>
            <view class="user-info">
              <view class="user-avatar">
                <image :src="item.avatar" alt="用户头像"></image>
              </view>
              <view class="user-detail">
                <text class="user-name">{{item.name}}</text>
                <text class="user-level">学习等级：{{item.level}}</text>
              </view>
            </view>
            <view class="score">{{item.score}} 课时</view>
          </view>
        </view>
        
        <!-- 评分排行榜 -->
        <view v-if="activeTab === 'rating'" class="leaderboard-list">
          <view v-for="(item, index) in ratingLeaderboard" :key="index" 
                class="leaderboard-item" :class="{ 'my-rank': item.isMe }">
            <view class="rank" :class="getRankClass(index + 1)">{{index + 1}}</view>
            <view class="user-info">
              <view class="user-avatar">
                <image :src="item.avatar" alt="用户头像"></image>
              </view>
              <view class="user-detail">
                <text class="user-name">{{item.name}}</text>
                <text class="user-level">平均评分：{{item.level}}</text>
              </view>
            </view>
            <view class="score">{{item.score}} 分</view>
          </view>
        </view>
        
        <!-- 技能数排行榜 -->
        <view v-if="activeTab === 'skills'" class="leaderboard-list">
          <view v-for="(item, index) in skillsLeaderboard" :key="index" 
                class="leaderboard-item" :class="{ 'my-rank': item.isMe }">
            <view class="rank" :class="getRankClass(index + 1)">{{index + 1}}</view>
            <view class="user-info">
              <view class="user-avatar">
                <image :src="item.avatar" alt="用户头像"></image>
              </view>
              <view class="user-detail">
                <text class="user-name">{{item.name}}</text>
                <text class="user-level">{{item.level}}</text>
              </view>
            </view>
            <view class="score">{{item.score}} 技能</view>
          </view>
        </view>
        
        <!-- 技能币排行榜 -->
        <view v-if="activeTab === 'coins'" class="leaderboard-list">
          <view v-for="(item, index) in coinsLeaderboard" :key="index" 
                class="leaderboard-item" :class="{ 'my-rank': item.isMe }">
            <view class="rank" :class="getRankClass(index + 1)">{{index + 1}}</view>
            <view class="user-info">
              <view class="user-avatar">
                <image :src="item.avatar" alt="用户头像"></image>
              </view>
              <view class="user-detail">
                <text class="user-name">{{item.name}}</text>
                <text class="user-level">{{item.level}}</text>
              </view>
            </view>
            <view class="score">{{item.score}} 币</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { 
  getTeachLeaderboard, 
  getLearnLeaderboard, 
  getSkillLeaderboard, 
  getGlobalLeaderboard,
  getCurrentUserRanking,
  getCurrentValues
} from '@/api/leaderboard.js';

// 当前激活的排行榜标签
const activeTab = ref('teaching');
const balance = ref(0);
const loading = ref(false);

// 排行榜数据
const teachingLeaderboard = ref([]);
const learningLeaderboard = ref([]);
const skillsLeaderboard = ref([]);
const coinsLeaderboard = ref([]);
const currentUserId = ref(null);

// 切换标签方法
const switchTab = (tab) => {
  activeTab.value = tab;
  // 如果数据为空，加载数据
  if (tab === 'teaching' && teachingLeaderboard.value.length === 0) {
    loadTeachingLeaderboard();
  } else if (tab === 'learning' && learningLeaderboard.value.length === 0) {
    loadLearningLeaderboard();
  } else if (tab === 'skills' && skillsLeaderboard.value.length === 0) {
    loadSkillsLeaderboard();
  } else if (tab === 'coins' && coinsLeaderboard.value.length === 0) {
    loadCoinsLeaderboard();
  }
};

// 获取排名样式类
const getRankClass = (rank) => {
  if (rank === 1) return 'rank-1';
  if (rank === 2) return 'rank-2';
  if (rank === 3) return 'rank-3';
  return 'rank-other';
};

// 加载教学排行榜数据
const loadTeachingLeaderboard = async () => {
  loading.value = true;
  try {
    const res = await getTeachLeaderboard(20);
    if (res && res.code === 1 && res.data) {
      console.log(res.data)
      // 转换为界面所需格式
      teachingLeaderboard.value = res.data.map(item => ({
        avatar: item.avatar || 'https://randomuser.me/api/portraits/men/32.jpg',
        name: item.name,
        level: `教授课程: ${item.teachCount}`,
        score: item.teachCount,
        isMe: item.userId === currentUserId.value,
        rank: item.rank
      }));
    }
  } catch (error) {
    uni.showToast({
      title: '加载教学排行榜失败',
      icon: 'none'
    });
  } finally {
    loading.value = false;
  }
};

// 加载学习排行榜数据
const loadLearningLeaderboard = async () => {
  loading.value = true;
  try {
    const res = await getLearnLeaderboard(20);
    if (res && res.code === 1 && res.data) {
      // 转换为界面所需格式
      learningLeaderboard.value = res.data.map(item => ({
        avatar: item.avatar || 'https://randomuser.me/api/portraits/men/32.jpg',
        name: item.name,
        level: `学习课程: ${item.learnCount}`,
        score: item.learnCount,
        isMe: item.userId === currentUserId.value,
        rank: item.rank
      }));
    }
  } catch (error) {
    uni.showToast({
      title: '加载学习排行榜失败',
      icon: 'none'
    });
  } finally {
    loading.value = false;
  }
};

// 加载技能数排行榜数据
const loadSkillsLeaderboard = async () => {
  loading.value = true;
  try {
    const res = await getSkillLeaderboard(20);
    if (res && res.code === 1 && res.data) {
      // 转换为界面所需格式
      skillsLeaderboard.value = res.data.map(item => ({
        avatar: item.avatar || 'https://randomuser.me/api/portraits/men/32.jpg',
        name: item.name,
        level: `认证技能: ${item.skillCount}`,
        score: item.skillCount,
        isMe: item.userId === currentUserId.value,
        rank: item.rank
      }));
    }
  } catch (error) {
    uni.showToast({
      title: '加载技能数排行榜失败',
      icon: 'none'
    });
  } finally {
    loading.value = false;
  }
};

// 加载技能币排行榜数据
const loadCoinsLeaderboard = async () => {
  loading.value = true;
  try {
    const res = await getGlobalLeaderboard(20);
    if (res && res.code === 1 && res.data) {
      // 转换为界面所需格式
      coinsLeaderboard.value = res.data.map(item => ({
        avatar: item.avatar || 'https://randomuser.me/api/portraits/men/32.jpg',
        name: item.name,
        level: `技能币: ${item.skillcoinBalance}`,
        score: item.skillcoinBalance,
        isMe: item.userId === currentUserId.value,
        rank: item.rank
      }));
    }
  } catch (error) {
    uni.showToast({
      title: '加载技能币排行榜失败',
      icon: 'none'
    });
  } finally {
    loading.value = false;
  }
};

// 获取当前用户信息
const loadCurrentUserInfo = async () => {
  try {
    // 获取当前用户排名信息
    const res = await getCurrentUserRanking();
    if (res && res.code === 1 && res.data) {
      currentUserId.value = res.data.userId;
    }
    
    // 获取当前用户的技能币余额
    const valuesRes = await getCurrentValues();
    if (valuesRes && valuesRes.code === 1 && valuesRes.data) {
      balance.value = valuesRes.data.skillcoinBalance || 0;
    }
  } catch (error) {
    // 静默失败，不提示错误
  }
};

// 初始化加载
onMounted(async () => {
  await loadCurrentUserInfo();
  loadTeachingLeaderboard();
});
</script>

<style lang="scss">
/* 基础样式 */
page {
  background-color: #f5f7fa;
  color: #333;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* 主要内容区 */
.main-content {
  flex: 1;
  padding: 15px;
  padding-bottom: 70px; /* 为底部导航预留空间 */
}

/* 页面标题 */
.page-title {
  text-align: center;
  margin: 20px 0 30px;
}

.page-title .title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10px;
}

.page-title .subtitle {
  color: #666;
  font-size: 14px;
}

/* 排行榜标签 */
.leaderboard-tabs {
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.tabs-scroll-view {
  white-space: nowrap;
  width: 100%;
}

.leaderboard-tab {
  display: inline-block;
  padding: 8px 15px;
  margin-right: 10px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  color: #666;
  transition: all 0.3s;
}

.leaderboard-tab.active {
  background-color: #4a6bff;
  color: white;
}

/* 排行榜列表 */
.leaderboard-list {
  margin-top: 20px;
}

.leaderboard-item {
  display: flex;
  align-items: center;
  padding: 15px;
  background-color: white;
  border-radius: 10px;
  margin-bottom: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
}

.leaderboard-item:hover {
  transform: translateX(5px);
}

.rank {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-right: 15px;
  flex-shrink: 0;
  font-size: 16px;
}

.rank-1 {
  background-color: #ffd700;
  color: white;
}

.rank-2 {
  background-color: #c0c0c0;
  color: white;
}

.rank-3 {
  background-color: #cd7f32;
  color: white;
}

.rank-other {
  background-color: #f5f5f5;
  color: #666;
}

.user-info {
  display: flex;
  align-items: center;
  flex: 1;
}

.user-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 15px;
  flex-shrink: 0;
}

.user-avatar image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-detail {
  flex: 1;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 5px;
  color: #333;
  display: block;
}

.user-level {
  font-size: 14px;
  color: #666;
  display: block;
}

.score {
  font-size: 18px;
  font-weight: 600;
  color: #4a6bff;
  margin-left: auto;
  padding-left: 15px;
  border-left: 1px solid #eee;
}

/* 我的排名 */
.my-rank {
  background-color: #f0f3ff;
  border: 2px dashed #4a6bff;
}
</style>
