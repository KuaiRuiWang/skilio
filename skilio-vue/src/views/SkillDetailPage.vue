<template>
  <div class="main-content">
    <div class="container">
      <!-- 面包屑导航 -->
      <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/discover' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>
          {{ skill.courseName || '技能详情' }}
        </el-breadcrumb-item>
      </el-breadcrumb>

      <!-- 技能详情卡片 -->
      <el-card class="skill-detail-card" :body-style="{ padding: '0px' }">
        <!-- 技能图片 -->
        <div class="skill-image">
          <el-image :src="skill.imageUrl" fit="cover" />
          <div :class="['skill-type-badge', skill.type === 1 ? 'teach-badge' : 'learn-badge']">
            {{ skill.type === 1 ? '我能教' : '想学习' }}
          </div>
        </div>

        <!-- 基本信息区 -->
        <div class="skill-info">
          <h1 class="skill-courseName">{{ skill.courseName }}</h1>
          <div class="skill-skillcoinPrice">
            {{ skill.skillcoinPrice }} <small>技能币</small>
          </div>
        </div>

        <!-- 技能详细描述 -->
        <div class="skill-description">
          <h3 class="section-courseName">
            <el-icon>
              <Document />
            </el-icon> 技能课程描述
          </h3>
          <div class="description-text" v-html="skill.description"></div>
        </div>

        <!-- 用户信息 -->
        <div class="user-info">
          <el-avatar :size="80" :src="skill.avatarUrl" class="user-avatarUrl" />
          <div class="user-details">
            <h3 class="user-name">{{ skill.username }}</h3>
            <p class="user-bio">{{ skill.bio }}</p>
          </div>
          <div class="user-actions">
            <el-button type="primary" size="large" class="action-btn" @click="goToBooking">
              {{ skill.type === 1 ? '想学习' : '我能教' }}
            </el-button>
            <el-button size="large" class="action-btn" @click="viewProfile">查看主页</el-button>
            <el-button type="success" size="large" class="action-btn" @click="goToMessages">去联系</el-button>
          </div>
        </div>
      </el-card>

      <!-- 相关技能推荐 -->
      <div class="related-skills">
        <div class="section-header">
          <h3>技能推荐</h3>
        </div>
        <div class="skill-cards">
          <SkillCard v-for="course in relatedSkills" :key="course.id" :skill="{
            id: String(course.id),
            type: course.type,
            title: course.courseName,
            description: course.description || '',
            imageUrl: course.imageUrl || '',
            price: course.skillcoinPrice,
            userName: course.userName,
            userAvatar: course.userAvatar
          }" route-prefix="/discover" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SkillCard from '../components/SkillCard.vue'
import { Document } from '@element-plus/icons-vue'
import type { SkillDetails, CourseWithUser } from '../api/course'
import { getSkillDetails, getRelatedSkillsByType } from '../api/course'
import { getChatSessionByUserId } from '../api/chat'
import { ElMessage } from 'element-plus'
import { useUserStore } from '../stores/user'

const initialSkill: SkillDetails = {
  id: '',
  type: 0,
  courseName: '',
  imageUrl: '',
  skillcoinPrice: 0,
  description: '',
  userId: 0,
  username: '',
  avatarUrl: '',
  bio: ''
};

defineOptions({
  name: 'SkillDetailPage'
})

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

// 技能详情数据
const skill = ref(initialSkill)
// 相关技能推荐数据
const relatedSkills = ref<CourseWithUser[]>([])

// 查看教师主页
const viewProfile = () => {
  router.push(`/user/${skill.value.userId}`)
}

// 跳转到预约页面，根据课程类型决定行为
const goToBooking = () => {
  // 获取当前课程类型
  const courseType = skill.value.type

  router.push({
    path: '/booking',
    query: {
      id: skill.value.id,
      courseName: encodeURIComponent(skill.value.courseName),
      actionType: courseType === 1 ? 'learn' : 'teach' // 添加动作类型
    }
  })
}

// 跳转到消息页面并创建与课程负责人的聊天会话
const goToMessages = async () => {
  // 检查用户是否已登录
  if (!userStore.token) {
    ElMessage.warning('请先登录后再联系')
    router.push('/login?redirect=' + encodeURIComponent(route.fullPath))
    return
  }

  try {
    // 确保用户信息已加载
    if (!userStore.user || !userStore.user.id) {
      await userStore.ensureUserInfo()
    }

    // 如果仍然无法获取用户信息，可能是token有效但用户信息获取失败
    if (!userStore.user || !userStore.user.id) {
      ElMessage.warning('无法获取用户信息，请重新登录')
      router.push('/login?redirect=' + encodeURIComponent(route.fullPath))
      return
    }

    // 显示加载中提示
    const loadingMessage = ElMessage({
      message: '正在创建聊天会话...',
      type: 'info',
      duration: 0
    })

    // 获取课程负责人的用户ID
    const targetUserId = String(skill.value.userId)

    // 获取当前用户ID
    const currentUserId = String(userStore.user.id)

    // 创建或获取与课程负责人的聊天会话
    await getChatSessionByUserId(targetUserId, currentUserId)

    // 关闭加载提示
    loadingMessage.close()

    // 显示成功提示
    ElMessage.success('已成功创建聊天会话')

    // 跳转到消息页面，并传递目标用户ID作为查询参数
    router.push({
      path: '/messages',
      query: { targetUserId }
    })
  } catch (error) {
    console.error('创建聊天会话失败:', error)
    ElMessage.error('创建聊天会话失败，请稍后再试')
  }
}

