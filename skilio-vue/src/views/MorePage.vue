<template>
  <div class="more-page">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">技能探索</h1>
        <p class="page-subtitle">发现更多你感兴趣的技能和知识</p>
      </div>

      <!-- 筛选器 -->
      <div class="filters-section">
        <div class="filter-row">
          <div class="filter-label">类型：</div>
          <div class="filter-options">
            <span v-for="type in typeFilters" :key="type.value"
              :class="['filter-option', selectedType === type.value ? 'active' : '']"
              @click="selectedType = type.value">
              {{ type.label }}
            </span>
          </div>
        </div>

        <div class="filter-row">
          <div class="filter-label">分类：</div>
          <div class="filter-options">
            <span v-for="category in categoryFilters" :key="category.value"
              :class="['filter-option', selectedCategory === category.value ? 'active' : '']"
              @click="selectedCategory = category.value">
              {{ category.label }}
            </span>
          </div>
        </div>

        <div class="filter-row">
          <div class="filter-label">排序：</div>
          <div class="filter-options">
            <span v-for="sort in sortOptions" :key="sort.value"
              :class="['filter-option', selectedSort === sort.value ? 'active' : '']"
              @click="selectedSort = sort.value">
              {{ sort.label }}
            </span>
          </div>
        </div>

        <div class="filter-row advanced-filters">
          <el-checkbox v-model="onlyShowAvailable">只看可约</el-checkbox>
          <el-checkbox v-model="onlyShowVerified">只看认证用户</el-checkbox>

          <div class="price-filter">
            <span class="price-label">价格范围：</span>
            <el-slider v-model="priceRange" range :min="0" :max="100"
              :marks="{ 0: '0', 25: '25', 50: '50', 75: '75', 100: '100+' }" />
          </div>
        </div>
      </div>

      <!-- 技能卡片列表 -->
      <div class="skills-grid">
        <div v-for="(skill, index) in filteredSkills" :key="index" class="skill-card">
          <div class="skill-image">
            <img :src="skill.imageUrl" alt="技能图片" />
            <div class="skill-type" :class="skill.type === 'teach' ? 'type-teach' : 'type-learn'">
              {{ skill.type === 'teach' ? '可教' : '想学' }}
            </div>
          </div>
          <div class="skill-content">
            <h3 class="skill-title">{{ skill.title }}</h3>
            <p class="skill-description">{{ skill.description }}</p>
            <div class="skill-meta">
              <div class="skill-user">
                <el-avatar :size="24" :src="skill.userAvatar"></el-avatar>
                <span>{{ skill.userName }}</span>
              </div>
              <div class="skill-price">{{ skill.price }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination layout="prev, pager, next" :total="totalSkills" :page-size="pageSize" :current-page="currentPage"
          @current-change="handlePageChange" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({
  name: 'MorePage'
})

const route = useRoute()

// 筛选选项
const typeFilters = [
  { label: '全部', value: 'all' },
  { label: '可教', value: 'teach' },
  { label: '想学', value: 'learn' }
]

const categoryFilters = [
  { label: '全部', value: 'all' },
  { label: '编程开发', value: 'programming' },
  { label: '设计创意', value: 'design' },
  { label: '语言学习', value: 'language' },
  { label: '音乐艺术', value: 'music' },
  { label: '运动健身', value: 'sports' },
  { label: '职场技能', value: 'career' },
  { label: '生活技能', value: 'lifestyle' }
]

const sortOptions = [
  { label: '最新发布', value: 'newest' },
  { label: '评分最高', value: 'rating' },
  { label: '价格最低', value: 'price_asc' },
  { label: '价格最高', value: 'price_desc' },
  { label: '热门程度', value: 'popularity' }
]

// 根据URL参数设置默认筛选条件
const getInitialType = () => {
  const typeParam = route.query.type as string
  if (typeParam && ['all', 'teach', 'learn'].includes(typeParam)) {
    return typeParam
  }
  return 'all'
}

// 筛选条件
const selectedType = ref(getInitialType())
const selectedCategory = ref('all')
const selectedSort = ref('newest')
const onlyShowAvailable = ref(false)
const onlyShowVerified = ref(false)
const priceRange = ref([0, 100])
const currentPage = ref(1)
const pageSize = ref(12)

// 根据部分参数设置排序方式
onMounted(() => {
  const section = route.query.section as string

  if (section === 'recommended') {
    // 推荐部分默认按评分排序
    selectedSort.value = 'rating'
  } else if (section === 'popular') {
    // 热门部分默认按热门度排序
    selectedSort.value = 'popularity'
  }
})

// 模拟技能数据
const skillsData = [
  {
    id: 1,
    type: 'teach',
    title: 'Vue.js前端开发入门到精通',
    description: '3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。',
    imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '张开发',
    userAvatar: 'https://randomuser.me/api/portraits/men/42.jpg',
    price: '20币/小时',
    category: 'programming',
    rating: 4.8,
    isAvailable: true,
    isVerified: true,
    priceValue: 20
  },
  {
    id: 2,
    type: 'teach',
    title: '民谣吉他弹唱教学',
    description: '5年吉他教学经验，可教授基础指法、和弦转换、节奏型，一个月让你能够自弹自唱。',
    imageUrl: 'https://images.unsplash.com/photo-1549213783-8284d0336c4f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '李音乐',
    userAvatar: 'https://randomuser.me/api/portraits/women/42.jpg',
    price: '15币/小时',
    category: 'music',
    rating: 4.9,
    isAvailable: true,
    isVerified: true,
    priceValue: 15
  },
  {
    id: 3,
    type: 'learn',
    title: '商务英语口语提升',
    description: '即将进入外企工作，希望能提升商务英语口语能力，特别是会议发言和谈判技巧。',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '王职场',
    userAvatar: 'https://randomuser.me/api/portraits/women/22.jpg',
    price: '25币/小时',
    category: 'language',
    rating: 4.5,
    isAvailable: true,
    isVerified: false,
    priceValue: 25
  },
  {
    id: 4,
    type: 'teach',
    title: 'Python数据分析与可视化',
    description: '数据分析师，精通Pandas、Numpy、Matplotlib等库，可教授从数据清洗到可视化全流程。',
    imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '赵数据',
    userAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    price: '30币/小时',
    category: 'programming',
    rating: 4.7,
    isAvailable: false,
    isVerified: true,
    priceValue: 30
  },
  {
    id: 5,
    type: 'learn',
    title: '手机摄影入门技巧',
    description: '想学习如何用手机拍出好看的照片，包括构图、光线运用和后期修图等基础知识。',
    imageUrl: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '陈同学',
    userAvatar: 'https://randomuser.me/api/portraits/men/62.jpg',
    price: '10币/小时',
    category: 'design',
    rating: 4.2,
    isAvailable: true,
    isVerified: false,
    priceValue: 10
  },
  {
    id: 6,
    type: 'learn',
    title: 'Java后端开发基础',
    description: '计算机专业大二学生，想学习Java后端开发，希望能找到有实际项目经验的老师指导。',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '林同学',
    userAvatar: 'https://randomuser.me/api/portraits/women/62.jpg',
    price: '20币/小时',
    category: 'programming',
    rating: 4.3,
    isAvailable: true,
    isVerified: false,
    priceValue: 20
  },
  {
    id: 7,
    type: 'learn',
    title: '数字插画设计入门',
    description: '对插画设计很感兴趣，想学习Procreate或PS进行创作，希望能有系统的指导。',
    imageUrl: 'https://images.unsplash.com/photo-1483058712412-4245e9b90334?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '黄同学',
    userAvatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    price: '15币/小时',
    category: 'design',
    rating: 4.6,
    isAvailable: false,
    isVerified: false,
    priceValue: 15
  },
  {
    id: 8,
    type: 'learn',
    title: '居家健身计划指导',
    description: '想学习科学的居家健身方法，希望能有专业教练指导制定适合自己的健身计划。',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '刘同学',
    userAvatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    price: '25币/小时',
    category: 'sports',
    rating: 4.4,
    isAvailable: true,
    isVerified: false,
    priceValue: 25
  },
  {
    id: 9,
    type: 'teach',
    title: '初级会计实务培训',
    description: '注册会计师经验，可教授会计基础、做账报税实操，帮助零基础学员快速掌握会计技能。',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '周会计',
    userAvatar: 'https://randomuser.me/api/portraits/women/36.jpg',
    price: '35币/小时',
    category: 'career',
    rating: 4.9,
    isAvailable: true,
    isVerified: true,
    priceValue: 35
  },
  {
    id: 10,
    type: 'teach',
    title: '烘焙甜点制作教学',
    description: '专业烘焙师，可教授蛋糕、饼干、面包等甜点制作技巧，适合烘焙爱好者学习。',
    imageUrl: 'https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '郭烘焙',
    userAvatar: 'https://randomuser.me/api/portraits/women/52.jpg',
    price: '25币/小时',
    category: 'lifestyle',
    rating: 4.7,
    isAvailable: false,
    isVerified: true,
    priceValue: 25
  },
  {
    id: 11,
    type: 'teach',
    title: '日语N2-N1备考指导',
    description: '日语专业毕业，在日工作3年经验，可针对性指导日语N2、N1考试备考策略和高分技巧。',
    imageUrl: 'https://images.unsplash.com/photo-1528164344705-47542687000d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '李翻译',
    userAvatar: 'https://randomuser.me/api/portraits/men/57.jpg',
    price: '40币/小时',
    category: 'language',
    rating: 4.8,
    isAvailable: true,
    isVerified: true,
    priceValue: 40
  },
  {
    id: 12,
    type: 'learn',
    title: '绘画基础与素描技巧',
    description: '想学习基础绘画和素描，目标是能画出基本的静物和人像，希望找有耐心的老师。',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    userName: '张艺术',
    userAvatar: 'https://randomuser.me/api/portraits/men/72.jpg',
    price: '20币/小时',
    category: 'design',
    rating: 4.2,
    isAvailable: true,
    isVerified: false,
    priceValue: 20
  }
]

// 根据筛选条件过滤技能
const filteredSkills = computed(() => {
  let result = [...skillsData]

  // 按类型筛选
  if (selectedType.value !== 'all') {
    result = result.filter(skill => skill.type === selectedType.value)
  }

  // 按分类筛选
  if (selectedCategory.value !== 'all') {
    result = result.filter(skill => skill.category === selectedCategory.value)
  }

  // 价格范围筛选
  result = result.filter(skill => {
    return skill.priceValue >= priceRange.value[0] && skill.priceValue <= priceRange.value[1]
  })

  // 可约性筛选
  if (onlyShowAvailable.value) {
    result = result.filter(skill => skill.isAvailable)
  }

  // 认证用户筛选
  if (onlyShowVerified.value) {
    result = result.filter(skill => skill.isVerified)
  }

  // 排序
  switch (selectedSort.value) {
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'price_asc':
      result.sort((a, b) => a.priceValue - b.priceValue)
      break
    case 'price_desc':
      result.sort((a, b) => b.priceValue - a.priceValue)
      break
    case 'popularity':
      // 简单模拟按热门程度排序，实际可能会有更复杂的逻辑
      result.sort((a, b) => b.rating * 10 - a.rating * 10)
      break
    case 'newest':
    default:
      // 保持原有顺序，模拟按最新排序
      break
  }

  return result.slice((currentPage.value - 1) * pageSize.value, currentPage.value * pageSize.value)
})

// 总技能数量，用于分页
const totalSkills = computed(() => skillsData.length)

// 处理分页变化
const handlePageChange = (page: number) => {
  currentPage.value = page
  window.scrollTo(0, 0)
}
</script>

<style scoped>
.more-page {
  padding: 20px 0;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.page-header {
  text-align: center;
  margin: 60px 0 40px;
}

.page-title {
  font-size: 28px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.page-subtitle {
  font-size: 16px;
  color: #666;
}

/* 筛选器样式 */
.filters-section {
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.filter-row {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.filter-row:last-child {
  margin-bottom: 0;
}

.filter-label {
  width: 70px;
  font-size: 14px;
  color: #666;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filter-option {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  background-color: #f0f2f5;
  color: #666;
}

.filter-option:hover {
  background-color: #e6f0ff;
  color: #4a6bff;
}

.filter-option.active {
  background-color: #4a6bff;
  color: white;
}

.advanced-filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  border-top: 1px solid #eee;
  padding-top: 15px;
  margin-top: 15px;
}

.price-filter {
  display: flex;
  align-items: center;
  flex-grow: 1;
  margin-left: 20px;
}

.price-label {
  margin-right: 10px;
  font-size: 14px;
  color: #666;
}

/* 技能卡片样式 */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.skill-card {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.skill-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.skill-image {
  height: 180px;
  overflow: hidden;
  position: relative;
}

.skill-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.skill-type {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.type-teach {
  background-color: rgba(74, 107, 255, 0.8);
  color: white;
}

.type-learn {
  background-color: rgba(255, 107, 74, 0.8);
  color: white;
}

.skill-content {
  padding: 15px;
}

.skill-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.skill-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.5;
  height: 42px;
}

.skill-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skill-user {
  display: flex;
  align-items: center;
  gap: 8px;
}

.skill-user span {
  font-size: 14px;
  color: #555;
}

.skill-price {
  font-weight: 600;
  color: #ff6b4a;
  font-size: 14px;
}

/* 分页容器 */
.pagination-container {
  display: flex;
  justify-content: center;
  margin: 40px 0;
}

@media (max-width: 768px) {
  .page-header {
    margin: 30px 0 20px;
  }

  .page-title {
    font-size: 24px;
  }

  .filters-section {
    padding: 15px;
  }

  .filter-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .filter-label {
    margin-bottom: 10px;
  }

  .advanced-filters {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .price-filter {
    margin-left: 0;
    width: 100%;
  }

  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>