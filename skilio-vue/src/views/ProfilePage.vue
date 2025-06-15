<template>
  <div class="profile-page">
    <div class="container">
      <!-- 个人信息卡片 -->
      <div class="profile-header">
        <div class="profile-avatar">
          <el-avatar :size="120" :src="userInfo.avatar"></el-avatar>
        </div>
        <div class="profile-info">
          <h2 class="profile-name">{{ userInfo.name }}</h2>
          <p class="profile-bio">{{ userInfo.bio }}</p>
          <div class="profile-stats">
            <div class="stat-item">
              <div class="stat-value">{{ userInfo.teachCount }}</div>
              <div class="stat-label">已教课程</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ userInfo.learnCount }}</div>
              <div class="stat-label">已学课程</div>
            </div>
          </div>
          <div class="profile-actions">
            <router-link to="/settings?tab=profile-settings">
              <el-button type="primary" class="btn-primary">编辑资料</el-button>
            </router-link>
            <el-button class="btn-outline">分享主页</el-button>
            <el-button type="danger" plain @click="showLogoutConfirm">退出登录</el-button>
          </div>
        </div>
      </div>

      <!-- 技能币卡片 -->
      <div class="skill-coin-card">
        <div class="coin-header">
          <div class="coin-title">我的技能币</div>
          <div class="coin-balance">{{ skillCoinBalance }}</div>
        </div>
        <div class="coin-actions">
          <router-link to="/wallet" class="coin-btn">
            <el-icon>
              <Wallet />
            </el-icon> 钱包总览
          </router-link>
          <a class="coin-btn" @click="showRechargeModal">
            <el-icon>
              <Plus />
            </el-icon> 充值
          </a>
          <a class="coin-btn" @click="showWithdrawModal">
            <el-icon>
              <SwitchButton />
            </el-icon> 提现
          </a>
        </div>
      </div>

      <!-- 成就卡片 -->
      <div class="achievements-card">
        <div class="card-header">
          <h3 class="card-title">我的成就</h3>
          <router-link to="/achievements" class="card-link">查看全部</router-link>
        </div>

        <!-- 成就概览 -->
        <div class="achievement-overview">
          <div class="stats-item">
            <div class="stats-value">{{ completedAchievements.length }}/{{ totalAchievements }}</div>
            <div class="stats-label">已解锁成就</div>
          </div>
          <div class="stats-item">
            <div class="stats-value achievement-coins">{{ totalRewards }}</div>
            <div class="stats-label">累计奖励技能币</div>
          </div>
        </div>

        <!-- 加载指示器 -->
        <div v-if="achievementsLoading" class="achievements-loading">
          <el-skeleton :rows="3" animated />
        </div>

        <!-- 成就列表 -->
        <div v-else-if="completedAchievements.length > 0" class="achievements-list">
          <div v-for="achievement in completedAchievements.slice(0, 5)" :key="achievement.id" class="achievement-item">
            <div class="achievement-icon">
              <el-image v-if="achievement.iconUrl" :src="achievement.iconUrl" fit="contain"></el-image>
              <el-icon v-else>
                <Star />
              </el-icon>
            </div>
            <div class="achievement-name">{{ achievement.achievementName }}</div>
            <div class="achievement-progress">已完成</div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-else class="achievements-empty">
          <el-empty description="暂无已完成成就" />
        </div>

        <!-- 查看排行榜按钮 -->
        <div class="leaderboard-btn-container">
          <router-link to="/leaderboard">
            <el-button class="btn-outline leaderboard-btn">
              <el-icon>
                <Trophy />
              </el-icon> 查看技能排行榜
            </el-button>
          </router-link>
        </div>
      </div>

      <!-- 技能标签页 -->
      <el-tabs v-model="activeTab" class="skills-tabs">
        <el-tab-pane label="我能教" name="teach">
          <div class="skill-list">
            <div v-for="skill in teachSkills" :key="skill.id" class="skill-item">
              <div class="skill-header">
                <span class="skill-type type-teach">我能教</span>
                <span class="skill-status">进行中</span>
              </div>
              <h4 class="skill-title">{{ skill.title }}</h4>
              <p class="skill-description">{{ skill.description }}</p>
              <div class="skill-footer">
                <div class="skill-price">{{ skill.price }}</div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="想学习" name="learn">
          <div class="skill-list">
            <div v-for="skill in learnSkills" :key="skill.id" class="skill-item">
              <div class="skill-header">
                <span class="skill-type type-learn">想学习</span>
                <span class="skill-status">进行中</span>
              </div>
              <h4 class="skill-title">{{ skill.title }}</h4>
              <p class="skill-description">{{ skill.description }}</p>
              <div class="skill-footer">
                <div class="skill-price">{{ skill.price }}</div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="历史记录" name="history">
          <div class="skill-list">
            <div v-for="skill in historySkills" :key="skill.id" class="skill-item">
              <div class="skill-header">
                <span :class="['skill-type', skill.type === 'teach' ? 'type-teach' : 'type-learn']">
                  {{ skill.type === 'teach' ? '我能教' : '想学习' }}
                </span>
                <span class="skill-status">进行中</span>
              </div>
              <h4 class="skill-title">{{ skill.title }}</h4>
              <p class="skill-description">{{ skill.description }}</p>
              <div class="skill-footer">
                <div class="skill-price">{{ skill.price }}</div>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!-- 充值模态框 -->
    <el-dialog v-model="rechargeModalVisible" title="充值技能币" width="400px">
      <div class="recharge-form">
        <div class="form-group">
          <label class="form-label">选择充值金额</label>
          <div class="amount-options">
            <div v-for="amount in [50, 100, 200, 500]" :key="amount"
              :class="['amount-option', rechargeAmount === amount ? 'selected' : '']" @click="rechargeAmount = amount">
              {{ amount }}
            </div>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">充值金额</label>
          <el-input-number v-model="rechargeAmount" :min="1" :max="10000" class="form-input" />
        </div>
        <div class="form-group">
          <label class="form-label">支付方式</label>
          <div class="payment-methods">
            <div v-for="(method, index) in paymentMethods" :key="index"
              :class="['payment-method', selectedPaymentMethod === index ? 'selected' : '']"
              @click="selectedPaymentMethod = index">
              <div class="payment-method-icon">
                <el-icon>
                  <component :is="method.icon" />
                </el-icon>
              </div>
              <div class="payment-method-name">{{ method.name }}</div>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="rechargeModalVisible = false">取消</el-button>
          <el-button type="primary" @click="handleRecharge">确认充值</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 提现模态框 -->
    <el-dialog v-model="withdrawModalVisible" title="提现技能币" width="400px">
      <div class="withdraw-form">
        <div class="form-group">
          <label class="form-label">提现金额</label>
          <el-input-number v-model="withdrawAmount" :min="1" :max="skillCoinBalance" class="form-input" />
        </div>
        <div class="form-group">
          <label class="form-label">提现方式</label>
          <div class="payment-methods">
            <div v-for="(method, index) in paymentMethods" :key="index"
              :class="['payment-method', selectedWithdrawMethod === index ? 'selected' : '']"
              @click="selectedWithdrawMethod = index">
              <div class="payment-method-icon">
                <el-icon>
                  <component :is="method.icon" />
                </el-icon>
              </div>
              <div class="payment-method-name">{{ method.name }}</div>
            </div>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">收款账号</label>
          <el-input v-model="withdrawAccount" placeholder="输入收款账号" />
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="withdrawModalVisible = false">取消</el-button>
          <el-button type="warning" @click="handleWithdraw">确认提现</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import {
  Wallet, Plus, SwitchButton, Star, Trophy
} from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { getCurrentUserRank } from '../api/leaderboard'
import { getNavbarInfo } from '../api/auth'
import { getMyTeachingCourses, getMyLearningCourses } from '../api/course'
import { achievementApi } from '../api/achievement'
import type { UserAchievement } from '../api/achievement'

