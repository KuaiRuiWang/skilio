<template>
  <div class="achievement-detail-page">
    <div class="container" v-loading="loading">
      <div class="back-button">
        <el-button @click="$router.back()" :icon="ArrowLeft">返回</el-button>
      </div>

      <template v-if="achievement">
        <div class="achievement-card">
          <div class="achievement-header">
            <div class="achievement-icon">
              <el-image v-if="achievement.iconUrl" :src="achievement.iconUrl" fit="contain"></el-image>
              <el-icon v-else :class="{ 'locked': achievement.isCompleted === 0 }">
                <Trophy v-if="achievement.isCompleted === 1" />
                <Lock v-else />
              </el-icon>
            </div>

            <div class="achievement-info">
              <h1>{{ achievement.achievementName }}</h1>
              <div class="achievement-status"
                :class="{ 'completed': achievement.isCompleted === 1, 'in-progress': achievement.isCompleted === 0 && achievement.completionProgress > 0 }">
                {{ achievement.isCompleted === 1 ? '已完成' : achievement.completionProgress > 0 ? '进行中' : '未开始' }}
              </div>
            </div>
          </div>

          <div class="achievement-description">
            <h3>成就描述</h3>
            <p>{{ achievement.description }}</p>
          </div>

          <div class="achievement-progress">
            <h3>完成进度</h3>
            <div class="progress-wrapper">
              <div class="progress-bar">
                <div class="progress-fill"
                  :style="{ width: `${(achievement.completionProgress / achievement.unlockConditions) * 100}%` }"></div>
              </div>
              <div class="progress-text">
                {{ achievement.completionProgress }}/{{ achievement.unlockConditions }}
              </div>
            </div>
          </div>

          <div class="achievement-reward">
            <h3>奖励</h3>
            <div class="reward-item">
              <el-icon>
                <Money />
              </el-icon>
              <span>{{ achievement.skillcoinReward }} 技能币</span>
            </div>
          </div>

          <div class="achievement-actions" v-if="achievement.isCompleted === 0">
            <el-button type="primary" @click="showUpdateProgressDialog">更新进度</el-button>
            <el-button type="success" @click="unlockAchievement" :disabled="!canUnlock">
              {{ canUnlock ? '解锁成就' : '未达到解锁条件' }}
            </el-button>
          </div>
        </div>
      </template>

      <el-empty v-else description="未找到成就信息"></el-empty>
    </div>

    <!-- 更新进度对话框 -->
    <el-dialog title="更新成就进度" v-model="dialogVisible" width="30%">
      <el-form :model="progressForm" label-width="120px">
        <el-form-item label="当前进度">
          <el-input-number v-model="progressForm.progress" :min="0" :max="achievement?.unlockConditions || 999"
            step-strictly></el-input-number>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="updateProgress" :loading="updatingProgress">确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  Trophy,
  Lock,
  ArrowLeft,
  Money
} from '@element-plus/icons-vue'
import { achievementApi } from '@/api/achievement'
import type { UserAchievement } from '@/api/achievement'

defineOptions({
  name: 'AchievementDetailPage'
})

const route = useRoute()
const router = useRouter()

// 获取路由参数中的成就ID
const achievementId = computed(() => {
  const id = Number(route.params.id)
  return isNaN(id) ? null : id
})

// 数据加载状态
const loading = ref(false)
const updatingProgress = ref(false)

// 当前查看的成就
const achievement = ref<UserAchievement | null>(null)

// 进度更新对话框
const dialogVisible = ref(false)
const progressForm = ref({
  progress: 0
})

// 判断是否可以解锁成就
const canUnlock = computed(() => {
  if (!achievement.value) return false
  return (
    achievement.value.isCompleted === 0 &&
    achievement.value.completionProgress >= achievement.value.unlockConditions
  )
})

