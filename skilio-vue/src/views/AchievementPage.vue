<template>
  <div>
    <div class="main-content">
      <div class="container">
        <!-- 页面标题 -->
        <div class="page-title">
          <h1>我的成就</h1>
          <p>记录你的技能成长历程</p>
        </div>

        <!-- 成就概览卡片 -->
        <el-card class="card">
          <template #header>
            <h2>成就概览</h2>
          </template>
          <div class="stats-summary">
            <div class="stats-item">
              <div class="stats-value">{{ completedAchievements.length }}/{{ totalAchievements }}</div>
              <div class="stats-label">已解锁成就</div>
            </div>
            <div class="stats-item">
              <div class="stats-value">{{ achievementLevel }}</div>
              <div class="stats-label">成就等级</div>
            </div>
            <div class="stats-item">
              <div class="stats-value reward-value">{{ totalRewards }}</div>
              <div class="stats-label">累计奖励技能币</div>
            </div>
          </div>
        </el-card>

        <!-- 导航按钮 -->
        <div class="navigation-buttons">
          <el-button class="btn btn-outline" @click="$router.push('/profile')" :icon="ArrowLeft">
            返回个人中心
          </el-button>
          <el-button class="btn btn-outline" @click="$router.push('/leaderboard')" :icon="Trophy">
            查看排行榜
          </el-button>
        </div>

        <!-- 已完成成就 -->
        <h3 class="section-title">已完成成就</h3>
        <div class="achievement-list">
          <div v-for="achievement in completedAchievements" :key="achievement.id" class="achievement-item">
            <div class="achievement-icon">
              <el-icon>
                <component :is="achievement.icon" />
              </el-icon>
            </div>
            <div class="achievement-title">{{ achievement.title }}</div>
            <div class="achievement-desc">{{ achievement.description }}</div>
            <div class="achievement-progress">
              <div class="progress-bar" style="width: 100%;"></div>
            </div>
            <div class="achievement-status">已完成</div>
            <div class="achievement-date">获得于 {{ achievement.completedDate }}</div>
            <div class="achievement-reward">奖励: {{ achievement.reward }} 技能币</div>
          </div>
        </div>

        <!-- 进行中成就 -->
        <h3 class="section-title">进行中成就</h3>
        <div class="achievement-list">
          <div v-for="achievement in inProgressAchievements" :key="achievement.id" class="achievement-item">
            <div class="achievement-icon">
              <el-icon>
                <component :is="achievement.icon" />
              </el-icon>
            </div>
            <div class="achievement-title">{{ achievement.title }}</div>
            <div class="achievement-desc">{{ achievement.description }}</div>
            <div class="achievement-progress">
              <div class="progress-bar" :style="{ width: `${(achievement.current / achievement.target) * 100}%` }">
              </div>
            </div>
            <div class="achievement-status">
              进行中 ({{ achievement.current }}/{{ achievement.target }})
            </div>
            <div class="achievement-reward">奖励: {{ achievement.reward }} 技能币</div>
          </div>
        </div>

        <!-- 未解锁成就 -->
        <h3 class="section-title">未解锁成就</h3>
        <div class="achievement-list">
          <div v-for="achievement in lockedAchievements" :key="achievement.id" class="achievement-item">
            <div class="achievement-icon locked">
              <el-icon>
                <Lock />
              </el-icon>
            </div>
            <div class="achievement-title">{{ achievement.title }}</div>
            <div class="achievement-desc">{{ achievement.description }}</div>
            <div class="achievement-progress">
              <div class="progress-bar" :style="{ width: `${(achievement.current / achievement.target) * 100}%` }">
              </div>
            </div>
            <div class="achievement-status">
              {{ achievement.current > 0 ? `进行中 (${achievement.current}/${achievement.target})` : `未开始
              (${achievement.current}/${achievement.target})` }}
            </div>
            <div class="achievement-reward">奖励: {{ achievement.reward }} 技能币</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Star,
  User,
  Reading,
  ChatLineRound,
  Calendar,
  Medal,
  Opportunity,
  Collection,
  School,
  Lock,
  Trophy,
  ArrowLeft
} from '@element-plus/icons-vue'

defineOptions({
  name: 'AchievementPage'
})