// 定义扩展的课程类型
interface ExtendedCourse {
  id: string
  courseName: string
  imageUrl: string
  description: string
  skillcoinPrice: number
  status: number
  createTime: string
  updateTime: string
  type: 'teach' | 'learn'
  title: string
  price: string
}

defineOptions({
  name: 'ProfilePage'
})

const router = useRouter()
const userStore = useUserStore()

// 技能币余额
const skillCoinBalance = ref(0)
// 个人信息
const userInfo = ref({
  name: '',
  bio: '',
  teachCount: 0,
  learnCount: 0,
  avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png' // 默认头像
})

// 技能标签页
const activeTab = ref('teach')

// 我能教的技能
const teachSkills = ref<ExtendedCourse[]>([])

// 想学习的技能
const learnSkills = ref<ExtendedCourse[]>([])

// 历史记录
const historySkills = ref<ExtendedCourse[]>([])

// 添加成就相关的数据
const achievements = ref<UserAchievement[]>([])
const completedAchievements = ref<UserAchievement[]>([])
const totalAchievements = ref(0)
const totalRewards = ref(0)
const achievementsLoading = ref(false)

// 用于存储请求控制器，以便在组件卸载时取消请求
const abortController = new AbortController()

// 组件卸载时清理资源
onUnmounted(() => {
  // 取消所有未完成的请求
  abortController.abort()
})

