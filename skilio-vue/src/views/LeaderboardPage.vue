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
                  <div class="user-level">教学等级：{{ user.level }}</div>
                </div>
              </div>
              <div class="score">{{ user.score }} 课时</div>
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
                  <div class="user-level">学习等级：{{ user.level }}</div>
                </div>
              </div>
              <div class="score">{{ user.score }} 课时</div>
            </div>
          </div>
        </div>

        <!-- 评分排行榜 -->
        <div v-show="activeTab === 'rating'" class="leaderboard-content">
          <div class="leaderboard-list">
            <div v-for="(user, index) in ratingRanking" :key="user.id"
              :class="['leaderboard-item', user.isMe ? 'my-rank' : '']">
              <div :class="['rank', getRankClass(index + 1)]">{{ index + 1 }}</div>
              <div class="user-info">
                <div class="user-avatar">
                  <el-avatar :src="user.avatar" :size="50"></el-avatar>
                </div>
                <div class="user-detail">
                  <div class="user-name">{{ user.name }}</div>
                  <div class="user-level">平均评分：{{ user.score }}</div>
                </div>
              </div>
              <div class="score">{{ user.score }} 分</div>
            </div>
          </div>
        </div>

        <!-- 技能数排行榜 -->
        <div v-show="activeTab === 'skills'" class="leaderboard-content">
          <div class="leaderboard-list">
            <div v-for="(user, index) in skillsRanking" :key="user.id"
              :class="['leaderboard-item', user.isMe ? 'my-rank' : '']">
              <div :class="['rank', getRankClass(index + 1)]">{{ index + 1 }}</div>
              <div class="user-info">
                <div class="user-avatar">
                  <el-avatar :src="user.avatar" :size="50"></el-avatar>
                </div>
                <div class="user-detail">
                  <div class="user-name">{{ user.name }}</div>
                  <div class="user-level">{{ user.level }}</div>
                </div>
              </div>
              <div class="score">{{ user.score }} 技能</div>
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
                  <div class="user-level">{{ user.level }}</div>
                </div>
              </div>
              <div class="score">{{ user.score }} 币</div>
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
  { id: 'rating', name: '评分排行' },
  { id: 'skills', name: '技能数排行' },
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
    isMe: false
  },
  {
    id: 2,
    name: '张大山',
    avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    level: 'Lv.7',
    score: 186,
    isMe: false
  },
  {
    id: 3,
    name: '王小琳',
    avatar: 'https://randomuser.me/api/portraits/women/29.jpg',
    level: 'Lv.6',
    score: 153,
    isMe: false
  },
  {
    id: 4,
    name: '刘天成',
    avatar: 'https://randomuser.me/api/portraits/men/76.jpg',
    level: 'Lv.6',
    score: 142,
    isMe: false
  },
  {
    id: 5,
    name: '赵小颖',
    avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
    level: 'Lv.5',
    score: 128,
    isMe: false
  },
  {
    id: 6,
    name: '我',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    level: 'Lv.3',
    score: 37,
    isMe: true
  }
]

// 学习排行榜数据
const learningRanking = [
  {
    id: 1,
    name: '陈学者',
    avatar: 'https://randomuser.me/api/portraits/men/28.jpg',
    level: 'Lv.9',
    score: 312,
    isMe: false
  },
  {
    id: 2,
    name: '李勤奋',
    avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    level: 'Lv.8',
    score: 287,
    isMe: false
  },
  {
    id: 3,
    name: '王好学',
    avatar: 'https://randomuser.me/api/portraits/men/29.jpg',
    level: 'Lv.7',
    score: 245,
    isMe: false
  },
  {
    id: 4,
    name: '我',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    level: 'Lv.4',
    score: 76,
    isMe: true
  }
]

// 评分排行榜数据
const ratingRanking = [
  {
    id: 1,
    name: '周优质',
    avatar: 'https://randomuser.me/api/portraits/women/33.jpg',
    level: '平均评分：4.98',
    score: 4.98,
    isMe: false
  },
  {
    id: 2,
    name: '李专业',
    avatar: 'https://randomuser.me/api/portraits/men/33.jpg',
    level: '平均评分：4.95',
    score: 4.95,
    isMe: false
  },
  {
    id: 3,
    name: '我',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    level: '平均评分：4.8',
    score: 4.8,
    isMe: true
  }
]

// 技能数排行榜数据
const skillsRanking = [
  {
    id: 1,
    name: '吴多才',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    level: '技能大师',
    score: 32,
    isMe: false
  },
  {
    id: 2,
    name: '张全能',
    avatar: 'https://randomuser.me/api/portraits/men/46.jpg',
    level: '技能专家',
    score: 28,
    isMe: false
  },
  {
    id: 3,
    name: '我',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    level: '技能爱好者',
    score: 5,
    isMe: true
  }
]

// 技能币排行榜数据
const coinsRanking = [
  {
    id: 1,
    name: '钱富豪',
    avatar: 'https://randomuser.me/api/portraits/men/88.jpg',
    level: '技能币大亨',
    score: 2580,
    isMe: false
  },
  {
    id: 2,
    name: '王财主',
    avatar: 'https://randomuser.me/api/portraits/men/89.jpg',
    level: '技能币富翁',
    score: 1850,
    isMe: false
  },
  {
    id: 3,
    name: '我',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    level: '技能币积累者',
    score: 120,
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
}

.leaderboard-tab {
  padding: 8px 15px;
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
</style>