// 获取成就详情
const fetchAchievementDetail = async () => {
  if (!achievementId.value) {
    ElMessage.error('无效的成就ID')
    router.push('/achievements')
    return
  }

  loading.value = true
  try {
    const achievementsList = await achievementApi.getMyAchievements()
    console.log('获取成就详情数据:', achievementsList) // 添加日志查看返回数据

    // 在用户成就列表中查找指定ID的成就
    const foundAchievement = achievementsList.find(
      (item) => String(item.achievementId) === String(achievementId.value)
    )

    if (foundAchievement) {
      achievement.value = foundAchievement
      // 初始化进度表单
      progressForm.value.progress = foundAchievement.completionProgress
    } else {
      ElMessage.warning('未找到指定成就')
      router.push('/achievements')
    }
  } catch (error) {
    console.error('获取成就详情失败:', error)
    ElMessage.error('获取成就详情失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

// 显示更新进度对话框
const showUpdateProgressDialog = () => {
  if (achievement.value) {
    progressForm.value.progress = achievement.value.completionProgress
    dialogVisible.value = true
  }
}

// 更新成就进度
const updateProgress = async () => {
  if (!achievement.value || !achievementId.value) return

  updatingProgress.value = true
  try {
    const updatedAchievement = await achievementApi.updateAchievementProgress(
      achievementId.value,
      progressForm.value.progress
    )
    console.log('更新成就进度结果:', updatedAchievement) // 添加日志查看返回数据

    ElMessage.success('进度更新成功')
    achievement.value = updatedAchievement
    dialogVisible.value = false
  } catch (error) {
    console.error('更新进度失败:', error)
    ElMessage.error('更新进度失败，请稍后重试')
  } finally {
    updatingProgress.value = false
  }
}

// 解锁成就
const unlockAchievement = async () => {
  if (!achievement.value || !achievementId.value || !canUnlock.value) return

  loading.value = true
  try {
    await achievementApi.unlockAchievement(achievementId.value)
    console.log('成就解锁成功') // 添加日志

    ElMessage.success('成就解锁成功')
    // 重新获取成就信息
    await fetchAchievementDetail()
  } catch (error) {
    console.error('解锁成就失败:', error)
    ElMessage.error('解锁成就失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

// 在组件挂载时获取数据
onMounted(fetchAchievementDetail)
</script>

<style scoped>
.achievement-detail-page {
  padding: 20px;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.back-button {
  margin-bottom: 20px;
}

.achievement-card {
  background-color: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.achievement-header {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
}

.achievement-icon {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background-color: #f0f3ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  font-size: 40px;
  color: #4a6bff;
}

.achievement-icon .el-icon {
  font-size: 40px;
}

.achievement-icon .locked {
  color: #ccc;
}

.achievement-info {
  flex: 1;
}

.achievement-info h1 {
  margin: 0 0 10px 0;
  font-size: 24px;
  color: #333;
}

.achievement-status {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 14px;
  background-color: #f5f5f5;
  color: #999;
}

.achievement-status.completed {
  background-color: #e8f5e9;
  color: #4caf50;
}

.achievement-status.in-progress {
  background-color: #e3f2fd;
  color: #2196f3;
}

.achievement-description,
.achievement-progress,
.achievement-reward {
  margin-bottom: 30px;
}

.achievement-description h3,
.achievement-progress h3,
.achievement-reward h3 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
}

.achievement-description p {
  color: #666;
  line-height: 1.6;
}

.progress-wrapper {
  margin-top: 15px;
}

.progress-bar {
  height: 10px;
  background-color: #eee;
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-fill {
  height: 100%;
  background-color: #4a6bff;
  border-radius: 5px;
  transition: width 0.3s ease;
}

.progress-text {
  text-align: right;
  font-size: 14px;
  color: #666;
}

.reward-item {
  display: flex;
  align-items: center;
  margin-top: 10px;
  font-size: 16px;
  color: #ff6b4a;
}

.reward-item .el-icon {
  margin-right: 10px;
  color: #ff9800;
}

.achievement-actions {
  display: flex;
  gap: 15px;
}

@media (max-width: 768px) {
  .achievement-header {
    flex-direction: column;
    text-align: center;
  }

  .achievement-icon {
    margin-right: 0;
    margin-bottom: 20px;
  }

  .achievement-actions {
    flex-direction: column;
  }
}
</style>