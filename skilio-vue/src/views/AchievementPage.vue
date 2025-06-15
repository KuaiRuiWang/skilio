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
        <el-card class="card" v-loading="loading">
          <template #header>
            <h2>成就概览</h2>
          </template>
          <div class="stats-summary">
            <div class="stats-item">
              <div class="stats-value">{{ completedAchievements.length }}/{{ totalAchievements }}</div>
              <div class="stats-label">已解锁成就</div>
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

        <div v-loading="loading">
          <!-- 已完成成就 -->
          <h3 class="section-title">已完成成就</h3>
          <div class="achievement-list" v-if="completedAchievements.length > 0">
            <div v-for="achievement in completedAchievements" :key="achievement.id" class="achievement-item"
              @click="goToDetail(achievement.achievementId)">
              <div class="achievement-icon">
                <el-image v-if="achievement.iconUrl" :src="achievement.iconUrl" fit="contain"></el-image>
                <el-icon v-else>
                  <Star />
                </el-icon>
              </div>
              <div class="achievement-title">{{ achievement.achievementName }}</div>
              <div class="achievement-desc">{{ achievement.description }}</div>
              <div class="achievement-progress">
                <div class="progress-bar" style="width: 100%;"></div>
              </div>
              <div class="achievement-status">已完成</div>
              <div class="achievement-reward">奖励: {{ achievement.skillcoinReward }} 技能币</div>
            </div>
          </div>
          <el-empty v-else description="暂无已完成成就"></el-empty>

          <!-- 进行中成就 -->
          <h3 class="section-title">进行中成就</h3>
          <div class="achievement-list" v-if="inProgressAchievements.length > 0">
            <div v-for="achievement in inProgressAchievements" :key="achievement.id" class="achievement-item"
              @click="goToDetail(achievement.achievementId)">
              <div class="achievement-icon">
                <el-image v-if="achievement.iconUrl" :src="achievement.iconUrl" fit="contain"></el-image>
                <el-icon v-else>
                  <Trophy />
                </el-icon>
              </div>
              <div class="achievement-title">{{ achievement.achievementName }}</div>
              <div class="achievement-desc">{{ achievement.description }}</div>
              <div class="achievement-progress">
                <div class="progress-bar"
                  :style="{ width: `${(achievement.completionProgress / achievement.unlockConditions) * 100}%` }">
                </div>
              </div>
              <div class="achievement-status">
                进行中 ({{ achievement.completionProgress }}/{{ achievement.unlockConditions }})
              </div>
              <div class="achievement-actions" v-if="achievement.completionProgress >= achievement.unlockConditions">
                <el-button type="primary" size="small" @click="unlockAchievement(achievement.achievementId)">
                  解锁成就
                </el-button>
              </div>
              <div class="achievement-reward">奖励: {{ achievement.skillcoinReward }} 技能币</div>
            </div>
          </div>
          <el-empty v-else description="暂无进行中成就"></el-empty>

          <!-- 未开始成就 -->
          <h3 class="section-title">未开始成就</h3>
          <div class="achievement-list" v-if="notStartedAchievements.length > 0">
            <div v-for="achievement in notStartedAchievements" :key="achievement.id" class="achievement-item"
              @click="goToDetail(achievement.achievementId)">
              <div class="achievement-icon locked">
                <el-image v-if="achievement.iconUrl" :src="achievement.iconUrl" fit="contain"></el-image>
                <el-icon v-else>
                  <Lock />
                </el-icon>
              </div>
              <div class="achievement-title">{{ achievement.achievementName }}</div>
              <div class="achievement-desc">{{ achievement.description }}</div>
              <div class="achievement-progress">
                <div class="progress-bar"
                  :style="{ width: `${(achievement.completionProgress / achievement.unlockConditions) * 100}%` }">
                </div>
              </div>
              <div class="achievement-status">
                未开始 ({{ achievement.completionProgress }}/{{ achievement.unlockConditions }})
              </div>
              <div class="achievement-reward">奖励: {{ achievement.skillcoinReward }} 技能币</div>
            </div>
          </div>
          <el-empty v-else description="暂无未开始成就"></el-empty>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  Star,
  Trophy,
  Lock,
  ArrowLeft
} from '@element-plus/icons-vue'
import { achievementApi } from '@/api/achievement'
import type { UserAchievement } from '@/api/achievement'

defineOptions({
  name: 'AchievementPage'
})

const router = useRouter()

// 数据加载状态
const loading = ref(false)

// 用户成就数据
const userAchievements = ref<UserAchievement[]>([])

// 获取用户成就数据
const fetchUserAchievements = async () => {
  loading.value = true
  try {
    // 先获取所有可用成就
    const allAchievements = await achievementApi.getAllAchievements()
    console.log('获取所有成就数据:', allAchievements)

    // 将成就数据转换为用户成就格式
    // 注意：这里是临时方案，实际应该从后端获取用户的成就状态
    const userAchievementsData: UserAchievement[] = allAchievements.map((achievement, index) => ({
      id: `user_${achievement.id}`, // 用户成就ID
      userId: 'current_user', // 当前用户ID
      achievementId: achievement.id, // 成就ID
      achievementName: achievement.name, // 成就名称
      iconUrl: achievement.iconUrl, // 图标路径
      description: achievement.description, // 详细描述
      // 临时模拟用户成就状态 - 实际应该从后端获取
      isCompleted: index < 2 ? 1 : 0, // 前2个设为已完成
      completionProgress: index < 2 ? achievement.unlockConditions : 
                         index < 4 ? Math.floor(achievement.unlockConditions * 0.6) : 0, // 模拟进度
      unlockConditions: achievement.unlockConditions, // 解锁条件
      skillcoinReward: achievement.skillcoinReward // 奖励技能币
    }))

    userAchievements.value = userAchievementsData
    console.log('转换后的用户成就数据:', userAchievementsData)
  } catch (error) {
    console.error('获取成就数据失败:', error)
    ElMessage.error('获取成就数据失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

// 解锁成就
const unlockAchievement = async (achievementId: number | string) => {
  try {
    loading.value = true
    await achievementApi.unlockAchievement(achievementId)
    console.log('成就解锁成功')

    ElMessage.success('成就解锁成功')
    // 重新获取成就数据
    await fetchUserAchievements()
  } catch (error) {
    console.error('解锁成就失败:', error)
    ElMessage.error('解锁成就失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

// 已完成成就
const completedAchievements = computed(() => {
  return userAchievements.value.filter(achievement => achievement.isCompleted === 1)
})

// 进行中成就
const inProgressAchievements = computed(() => {
  return userAchievements.value.filter(achievement =>
    achievement.isCompleted === 0 &&
    achievement.completionProgress > 0 &&
    achievement.completionProgress < achievement.unlockConditions
  )
})

// 未开始成就
const notStartedAchievements = computed(() => {
  return userAchievements.value.filter(achievement =>
    achievement.isCompleted === 0 &&
    achievement.completionProgress === 0
  )
})

// 总成就数
const totalAchievements = computed(() => {
  return userAchievements.value.length
})

// 累计奖励
const totalRewards = computed(() => {
  return completedAchievements.value.reduce((total, achievement) => {
    return total + achievement.skillcoinReward
  }, 0)
})

// 在组件挂载时获取数据
onMounted(fetchUserAchievements)

// 点击成就项跳转到详情页面
const goToDetail = (achievementId: number | string) => {
  router.push(`/achievements/${achievementId}`)
}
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

.achievement-actions {
  margin: 10px 0;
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