// 所有成就数据
const achievements = ref([
  {
    id: 1,
    title: '初入江湖',
    description: '完成第一次技能交换',
    icon: Star,
    current: 1,
    target: 1,
    reward: 20,
    completed: true,
    completedDate: '2023-09-15'
  },
  {
    id: 2,
    title: '社交达人',
    description: '关注 10 位用户',
    icon: User,
    current: 10,
    target: 10,
    reward: 30,
    completed: true,
    completedDate: '2023-09-20'
  },
  {
    id: 3,
    title: '知识启蒙',
    description: '发布第一个技能教学',
    icon: Reading,
    current: 1,
    target: 1,
    reward: 50,
    completed: true,
    completedDate: '2023-09-25'
  },
  {
    id: 4,
    title: '热心评价',
    description: '给 5 个技能交换评分',
    icon: ChatLineRound,
    current: 5,
    target: 5,
    reward: 15,
    completed: true,
    completedDate: '2023-10-05'
  },
  {
    id: 5,
    title: '坚持不懈',
    description: '连续登录 7 天',
    icon: Calendar,
    current: 7,
    target: 7,
    reward: 15,
    completed: true,
    completedDate: '2023-10-10'
  },
  {
    id: 6,
    title: '备受好评',
    description: '获得 10 个五星评价',
    icon: Medal,
    current: 7,
    target: 10,
    reward: 50,
    completed: false,
    completedDate: null
  },
  {
    id: 7,
    title: '技能传授者',
    description: '完成 5 次技能教学',
    icon: Opportunity,
    current: 3,
    target: 5,
    reward: 60,
    completed: false,
    completedDate: null
  },
  {
    id: 8,
    title: '技能多面手',
    description: '在 3 个不同领域发布技能',
    icon: Collection,
    current: 1,
    target: 3,
    reward: 40,
    completed: false,
    completedDate: null
  },
  {
    id: 9,
    title: '学习先锋',
    description: '学习 10 种不同技能',
    icon: School,
    current: 2,
    target: 10,
    reward: 80,
    completed: false,
    completedDate: null
  },
  {
    id: 10,
    title: '超级导师',
    description: '累计教授超过 50 小时',
    icon: Lock,
    current: 12,
    target: 50,
    reward: 100,
    completed: false,
    completedDate: null
  },
  {
    id: 11,
    title: '终身学习者',
    description: '累计学习超过 100 小时',
    icon: Lock,
    current: 8,
    target: 100,
    reward: 150,
    completed: false,
    completedDate: null
  },
  {
    id: 12,
    title: '推广大使',
    description: '成功邀请 5 名好友注册平台',
    icon: Lock,
    current: 0,
    target: 5,
    reward: 200,
    completed: false,
    completedDate: null
  }
])

// 已完成成就
const completedAchievements = computed(() => {
  return achievements.value.filter(achievement => achievement.completed)
})

// 进行中成就
const inProgressAchievements = computed(() => {
  return achievements.value.filter(achievement =>
    !achievement.completed &&
    achievement.current > 0 &&
    achievement.current < achievement.target
  )
})

// 未解锁成就
const lockedAchievements = computed(() => {
  return achievements.value.filter(achievement =>
    !achievement.completed &&
    (achievement.current === 0 || achievement.icon === Lock)
  )
})

// 总成就数
const totalAchievements = computed(() => {
  return achievements.value.length
})

// 成就等级
const achievementLevel = computed(() => {
  const completedCount = completedAchievements.value.length
  if (completedCount >= 10) return 5
  if (completedCount >= 8) return 4
  if (completedCount >= 5) return 3
  if (completedCount >= 3) return 2
  if (completedCount >= 1) return 1
  return 0
})

// 累计奖励
const totalRewards = computed(() => {
  return completedAchievements.value.reduce((total, achievement) => {
    return total + achievement.reward
  }, 0)
})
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

/* 卡片样式 */
.card {
  margin-bottom: 20px;
}

/* 成就概览 */
.stats-summary {
  display: flex;
  justify-content: space-around;
  text-align: center;
  margin-top: 20px;
}

.stats-item {
  flex: 1;
}

.stats-value {
  font-size: 24px;
  font-weight: bold;
  color: #4a6bff;
  margin-bottom: 5px;
}

.reward-value {
  color: #ff6b4a;
}

.stats-label {
  font-size: 14px;
  color: #666;
}

/* 导航按钮 */
.navigation-buttons {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.navigation-buttons .btn {
  flex: 1;
}

/* 成就列表样式 */
.section-title {
  margin: 30px 0 20px;
  color: #333;
}

.achievement-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.achievement-item {
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
}

.achievement-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.achievement-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #f0f3ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  font-size: 30px;
  color: #4a6bff;
}

.achievement-icon.locked {
  background-color: #f5f5f5;
  color: #ccc;
}

.achievement-icon .el-icon {
  font-size: 30px;
}

.achievement-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #333;
}

.achievement-desc {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
}

.achievement-progress {
  width: 100%;
  height: 6px;
  background-color: #eee;
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 10px;
}

.progress-bar {
  height: 100%;
  background-color: #4a6bff;
  border-radius: 3px;
}

.achievement-status {
  font-size: 14px;
  color: #999;
}

.achievement-date {
  font-size: 12px;
  color: #999;
  margin-top: 5px;
}

.achievement-reward {
  display: inline-block;
  padding: 5px 10px;
  background-color: #ffe9d6;
  color: #ff6b4a;
  border-radius: 15px;
  font-size: 12px;
  font-weight: 500;
  margin-top: 10px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .achievement-list {
    grid-template-columns: 1fr;
  }

  .page-title h1 {
    font-size: 24px;
  }
}
</style>