// 组件挂载时获取用户数据
onMounted(() => {
  fetchUserData()
  loadCourses()
  fetchUserAchievements() // 添加获取成就数据的调用
})

// 加载课程数据
const loadCourses = async () => {
  try {
    // 并行获取教学和学习课程
    const [teaching, learning] = await Promise.all([
      getMyTeachingCourses(),
      getMyLearningCourses()
    ])

    // 更新教学课程列表
    teachSkills.value = teaching.map(course => ({
      ...course,
      title: course.courseName,
      price: `${course.skillcoinPrice}技能币`,
      type: 'teach' as const
    })) as ExtendedCourse[]

    // 更新学习课程列表
    learnSkills.value = learning.map(course => ({
      ...course,
      title: course.courseName,
      price: `${course.skillcoinPrice}技能币`,
      type: 'learn' as const
    })) as ExtendedCourse[]

    // 更新历史记录（这里我们取两个列表中状态为已结束的课程）
    const teachingHistory = teaching
      .filter(course => course.status !== 1)
      .map(course => ({
        ...course,
        type: 'teach' as const,
        title: course.courseName,
        price: `${course.skillcoinPrice}技能币`
      })) as ExtendedCourse[]

    const learningHistory = learning
      .filter(course => course.status !== 1)
      .map(course => ({
        ...course,
        type: 'learn' as const,
        title: course.courseName,
        price: `${course.skillcoinPrice}技能币`
      })) as ExtendedCourse[]

    historySkills.value = [...teachingHistory, ...learningHistory]

  } catch (error) {
    console.error('获取课程数据失败:', error)
    ElMessage.error('获取课程数据失败')
  }
}

// 充值相关
const rechargeModalVisible = ref(false)
const rechargeAmount = ref(100)
const selectedPaymentMethod = ref(0)

// 提现相关
const withdrawModalVisible = ref(false)
const withdrawAmount = ref(50)
const selectedWithdrawMethod = ref(0)
const withdrawAccount = ref('')

// 支付方式
const paymentMethods = [
  { name: '支付宝', icon: 'Wallet' },
  { name: '微信支付', icon: 'Wallet' },
  { name: '银行卡', icon: 'CreditCard' }
]

// 显示充值模态框
const showRechargeModal = () => {
  rechargeModalVisible.value = true
}

// 显示提现模态框
const showWithdrawModal = () => {
  withdrawModalVisible.value = true
}

// 处理充值
const handleRecharge = () => {
  if (!rechargeAmount.value || rechargeAmount.value <= 0) {
    ElMessage.error('请输入有效的充值金额')
    return
  }

  // 模拟充值操作
  console.log(`充值${rechargeAmount.value}技能币，支付方式：${paymentMethods[selectedPaymentMethod.value].name}`)

  // 更新余额
  skillCoinBalance.value += rechargeAmount.value

  // 关闭弹窗
  rechargeModalVisible.value = false

  // 显示成功消息
  ElMessage.success(`充值成功！您已成功充值${rechargeAmount.value}技能币，当前余额：${skillCoinBalance.value}技能币`)
}

