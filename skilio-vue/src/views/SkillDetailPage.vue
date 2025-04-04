<template>
  <div class="main-content">
    <div class="container">
      <!-- 面包屑导航 -->
      <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/discover' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/discover', query: { category: skill.category } }">{{
          getCategoryLabel(skill.category) }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ skill.title }}</el-breadcrumb-item>
      </el-breadcrumb>

      <!-- 技能详情卡片 -->
      <el-card class="skill-detail-card" :body-style="{ padding: '0px' }">
        <!-- 技能图片 -->
        <div class="skill-image">
          <el-image :src="skill.imageUrl" fit="cover" />
          <div :class="['skill-type-badge', skill.type === 'teach' ? 'teach-badge' : 'learn-badge']">
            {{ skill.type === 'teach' ? '我能教' : '想学习' }}
          </div>
        </div>

        <!-- 基本信息区 -->
        <div class="skill-info">
          <h1 class="skill-title">{{ skill.title }}</h1>
          <div class="skill-price">
            {{ skill.price }} <small>技能币</small>
          </div>
        </div>

        <!-- 技能详细描述 -->
        <div class="skill-description">
          <h3 class="section-title">
            <el-icon>
              <Document />
            </el-icon> 技能课程描述
          </h3>
          <div class="description-text" v-html="skill.description"></div>
          <div class="description-text" v-html="skill.experience"></div>
        </div>

        <!-- 教师信息 -->
        <div class="teacher-info">
          <el-avatar :size="80" :src="skill.teacher.avatar" class="teacher-avatar" />
          <div class="teacher-details">
            <h3 class="teacher-name">{{ skill.teacher.name }}</h3>
            <p class="teacher-bio">{{ skill.teacher.bio }}</p>
          </div>
          <div class="teacher-actions">
            <el-button type="primary" size="large" class="action-btn" @click="goToBooking">立即学习</el-button>
            <el-button size="large" class="action-btn" @click="viewTeacherProfile">查看主页</el-button>
          </div>
        </div>
      </el-card>

      <!-- 相关技能推荐 -->
      <div class="related-skills">
        <div class="section-header">
          <h3>相关技能推荐</h3>
        </div>
        <div class="skill-cards">
          <SkillCard v-for="relatedSkill in relatedSkills" :key="relatedSkill.id" :skill="relatedSkill" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SkillCard from '../components/SkillCard.vue'
import {
  Document,
} from '@element-plus/icons-vue'

defineOptions({
  name: 'SkillDetailPage'
})

// Define the skill interface locally
interface RelatedSkill {
  id: number
  type: 'teach' | 'learn'
  title: string
  description: string
  imageUrl: string
  userName: string
  userAvatar: string
  price: number
}

const route = useRoute()
const router = useRouter()

// 技能分类
const categories = [
  { value: 'programming', label: '编程开发' },
  { value: 'design', label: '设计创意' },
  { value: 'language', label: '语言学习' },
  { value: 'music', label: '音乐艺术' },
  { value: 'sports', label: '运动健身' },
  { value: 'career', label: '职场技能' },
  { value: 'life', label: '生活技巧' }
]

// 获取分类标签
const getCategoryLabel = (value: string) => {
  const category = categories.find(c => c.value === value)
  return category ? category.label : '未分类'
}

// 技能详情数据
const skill = reactive({
  id: 1,
  type: 'teach',
  title: 'Vue.js前端开发入门到精通',
  category: 'programming',
  imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
  availableTimes: ['工作日晚上', '周末全天'],
  interestedCount: 5,
  teacherCount: 3,
  price: 20,
  tags: ['前端开发', 'Vue.js', 'JavaScript', '组件化开发', '零基础入门'],
  description: `
    <p>欢迎来到Vue.js前端开发课程！这门课程专为零基础或者有一些前端基础的学习者设计，将从基础概念开始，带你一步步掌握Vue.js的核心知识点和实战技能。</p>
    <br>
    <p>课程内容包括但不限于：</p>
    <br>
    <ul style="padding-left: 20px;">
      <li>Vue.js基础概念和安装配置</li>
      <li>Vue组件的创建和使用</li>
      <li>Vue Router路由管理</li>
      <li>Vuex状态管理</li>
      <li>Vue CLI项目脚手架</li>
      <li>实战项目：从设计到部署的全流程</li>
    </ul>
    <br>
    <p>通过这门课程，你将能够独立开发Vue.js前端应用，并且具备阅读和理解Vue相关文档和代码的能力。适合想要进入前端开发领域或者提升前端技能的学习者。</p>
  `,
  experience: `
    <p>我是一名拥有3年前端开发经验的工程师，目前在一家科技公司担任前端开发工程师。我专注于Vue.js生态系统，有丰富的项目经验，包括大型电商平台、内容管理系统和数据可视化应用等。</p>
    <br>
    <p>我有近2年的教学经验，曾指导多名零基础学员成功入门前端开发并找到工作。我擅长将复杂的概念简化，通过实际案例帮助学员快速理解和应用。</p>
  `,
  teacher: {
    id: 42,
    name: '张开发',
    bio: '热爱分享技术，专注前端开发3年',
    avatar: 'https://randomuser.me/api/portraits/men/42.jpg'
  }
})

