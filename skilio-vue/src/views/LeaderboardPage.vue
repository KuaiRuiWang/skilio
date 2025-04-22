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

        <!-- 加载中状态 -->
        <div v-if="loading" class="loading-container">
          <el-skeleton :rows="5" animated />
        </div>

        <!-- 排行榜内容 -->
        <div v-else class="leaderboard-content">
          <div class="leaderboard-list">
            <div v-for="item in currentRanking" :key="item.userId"
              :class="['leaderboard-item', item.isCurrentUser ? 'my-rank' : '']">
              <div :class="['rank', getRankClass(item.rank)]">{{ item.rank }}</div>
              <div class="user-info">
                <div class="user-avatar">
                  <el-avatar :src="item.avatarUrl || defaultAvatar" :size="50"></el-avatar>
                </div>
                <div class="user-detail">
                  <div class="user-name">{{ item.name }}</div>
                </div>
              </div>
              <div class="score">{{ item.value }}
                <div class="score-desc">
                  {{ getScoreDesc() }}
                </div>
              </div>
            </div>
          </div>

          <!-- 分页器 -->
          <div class="pagination-container">
            <el-pagination :current-page="currentPage" :page-size="pageSize" layout="prev, pager, next, jumper"
              :total="total" @size-change="handleSizeChange" @current-change="handleCurrentChange" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { getLeaderboard, getCurrentUserRank } from '../api/leaderboard'
import type { LeaderboardItemVO, UserRankVO } from '../api/leaderboard'
import { ElMessage } from 'element-plus'

defineOptions({
  name: 'LeaderboardPage'
})

// 默认头像
const defaultAvatar = 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'

// 当前激活的标签
const activeTab = ref('teach')

// 标签列表
const tabs = [
  { id: 'teach', name: '教学排行' },
  { id: 'learn', name: '学习排行' },
  { id: 'skill', name: '技能币排行' }
]

// 排行榜数据
const leaderboardData = ref<LeaderboardItemVO[]>([])
// 当前用户在各排行榜中的排名信息
const userRankInfo = ref<UserRankVO | null>(null)
// 加载状态
const loading = ref(false)
// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

// 切换标签
const switchTab = (tabId: string) => {
  activeTab.value = tabId
  currentPage.value = 1 // 切换标签时重置页码
  fetchLeaderboardData()
}

// 获取排名样式类
const getRankClass = (rank: number) => {
  if (rank === 1) return 'rank-1'
  if (rank === 2) return 'rank-2'
  if (rank === 3) return 'rank-3'
  return 'rank-other'
}

// 获取分数描述
const getScoreDesc = () => {
  switch (activeTab.value) {
    case 'teach':
      return '教授课程数'
    case 'learn':
      return '学习课程数'
    case 'skill':
      return '技能币数'
    default:
      return ''
  }
}

// 计算当前排行榜数据
const currentRanking = computed(() => {
  return leaderboardData.value
})

// 处理页大小变化
const handleSizeChange = (newSize: number) => {
  pageSize.value = newSize
  fetchLeaderboardData()
}

// 处理页码变化
const handleCurrentChange = (newPage: number) => {
  currentPage.value = newPage
  fetchLeaderboardData()
}

// 获取排行榜数据
const fetchLeaderboardData = async () => {
  loading.value = true
  try {
    const response = await getLeaderboard(activeTab.value, currentPage.value, pageSize.value)
    // 确保response有效并包含必要字段
    if (response && Array.isArray(response.list)) {
      leaderboardData.value = response.list
      total.value = response.total || 0

      // 如果当前页中没有当前用户，但API返回了currentUser，则添加到列表中
      if (response.currentUser && !leaderboardData.value.some(item => item.isCurrentUser)) {
        // 根据需要决定是否添加当前用户到列表中
        // leaderboardData.value.push(response.currentUser)
      }
    } else {
      console.error('排行榜数据格式不正确:', response)
      ElMessage.warning('排行榜数据格式不正确，请稍后重试')
      leaderboardData.value = []
      total.value = 0
    }
  } catch (error) {
    console.error('获取排行榜数据失败:', error)
    ElMessage.error('获取排行榜数据失败，请稍后重试')
    leaderboardData.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

// 获取当前用户排名信息
const fetchUserRankInfo = async () => {
  try {
    const response = await getCurrentUserRank()
    // 确保response有效并包含必要字段
    if (response &&
      (response.teachRank || response.learnRank || response.skillRank)) {
      userRankInfo.value = response
    } else {
      console.error('用户排名信息格式不正确:', response)
      userRankInfo.value = {
        teachRank: { rank: 0, total: 0, value: 0 },
        learnRank: { rank: 0, total: 0, value: 0 },
        skillRank: { rank: 0, total: 0, value: 0 }
      }
    }
  } catch (error) {
    console.error('获取用户排名信息失败:', error)
    ElMessage.error('获取用户排名信息失败，请稍后重试')
    userRankInfo.value = {
      teachRank: { rank: 0, total: 0, value: 0 },
      learnRank: { rank: 0, total: 0, value: 0 },
      skillRank: { rank: 0, total: 0, value: 0 }
    }
  }
}

// 监听标签变化，重新获取数据
watch(activeTab, () => {
  fetchLeaderboardData()
})

// 组件挂载时获取数据
onMounted(() => {
  fetchLeaderboardData()
  fetchUserRankInfo()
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

/* 加载中状态 */
.loading-container {
  padding: 20px;
}

/* 分页容器 */
.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  padding: 10px 0;
}

/* 自定义分页样式 */
:deep(.el-pagination) {
  --el-pagination-button-bg-color: white;
  --el-pagination-hover-color: #4a6bff;
  justify-content: center;
  border-radius: 8px;
  padding: 10px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border-left: 3px solid #4a6bff;
}

:deep(.el-pagination .el-pager li) {
  min-width: 32px;
  height: 32px;
  line-height: 32px;
  border-radius: 4px;
  margin: 0 3px;
  transition: all 0.3s;
}

:deep(.el-pagination .el-pager li.is-active) {
  background-color: #4a6bff;
  color: white;
  font-weight: 500;
  border-radius: 4px;
}

:deep(.el-pagination .el-pager li:not(.is-active):hover) {
  color: #4a6bff;
}

:deep(.el-pagination .btn-prev),
:deep(.el-pagination .btn-next) {
  background-color: transparent;
  color: #606266;
  border: none;
  font-weight: normal;
  min-width: 32px;
  height: 32px;
  transition: all 0.3s;
}

:deep(.el-pagination .btn-prev:hover),
:deep(.el-pagination .btn-next:hover) {
  color: #4a6bff;
}

:deep(.el-pagination .el-icon) {
  font-size: 14px;
  vertical-align: middle;
}

:deep(.el-pagination .btn-prev:disabled),
:deep(.el-pagination .btn-next:disabled) {
  color: #C0C4CC;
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