// 处理提现
const handleWithdraw = () => {
  if (!withdrawAmount.value || withdrawAmount.value <= 0) {
    ElMessage.error('请输入有效的提现金额')
    return
  }

  if (!withdrawAccount.value) {
    ElMessage.error('请输入收款账号')
    return
  }

  if (withdrawAmount.value > skillCoinBalance.value) {
    ElMessage.error('提现金额不能大于当前余额')
    return
  }

  // 模拟提现操作
  console.log(`提现${withdrawAmount.value}技能币，提现方式：${paymentMethods[selectedWithdrawMethod.value].name}，收款账号：${withdrawAccount.value}`)

  // 更新余额
  skillCoinBalance.value -= withdrawAmount.value

  // 关闭弹窗
  withdrawModalVisible.value = false

  // 显示成功消息
  ElMessage.success(`提现申请已提交！您已申请提现${withdrawAmount.value}技能币到${paymentMethods[selectedWithdrawMethod.value].name}账户，当前余额：${skillCoinBalance.value}技能币`)
}

// 显示退出确认弹窗
const showLogoutConfirm = () => {
  ElMessageBox.confirm('确定要退出登录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    logout();
  }).catch(() => {
    // 用户取消操作
  });
}

// 退出登录
const logout = () => {
  // 使用Pinia中的logout方法清除用户状态和Cookie中的token
  userStore.logout();

  // 显示成功消息
  ElMessage.success('已成功退出登录');

  // 跳转到登录页
  router.push('/login');
}

// 异步获取用户数据的函数
const fetchUserData = async () => {
  try {
    // 同时获取排行榜信息和导航栏信息
    const rankInfoPromise = getCurrentUserRank()
    const navbarInfoPromise = getNavbarInfo()

    // 等待所有请求完成
    const [rankInfoResult, navbarInfoResult] = await Promise.all([
      rankInfoPromise.catch(error => {
        console.error('获取排行榜信息失败:', error)
        return null
      }),
      navbarInfoPromise.catch(error => {
        console.error('获取导航栏信息失败:', error)
        return null
      })
    ])

    // 处理排行榜信息
    if (rankInfoResult) {
      // 从排行榜中获取技能币余额
      if (rankInfoResult.skillRank && rankInfoResult.skillRank.value !== undefined) {
        skillCoinBalance.value = Number(rankInfoResult.skillRank.value) || 0
      }

      // 从排行榜中获取已教课程数量
      if (rankInfoResult.teachRank && rankInfoResult.teachRank.value !== undefined) {
        userInfo.value.teachCount = Number(rankInfoResult.teachRank.value) || 0
      }

      // 从排行榜中获取已学课程数量
      if (rankInfoResult.learnRank && rankInfoResult.learnRank.value !== undefined) {
        userInfo.value.learnCount = Number(rankInfoResult.learnRank.value) || 0
      }
    }

    // 处理导航栏信息
    if (navbarInfoResult) {
      if (navbarInfoResult.skillCoinBalance !== undefined) {
        skillCoinBalance.value = navbarInfoResult.skillCoinBalance
      }

      // 更新用户其他信息
      if (navbarInfoResult.username) {
        userInfo.value.name = navbarInfoResult.username
      }

      if (navbarInfoResult.avatar) {
        userInfo.value.avatar = navbarInfoResult.avatar
      }

      // 获取用户简介
      if (navbarInfoResult.bio) {
        userInfo.value.bio = navbarInfoResult.bio
      }
    }

    console.log('用户信息加载完成')
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
}

// 获取用户成就数据
const fetchUserAchievements = async () => {
  achievementsLoading.value = true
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

    // 保存所有成就
    achievements.value = userAchievementsData

    // 获取已完成的成就
    completedAchievements.value = userAchievementsData.filter(achievement => achievement.isCompleted === 1)

    // 计算总成就数和累计奖励
    totalAchievements.value = userAchievementsData.length
    totalRewards.value = completedAchievements.value.reduce((total, achievement) => {
      return total + achievement.skillcoinReward
    }, 0)

    console.log('转换后的用户成就数据:', userAchievementsData)
  } catch (error) {
    console.error('获取成就数据失败:', error)
    ElMessage.error('获取成就数据失败，请稍后重试')
  } finally {
    achievementsLoading.value = false
  }
}
</script>