// 相关技能推荐
const relatedSkills: RelatedSkill[] = [
  {
    id: 10,
    type: 'teach',
    title: 'JavaScript全栈开发实战',
    description: '从前端到后端的全栈JavaScript开发，包括Node.js、Express和MongoDB等技术栈。',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '李全栈',
    userAvatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    price: 25
  },
  {
    id: 11,
    type: 'teach',
    title: 'React前端开发进阶',
    description: 'React生态系统深度讲解，包括Hooks、Redux、React Router等进阶内容。',
    imageUrl: 'https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '张React',
    userAvatar: 'https://randomuser.me/api/portraits/women/45.jpg',
    price: 22
  },
  {
    id: 12,
    type: 'teach',
    title: '现代Web UI/UX设计基础',
    description: '学习现代Web界面设计原则和用户体验设计，掌握Figma等设计工具。',
    imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '刘设计',
    userAvatar: 'https://randomuser.me/api/portraits/women/30.jpg',
    price: 18
  }
]

// 查看教师主页
const viewTeacherProfile = () => {
  router.push(`/profile?userId=${skill.teacher.id}`)
}

// 跳转到预约页面
const goToBooking = () => {
  router.push({
    path: '/booking',
    query: {
      id: skill.id,
      title: encodeURIComponent(skill.title)
    }
  })
}

// 页面加载时从URL参数更新内容
onMounted(() => {
  const { id, type, title } = route.query

  if (id) {
    // 这里应该根据id从API获取技能详情
    // 模拟API调用，根据id更新skill对象
    const skillId = parseInt(id as string)

    // 根据id选择不同的图片
    const images = [
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80", // 编程
      "https://images.unsplash.com/photo-1549213783-8284d0336c4f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80", // 音乐
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80", // 英语
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80", // 数据
      "https://images.unsplash.com/photo-1551033406-611cf9a28f67?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80", // 摄影
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80", // 编程
      "https://images.unsplash.com/photo-1483058712412-4245e9b90334?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80", // 设计
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80", // 健身
    ]

    const imageIndex = (skillId - 1) % images.length
    skill.imageUrl = images[imageIndex]

    // 更新技能类型
    if (type) {
      skill.type = type as 'teach' | 'learn'
    }

    // 更新技能标题
    if (title) {
      skill.title = title as string
    }

    // 更新价格
    const prices = [20, 15, 25, 30, 10, 12, 18, 22]
    const priceIndex = (skillId - 1) % prices.length
    skill.price = prices[priceIndex]

    // 更新教师信息
    const teachers = [
      { id: 42, name: '张开发', bio: '热爱分享技术，专注前端开发3年', avatar: 'men/42' },
      { id: 45, name: '李全栈', bio: '全栈开发者，热衷技术创新', avatar: 'men/45' },
      { id: 30, name: '刘设计', bio: 'UI设计师，追求极致用户体验', avatar: 'women/30' },
      { id: 22, name: '王数据', bio: '数据分析专家，擅长数据可视化', avatar: 'men/22' },
      { id: 32, name: '赵摄影', bio: '专业摄影师，记录美好瞬间', avatar: 'men/32' }
    ]

    const teacherIndex = (skillId - 1) % teachers.length
    const teacher = teachers[teacherIndex]

    skill.teacher = {
      id: teacher.id,
      name: teacher.name,
      bio: teacher.bio,
      avatar: `https://randomuser.me/api/portraits/${teacher.avatar}.jpg`
    }
  }
})
</script>

<style scoped>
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
  height: 300px;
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

.skill-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #333;
}

.skill-price {
  font-size: 24px;
  color: #ff6b4a;
  font-weight: bold;
  margin-bottom: 20px;
}

.skill-price small {
  font-size: 16px;
  font-weight: normal;
}

/* 技能详细描述 */
.skill-description {
  padding: 25px;
  border-bottom: 1px solid #f0f0f0;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
}

.section-title .el-icon {
  margin-right: 8px;
  color: #4a6bff;
}

.description-text {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

/* 教师信息 */
.teacher-info {
  padding: 25px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.teacher-avatar {
  width: 80px;
  height: 80px;
}

.teacher-details {
  flex: 1;
  min-width: 200px;
}

.teacher-name {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
}

.teacher-bio {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.teacher-actions {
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
  .skill-image {
    height: 200px;
  }

  .skill-title {
    font-size: 20px;
  }

  .skill-price {
    font-size: 20px;
  }

  .skill-cards {
    grid-template-columns: 1fr;
  }

  .teacher-actions {
    width: 100%;
    margin-top: 10px;
    justify-content: center;
  }

  .action-btn {
    flex: 1;
    max-width: 200px;
  }
}
</style>