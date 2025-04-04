<template>
  <div>
    <div class="main-content">
      <div class="container">
        <!-- 页面标题 -->
        <div class="page-title">
          <h1>技能排行榜</h1>
          <p>展示平台上最优秀的教师和学习者</p>
        </div>

        <!-- 排行榜切换 -->
        <div class="leaderboard-tabs">
          <div v-for="tab in tabs" :key="tab.id" :class="['leaderboard-tab', activeTab === tab.id ? 'active' : '']"
            @click="switchTab(tab.id)">
            {{ tab.name }}
          </div>
        </div>

        <!-- 教学排行榜 -->
        <div v-show="activeTab === 'teaching'" class="leaderboard-content">
          <div class="leaderboard-list">
            <div v-for="(user, index) in teachingRanking" :key="user.id"
              :class="['leaderboard-item', user.isMe ? 'my-rank' : '']">
              <div :class="['rank', getRankClass(index + 1)]">{{ index + 1 }}</div>
              <div class="user-info">
                <div class="user-avatar">
                  <el-avatar :src="user.avatar" :size="50"></el-avatar>
                </div>
                <div class="user-detail">
                  <div class="user-name">{{ user.name }}</div>
                </div>
              </div>
              <div class="score">{{ user.score }}<div class="score-desc">教授课程数</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 学习排行榜 -->
        <div v-show="activeTab === 'learning'" class="leaderboard-content">
          <div class="leaderboard-list">
            <div v-for="(user, index) in learningRanking" :key="user.id"
              :class="['leaderboard-item', user.isMe ? 'my-rank' : '']">
              <div :class="['rank', getRankClass(index + 1)]">{{ index + 1 }}</div>
              <div class="user-info">
                <div class="user-avatar">
                  <el-avatar :src="user.avatar" :size="50"></el-avatar>
                </div>
                <div class="user-detail">
                  <div class="user-name">{{ user.name }}</div>
                </div>
              </div>
              <div class="score">{{ user.score }}<div class="score-desc">学习课程数</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 技能币排行榜 -->
        <div v-show="activeTab === 'coins'" class="leaderboard-content">
          <div class="leaderboard-list">
            <div v-for="(user, index) in coinsRanking" :key="user.id"
              :class="['leaderboard-item', user.isMe ? 'my-rank' : '']">
              <div :class="['rank', getRankClass(index + 1)]">{{ index + 1 }}</div>
              <div class="user-info">
                <div class="user-avatar">
                  <el-avatar :src="user.avatar" :size="50"></el-avatar>
                </div>
                <div class="user-detail">
                  <div class="user-name">{{ user.name }}</div>
                </div>
              </div>
              <div class="score">{{ user.score }}<div class="score-desc">技能币数</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineOptions({
  name: 'LeaderboardPage'
})

// 当前激活的标签
const activeTab = ref('teaching')

// 标签列表
const tabs = [
  { id: 'teaching', name: '教学排行' },
  { id: 'learning', name: '学习排行' },
  { id: 'coins', name: '技能币排行' }
]

// 切换标签
const switchTab = (tabId: string) => {
  activeTab.value = tabId
}

// 获取排名样式类
const getRankClass = (rank: number) => {
  if (rank === 1) return 'rank-1'
  if (rank === 2) return 'rank-2'
  if (rank === 3) return 'rank-3'
  return 'rank-other'
}

// 教学排行榜数据
const teachingRanking = [
  {
    id: 1,
    name: '林小美',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    level: 'Lv.8',
    score: 238,
    isMe: false,
    teachingCount: 12
  },
  {
    id: 2,
    name: '张大山',
    avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    level: 'Lv.7',
    score: 186,
    isMe: false,
    teachingCount: 10
  },
  {
    id: 3,
    name: '王小琳',
    avatar: 'https://randomuser.me/api/portraits/women/29.jpg',
    level: 'Lv.6',
    score: 153,
    isMe: false,
    teachingCount: 8
  },
  {
    id: 4,
    name: '刘天成',
    avatar: 'https://randomuser.me/api/portraits/men/76.jpg',
    level: 'Lv.6',
    score: 142,
    isMe: false,
    teachingCount: 7
  },
  {
    id: 5,
    name: '赵小颖',
    avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
    level: 'Lv.5',
    score: 128,
    isMe: false,
    teachingCount: 6
  },
  {
    id: 6,
    name: '我',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    level: 'Lv.3',
    score: 37,
    isMe: true,
    teachingCount: 2
  }
]

// 学习排行榜数据
const learningRanking = [
  {
    id: 1,
    name: '陈学者',
    avatar: 'https://randomuser.me/api/portraits/men/28.jpg',
    score: 312,
    isMe: false
  },
  {
    id: 2,
    name: '李勤奋',
    avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    score: 287,
    isMe: false
  },
  {
    id: 3,
    name: '王好学',
    avatar: 'https://randomuser.me/api/portraits/men/29.jpg',
    score: 245,
    isMe: false
  },
  {
    id: 4,
    name: '我',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    score: 76,
    isMe: true
  }
]

// 技能币排行榜数据
const coinsRanking = [
  {
    id: 1,
    name: '赵富豪',
    avatar: 'https://randomuser.me/api/portraits/men/42.jpg',
    score: 1000,
    completedCount: 20,
    isMe: false
  },
  {
    id: 2,
    name: '钱多多',
    avatar: 'https://randomuser.me/api/portraits/women/45.jpg',
    score: 800,
    completedCount: 15,
    isMe: false
  },
  {
    id: 3,
    name: '我',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    score: 500,
    completedCount: 8,
    isMe: true
  }
]
</script>

<style scoped>
/* 页面标题 */
.page-title {
  text-align: center;
  margin: 20px 0 30px;
}

.page-title h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 10px;
}

.page-title p {
  color: #666;
  font-size: 16px;
}

/* 排行榜样式 */
.leaderboard-tabs {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
  justify-content: center;
}

.leaderboard-tab {
  padding: 8px 25px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #666;
  transition: all 0.3s;
}

.leaderboard-tab.active {
  background-color: #4a6bff;
  color: white;
}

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
  margin-right: 15px;
  flex-shrink: 0;
}

.user-detail {
  flex: 1;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 5px;
  color: #333;
}

.user-level {
  font-size: 14px;
  color: #666;
}

/* 分数说明文字 */
.score-desc {
  font-size: 12px;
  color: #666;
  margin-top: 4px;
  text-align: center;
}

.score {
  font-size: 18px;
  font-weight: 600;
  color: #4a6bff;
  margin-left: auto;
  padding-left: 15px;
  border-left: 1px solid #eee;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 我的排名 */
.my-rank {
  background-color: #f0f3ff;
  border: 2px dashed #4a6bff;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .leaderboard-tabs {
    overflow-x: auto;
    padding-bottom: 15px;
  }

  .page-title h1 {
    font-size: 24px;
  }
}

.user-stats {
  font-size: 14px;
  color: #666;
  margin-top: 4px;
}

.stat-item {
  display: inline-flex;
  align-items: center;
  margin-right: 12px;
}

.stat-item:last-child {
  margin-right: 0;
}
</style>