<style scoped>
.profile-page {
  padding: 20px 0;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 个人信息卡片 */
.profile-header {
  background-color: white;
  border-radius: 10px;
  padding: 40px;
  margin-top: 60px;
  margin-bottom: 30px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #4a6bff;
  background-color: #f5f7fa;
}

/* 确保头像填满容器 */
.profile-avatar :deep(.el-avatar) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-info {
  flex: 1;
  min-width: 250px;
}

.profile-name {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
}

.profile-bio {
  color: #666;
  margin-bottom: 15px;
  line-height: 1.5;
}

.profile-stats {
  display: flex;
  gap: 20px;
  margin-top: 15px;
}

.stat-item {
  text-align: center;
  min-width: 80px;
}

.stat-value {
  font-size: 20px;
  font-weight: bold;
  color: #4a6bff;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.profile-actions {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.btn-primary {
  background-color: #4a6bff;
  border-color: #4a6bff;
}

.btn-outline {
  color: #4a6bff;
  border-color: #4a6bff;
  background-color: transparent;
}

.btn-outline:hover {
  background-color: #f0f3ff;
  color: #4a6bff;
}

/* 技能币卡片 */
.skill-coin-card {
  background: linear-gradient(135deg, #ff6b4a, #ff8f6c);
  border-radius: 10px;
  padding: 20px;
  color: white;
  box-shadow: 0 3px 15px rgba(255, 107, 74, 0.3);
  margin-bottom: 20px;
}

.coin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.coin-title {
  font-size: 18px;
  font-weight: 500;
}

.coin-balance {
  font-size: 28px;
  font-weight: bold;
}

.coin-actions {
  display: flex;
  gap: 10px;
}

.coin-btn {
  flex: 1;
  padding: 10px;
  border-radius: 5px;
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  text-align: center;
  cursor: pointer;
  transition: background-color 0.3s;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.coin-btn:hover {
  background-color: rgba(255, 255, 255, 0.3);
}

/* 成就卡片 */
.achievements-card {
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.card-link {
  color: #4a6bff;
  text-decoration: none;
  font-size: 14px;
}

.achievement-overview {
  display: flex;
  justify-content: space-around;
  text-align: center;
  margin: 15px 0 20px;
}

.stats-value {
  font-size: 24px;
  font-weight: bold;
  color: #4a6bff;
}

.achievement-coins {
  color: #ff6b4a;
}

.stats-label {
  font-size: 14px;
  color: #666;
}

.achievements-list {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.achievement-item {
  width: 100px;
  text-align: center;
}

.achievement-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 10px;
  background-color: #f0f3ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4a6bff;
  font-size: 24px;
}

.achievement-name {
  font-size: 14px;
  color: #333;
  margin-bottom: 5px;
}

.achievement-progress {
  font-size: 12px;
  color: #666;
}

.leaderboard-btn-container {
  text-align: center;
  margin-top: 20px;
}

.leaderboard-btn {
  width: 100%;
}

/* 技能标签页 */
.skills-tabs {
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
}

:deep(.el-tabs__header) {
  margin-bottom: 0;
}

:deep(.el-tabs__nav) {
  width: 100%;
}

:deep(.el-tabs__item) {
  flex: 1;
  text-align: center;
  font-size: 16px;
}

:deep(.el-tabs__content) {
  padding: 20px;
}

/* 技能列表 */
.skill-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.skill-item {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 15px;
  transition: all 0.3s;
  cursor: pointer;
}

.skill-item:hover {
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transform: translateY(-3px);
}

.skill-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.skill-type {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 15px;
  font-size: 12px;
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
  font-size: 12px;
  color: #999;
}

.skill-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
}

.skill-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.skill-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}

.skill-price {
  color: #ff6b4a;
  font-weight: bold;
}

/* 充值和提现模态框样式 */
.amount-options {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.amount-option {
  flex: 1;
  text-align: center;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;
}

.amount-option.selected {
  background-color: #f0f3ff;
  border-color: #4a6bff;
  color: #4a6bff;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

.payment-methods {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.payment-method {
  flex: 1;
  min-width: 100px;
  border: 1px solid #ddd;
  border-radius: 5px;
  padding: 10px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.payment-method.selected {
  background-color: #f0f3ff;
  border-color: #4a6bff;
  color: #4a6bff;
}

.payment-method-icon {
  font-size: 24px;
  margin-bottom: 5px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .profile-page {
    margin-top: 70px;
  }

  .profile-header {
    padding: 20px;
  }

  .profile-avatar {
    width: 80px;
    height: 80px;
  }

  .profile-name {
    font-size: 20px;
  }

  .skill-list {
    grid-template-columns: 1fr;
  }
}
</style>