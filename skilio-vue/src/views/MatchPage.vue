<template>
  <div class="main-content">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1 class="page-title">为你找到的技能匹配</h1>
        <p class="page-description">根据你的技能需求和偏好，我们为你推荐了以下最佳匹配</p>
      </div>

      <!-- 匹配类型标签 -->
      <el-tabs v-model="activeTab" class="match-tabs">
        <el-tab-pane label="全部匹配" name="all"></el-tab-pane>
        <el-tab-pane label="我能教" name="teach"></el-tab-pane>
        <el-tab-pane label="想学习" name="learn"></el-tab-pane>
      </el-tabs>

      <!-- 筛选区域 -->
      <div class="filter-section">
        <div class="filter-header">
          <h3 class="filter-title">匹配筛选</h3>
          <el-button type="text" class="filter-reset" @click="resetFilters">重置筛选</el-button>
        </div>
        <div class="filter-options">
          <el-radio-group v-model="activeFilter" @change="applyFilter">
            <el-radio-button v-for="filter in filters" :key="filter.value" :label="filter.value">
              {{ filter.label }}
            </el-radio-button>
          </el-radio-group>
        </div>
      </div>

      <!-- 匹配结果内容 -->
      <div v-if="filteredMatches.length > 0" class="match-content">
        <div class="match-list">
          <div v-for="match in filteredMatches" :key="match.id" class="match-item" @click="viewMatchDetail(match)">
            <div :class="['match-banner', getMatchScoreClass(match.matchScore)]"></div>
            <div class="match-header">
              <div :class="['match-score', getMatchScoreTextClass(match.matchScore)]">
                <el-icon>
                  <Lightning />
                </el-icon> {{ match.matchScore }}% 匹配
              </div>
              <h3 class="match-skill">{{ match.skillTitle }}</h3>
              <div class="match-skill-tags">
                <span v-for="(tag, index) in match.tags" :key="index" class="match-tag">{{ tag }}</span>
              </div>
            </div>
            <div class="match-user">
              <el-avatar :size="50" :src="match.userAvatar" class="user-avatar"></el-avatar>
              <div class="user-info">
                <div class="user-name">{{ match.userName }}</div>
                <div class="user-bio">{{ match.userBio }}</div>
              </div>
            </div>
            <div class="match-footer">
              <span :class="['match-type', match.type === 'teach' ? 'type-teach' : 'type-learn']">
                {{ match.type === 'teach' ? '我能教' : '想学习' }}
              </span>
              <div class="match-actions">
                <el-button size="small" @click.stop="viewMatchDetail(match)">查看详情</el-button>
                <el-button size="small" type="primary" @click.stop="contactUser(match)">立即联系</el-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 没有匹配结果时的空状态 -->
      <div v-else class="empty-state">
        <el-icon class="empty-icon">
          <Search />
        </el-icon>
        <h3 class="empty-title">暂无匹配结果</h3>
        <p class="empty-description">试试调整筛选条件，或者发布更多技能需求吧</p>
        <el-button type="primary" @click="goToPublish">发布新技能</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Lightning, Search } from '@element-plus/icons-vue'

defineOptions({
  name: 'MatchPage'
})

const router = useRouter()
const activeTab = ref('all')
const activeFilter = ref('all')

// 筛选选项
const filters = [
  { label: '全部', value: 'all' },
  { label: '匹配度优先', value: 'match' },
  { label: '评分优先', value: 'rating' },
  { label: '价格低到高', value: 'price_asc' },
  { label: '价格高到低', value: 'price_desc' },
  { label: '线上课程', value: 'online' },
  { label: '线下面授', value: 'offline' }
]

// 匹配数据
const matches = ref([
  {
    id: 1,
    type: 'teach',
    skillTitle: 'Vue.js前端开发入门到精通',
    tags: ['前端开发', 'Vue.js', '零基础入门'],
    userName: '陈小明',
    userAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
    userBio: '计算机专业大二学生，对前端开发很感兴趣，希望能系统学习Vue.js框架',
    matchScore: 98,
    price: 20
  },
  {
    id: 2,
    type: 'teach',
    skillTitle: 'Vue.js前端开发入门到精通',
    tags: ['前端开发', 'Vue.js', '组件化开发'],
    userName: '王前端',
    userAvatar: 'https://randomuser.me/api/portraits/men/52.jpg',
    userBio: '已有HTML/CSS/JS基础，想深入学习Vue框架，希望能学习到项目实战经验',
    matchScore: 85,
    price: 25
  },
  {
    id: 3,
    type: 'teach',
    skillTitle: 'UI设计基础与实战',
    tags: ['UI设计', 'Figma', '界面设计'],
    userName: '李设计',
    userAvatar: 'https://randomuser.me/api/portraits/women/55.jpg',
    userBio: '产品经理，想学习基础UI设计知识，提升产品原型制作能力',
    matchScore: 70,
    price: 30
  },
  {
    id: 4,
    type: 'learn',
    skillTitle: '吉他弹唱入门',
    tags: ['吉他', '民谣', '弹唱'],
    userName: '吴老师',
    userAvatar: 'https://randomuser.me/api/portraits/men/88.jpg',
    userBio: '音乐学院毕业，有5年吉他教学经验，擅长从零基础教学',
    matchScore: 95,
    price: 15
  },
  {
    id: 5,
    type: 'learn',
    skillTitle: '摄影构图与后期',
    tags: ['摄影', '构图', 'Lightroom'],
    userName: '张摄影',
    userAvatar: 'https://randomuser.me/api/portraits/women/76.jpg',
    userBio: '专业摄影师，擅长人像和风景摄影，有丰富的教学经验',
    matchScore: 82,
    price: 40
  }
])

