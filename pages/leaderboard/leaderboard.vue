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
            :class="{ active: activeTab === 'rating' }"
            @tap="switchTab('rating')"
          >评分排行</view>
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
import { ref } from 'vue';

// 当前激活的排行榜标签
const activeTab = ref('teaching');
const balance = ref(120);

// 切换标签方法
const switchTab = (tab) => {
  activeTab.value = tab;
};

// 获取排名样式类
const getRankClass = (rank) => {
  if (rank === 1) return 'rank-1';
  if (rank === 2) return 'rank-2';
  if (rank === 3) return 'rank-3';
  return 'rank-other';
};

// 排行榜数据 - 教学排行
const teachingLeaderboard = ref([
  {
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    name: '林小美',
    level: 'Lv.8',
    score: 238,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    name: '张大山',
    level: 'Lv.7',
    score: 186,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/29.jpg',
    name: '王小琳',
    level: 'Lv.6',
    score: 153,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/76.jpg',
    name: '刘天成',
    level: 'Lv.6',
    score: 142,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
    name: '赵小颖',
    level: 'Lv.5',
    score: 128,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    name: '我',
    level: 'Lv.3',
    score: 37,
    isMe: true
  }
]);

// 排行榜数据 - 学习排行
const learningLeaderboard = ref([
  {
    avatar: 'https://randomuser.me/api/portraits/men/28.jpg',
    name: '陈学者',
    level: 'Lv.9',
    score: 312,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    name: '黄学习',
    level: 'Lv.8',
    score: 278,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/48.jpg',
    name: '王勤奋',
    level: 'Lv.7',
    score: 245,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/48.jpg',
    name: '李进步',
    level: 'Lv.7',
    score: 221,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    name: '我',
    level: 'Lv.4',
    score: 76,
    isMe: true
  }
]);

// 排行榜数据 - 评分排行
const ratingLeaderboard = ref([
  {
    avatar: 'https://randomuser.me/api/portraits/women/33.jpg',
    name: '周优质',
    level: '4.98',
    score: 4.98,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/33.jpg',
    name: '张优秀',
    level: '4.96',
    score: 4.96,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/53.jpg',
    name: '李卓越',
    level: '4.95',
    score: 4.95,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/53.jpg',
    name: '王专业',
    level: '4.93',
    score: 4.93,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    name: '我',
    level: '4.8',
    score: 4.8,
    isMe: true
  }
]);

// 排行榜数据 - 技能数排行
const skillsLeaderboard = ref([
  {
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    name: '吴多才',
    level: '技能大师',
    score: 32,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/45.jpg',
    name: '郑全能',
    level: '技能专家',
    score: 28,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/55.jpg',
    name: '陈博学',
    level: '技能专家',
    score: 25,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/55.jpg',
    name: '黄多艺',
    level: '技能专家',
    score: 22,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    name: '我',
    level: '技能爱好者',
    score: 5,
    isMe: true
  }
]);

// 排行榜数据 - 技能币排行
const coinsLeaderboard = ref([
  {
    avatar: 'https://randomuser.me/api/portraits/men/88.jpg',
    name: '钱富豪',
    level: '技能币大亨',
    score: 2580,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/88.jpg',
    name: '宋富有',
    level: '技能币大亨',
    score: 2350,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/66.jpg',
    name: '吕财主',
    level: '技能币富豪',
    score: 1980,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/66.jpg',
    name: '刘资本',
    level: '技能币富豪',
    score: 1650,
    isMe: false
  },
  {
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    name: '我',
    level: '技能币积累者',
    score: 120,
    isMe: true
  }
]);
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