// 加载技能详情的函数
const loadSkillDetails = async (skillId: string) => {
  try {
    console.log('开始加载技能详情, ID:', skillId)

    // 调用接口获取技能详情
    const details = await getSkillDetails(skillId)

    // 更新技能数据
    skill.value = details

    console.log('技能详情获取成功:', details)

    // 从技能详情中获取 type
    const type = skill.value.type

    // 调用获取相关技能推荐的 API
    const related = await getRelatedSkillsByType(type)

    // 更新相关技能推荐数据
    relatedSkills.value = related

    console.log('相关技能推荐获取成功:', related)
  } catch (error) {
    console.error('获取数据失败:', error)
    // 这里可以添加错误处理逻辑，比如显示错误提示
  }
}

// 监听路由参数变化，实现同一组件内的导航刷新
watch(
  () => route.params.id,
  (newId) => {
    console.log('路由参数发生变化:', newId)
    if (newId) {
      // 直接传递字符串ID，不进行Number()转换
      loadSkillDetails(newId as string)
    }
  }
)

onMounted(async () => {
  // 从路由参数中获取技能ID，作为字符串保留原始格式
  const skillId = route.params.id as string
  console.log('组件挂载，当前路由参数:', route.params)
  console.log('尝试获取技能ID:', skillId)

  // 加载技能详情
  await loadSkillDetails(skillId)
})
</script>

<style scoped>
/* 主内容区 */
.main-content {
  margin-top: 80px;
  padding-bottom: 50px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

/* 面包屑导航 */
.breadcrumb {
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
}

/* 技能详情卡片 */
.skill-detail-card {
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 20px;
}

/* 技能图片 */
.skill-image {
  height: 620px;
  background-color: #eee;
  position: relative;
}

.skill-image .el-image {
  width: 100%;
  height: 100%;
}

.skill-type-badge {
  position: absolute;
  top: 20px;
  left: 20px;
  padding: 6px 15px;
  border-radius: 20px;
  font-weight: 500;
  font-size: 14px;
}

.teach-badge {
  background-color: rgba(24, 144, 255, 0.9);
  color: white;
}

.learn-badge {
  background-color: rgba(82, 196, 26, 0.9);
  color: white;
}

/* 基本信息区 */
.skill-info {
  padding: 25px;
  border-bottom: 1px solid #f0f0f0;
}

.skill-courseName {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #333;
}

.skill-skillcoinPrice {
  font-size: 24px;
  color: #ff6b4a;
  font-weight: bold;
  margin-bottom: 20px;
}

.skill-skillcoinPrice small {
  font-size: 16px;
  font-weight: normal;
}

/* 技能详细描述 */
.skill-description {
  padding: 25px;
  border-bottom: 1px solid #f0f0f0;
}

.section-courseName {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
}

.section-courseName .el-icon {
  margin-right: 8px;
  color: #4a6bff;
}

.description-text {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

/* 用户信息 - 修复类名缺失问题 */
.user-info {
  padding: 25px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.user-avatarUrl {
  width: 80px;
  height: 80px;
}

.user-details {
  flex: 1;
  min-width: 200px;
}

.user-name {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
}

.user-bio {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.user-actions {
  display: flex;
  flex-direction: row;
  gap: 15px;
  margin-left: auto;
}

.action-btn {
  min-width: 120px;
  font-size: 15px;
  border-radius: 8px;
  padding: 12px 24px;
  height: auto;
  transition: all 0.3s ease;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* 相关技能推荐 */
.related-skills {
  margin-top: 30px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h3 {
  font-size: 20px;
  font-weight: 600;
}

.skill-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    margin-top: 70px;
  }

  .container {
    padding: 0 10px;
  }

  .skill-image {
    height: 200px;
  }

  .skill-courseName {
    font-size: 20px;
  }

  .skill-skillcoinPrice {
    font-size: 20px;
  }

  .skill-cards {
    grid-template-columns: 1fr;
  }

  .user-info {
    flex-direction: column;
    text-align: center;
  }

  .user-details {
    width: 100%;
    text-align: center;
  }

  .user-actions {
    width: 100%;
    margin-top: 15px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .action-btn {
    flex: 1;
    min-width: 140px;
    max-width: 200px;
    font-size: 14px;
    padding: 10px 20px;
  }
}

@media (max-width: 480px) {
  .user-actions {
    flex-direction: column;
    width: 100%;
  }

  .action-btn {
    max-width: 100%;
    width: 100%;
  }
}
</style>