// 根据标签和筛选条件过滤匹配结果
const filteredMatches = computed(() => {
  let result = matches.value

  // 根据标签筛选
  if (activeTab.value !== 'all') {
    result = result.filter(match => match.type === activeTab.value)
  }

  // 根据筛选条件排序
  if (activeFilter.value === 'match') {
    result = [...result].sort((a, b) => b.matchScore - a.matchScore)
  } else if (activeFilter.value === 'price_asc') {
    result = [...result].sort((a, b) => a.price - b.price)
  } else if (activeFilter.value === 'price_desc') {
    result = [...result].sort((a, b) => b.price - a.price)
  } else if (activeFilter.value === 'offline') {
    // 模拟线下面授筛选（这里假设没有线下面授的匹配）
    result = []
  }

  return result
})

// 获取匹配分数对应的样式类
const getMatchScoreClass = (score: number) => {
  if (score >= 90) return 'high'
  if (score >= 80) return 'medium'
  return 'low'
}

// 获取匹配分数文字对应的样式类
const getMatchScoreTextClass = (score: number) => {
  if (score >= 90) return 'score-high'
  if (score >= 80) return 'score-medium'
  return 'score-low'
}

// 重置筛选条件
const resetFilters = () => {
  activeFilter.value = 'all'
}

// 应用筛选
const applyFilter = () => {
  // 筛选逻辑已在计算属性中实现
}

// 查看匹配详情
const viewMatchDetail = (match: any) => {
  router.push({
    path: `/skill/${match.id}`,
    query: {
      type: match.type,
      title: match.skillTitle
    }
  })
}

// 联系用户
const contactUser = (match: any) => {
  ElMessage.success(`即将联系 ${match.userName}`)
  // 实际应用中这里应该跳转到消息页面
}

// 跳转到发布页面
const goToPublish = () => {
  router.push('/publish')
}

onMounted(() => {
  // 可以在这里加载匹配数据
})
</script>

<style scoped>
/* 匹配页面标题 */
.page-header {
  background-color: #4a6bff;
  padding: 30px 0;
  color: white;
  margin-bottom: 30px;
  border-radius: 10px;
  text-align: center;
}

.page-title {
  font-size: 24px;
  margin-bottom: 10px;
}

.page-description {
  font-size: 16px;
  opacity: 0.9;
}

/* 匹配类型标签 */
.match-tabs {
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
}

/* 筛选区域 */
.filter-section {
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.filter-title {
  font-size: 16px;
  font-weight: 600;
}

.filter-reset {
  color: #4a6bff;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

:deep(.el-radio-button__inner) {
  border-radius: 20px;
  padding: 8px 15px;
  border: none;
  background-color: #eef1ff;
  color: #4a6bff;
}

:deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
  background-color: #4a6bff;
  color: white;
  box-shadow: none;
}

:deep(.el-radio-button:first-child .el-radio-button__inner) {
  border-radius: 20px;
}

:deep(.el-radio-button:last-child .el-radio-button__inner) {
  border-radius: 20px;
}

/* 匹配结果内容 */
.match-content {
  margin-bottom: 20px;
}

.match-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.match-item {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.match-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.match-banner {
  height: 8px;
  background: linear-gradient(to right, #4a6bff, #83a4ff);
}

.match-banner.high {
  background: linear-gradient(to right, #ff6b4a, #ffa04a);
}

.match-banner.medium {
  background: linear-gradient(to right, #4a6bff, #83a4ff);
}

.match-banner.low {
  background: linear-gradient(to right, #52c41a, #95de64);
}

.match-score {
  position: absolute;
  right: 15px;
  top: 15px;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 5px 10px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 14px;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 5px;
}

.score-high {
  color: #ff6b4a;
}

.score-medium {
  color: #4a6bff;
}

.score-low {
  color: #52c41a;
}

.match-header {
  padding: 15px;
  position: relative;
}

.match-skill {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #333;
}

.match-skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.match-tag {
  background-color: #f0f0f0;
  color: #666;
  padding: 3px 8px;
  border-radius: 15px;
  font-size: 12px;
}

.match-user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  border-top: 1px solid #f0f0f0;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.user-bio {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.match-footer {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  border-top: 1px solid #f0f0f0;
  align-items: center;
}

.match-type {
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

.match-actions {
  display: flex;
  gap: 10px;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 50px 20px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

.empty-icon {
  font-size: 60px;
  color: #ccc;
  margin-bottom: 20px;
}

.empty-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #333;
}

.empty-description {
  color: #666;
  margin-bottom: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .page-header {
    padding: 20px 0;
  }

  .page-title {
    font-size: 20px;
  }

  .match-list {
    grid-template-columns: 1fr;
  }
}
</style>