<script setup lang="ts">
// Dashboard页面
import { ref, reactive, onMounted, watch } from 'vue';
import { ArrowUp, ArrowDown, Document, User, Refresh, Clock } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import * as echarts from 'echarts';
import { getDashboardStatistics, getUserGrowthData, getCategoryDistribution, getRecentActivities } from '../api/dashboard';

// 定义活动类型接口
interface Activity {
  id: string;
  type: string;
  title: string;
  time: string;
  userName: string;
  skillName?: string;
  amount?: number;
}

// 时间范围选择
const timeRange = ref('month');
// 图表实例
const userChartRef = ref<HTMLElement | null>(null);
const categoryChartRef = ref<HTMLElement | null>(null);
let userChart: any = null;
let categoryChart: any = null;

// 统计数据
const statistics = reactive({
  totalUserCount: 0,
  userGrowthRate: 0,
  totalSkillCount: 0,
  skillGrowthRate: 0,
  monthlyTransactionCount: 0,
  transactionGrowthRate: 0,
  monthlyIncome: 0,
  incomeGrowthRate: 0,
});

// 最近活动列表
const recentActivities = ref<Activity[]>([]);
const activitiesLoading = ref(false);

// 加载统计数据
const loadStatistics = async () => {
  try {
    const data = await getDashboardStatistics();
    statistics.totalUserCount = data.totalUserCount;
    statistics.userGrowthRate = data.userGrowthRate;
    statistics.totalSkillCount = data.totalSkillCount;
    statistics.skillGrowthRate = data.skillGrowthRate;
    statistics.monthlyTransactionCount = data.monthlyTransactionCount;
    statistics.transactionGrowthRate = data.transactionGrowthRate;
    statistics.monthlyIncome = data.monthlyIncome;
    statistics.incomeGrowthRate = data.incomeGrowthRate;
  } catch (error) {
    console.error('加载统计数据失败:', error);
    ElMessage.error('加载统计数据失败');
  }
};

// 加载最近活动数据
const loadRecentActivities = async () => {
  activitiesLoading.value = true;
  try {
    const data = await getRecentActivities(10);
    recentActivities.value = data;
  } catch (error) {
    console.error('加载最近活动数据失败:', error);
    ElMessage.error('加载最近活动数据失败');
  } finally {
    activitiesLoading.value = false;
  }
};

// 初始化用户增长趋势图
const initUserChart = () => {
  if (userChartRef.value) {
    userChart = echarts.init(userChartRef.value);
    loadUserGrowthData();
  }
};

// 加载用户增长趋势数据
const loadUserGrowthData = async () => {
  try {
    const data = await getUserGrowthData(timeRange.value);
    
    const xAxisData = data.map((item: any) => item.dateLabel);
    const seriesData = data.map((item: any) => item.userCount);
    
    const option = {
      title: {
        text: '用户增长趋势',
        left: 'center'
      },
      tooltip: {
        trigger: 'axis'
      },
      xAxis: {
        type: 'category',
        data: xAxisData,
        axisLabel: {
          rotate: timeRange.value === 'month' ? 45 : 0
        }
      },
      yAxis: {
        type: 'value',
        name: '用户数',
        axisLabel: {
          formatter: '{value}'
        }
      },
      series: [
        {
          name: '新增用户',
          type: 'line',
          data: seriesData,
          smooth: true,
          showSymbol: timeRange.value === 'week',
          lineStyle: {
            width: 3,
            color: '#409EFF'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(64, 158, 255, 0.7)'
              },
              {
                offset: 1,
                color: 'rgba(64, 158, 255, 0.1)'
              }
            ])
          }
        }
      ],
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      }
    };
    
    userChart?.setOption(option);
  } catch (error) {
    console.error('加载用户增长趋势数据失败:', error);
    ElMessage.error('加载用户增长趋势数据失败');
  }
};

// 初始化技能分类分布图
const initCategoryChart = () => {
  if (categoryChartRef.value) {
    categoryChart = echarts.init(categoryChartRef.value);
    loadCategoryDistribution();
  }
};

// 加载技能分类分布数据
const loadCategoryDistribution = async () => {
  try {
    const data = await getCategoryDistribution();
    
    const categoryNames = data.map((item: any) => item.categoryName);
    const skillCounts = data.map((item: any) => item.skillCount);
    
    const option = {
      title: {
        text: '技能分类分布',
        left: 'center'
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      xAxis: {
        type: 'value',
        name: '技能数量'
      },
      yAxis: {
        type: 'category',
        data: categoryNames,
        axisLabel: {
          formatter: function(value: string) {
            if (value.length > 10) {
              return value.substring(0, 10) + '...';
            }
            return value;
          }
        }
      },
      series: [
        {
          name: '技能数量',
          type: 'bar',
          data: skillCounts,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#83bff6' },
              { offset: 0.5, color: '#188df0' },
              { offset: 1, color: '#188df0' }
            ])
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: '#2378f7' },
                { offset: 0.7, color: '#2378f7' },
                { offset: 1, color: '#83bff6' }
              ])
            }
          }
        }
      ],
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      }
    };
    
    categoryChart?.setOption(option);
  } catch (error) {
    console.error('加载技能分类分布数据失败:', error);
    ElMessage.error('加载技能分类分布数据失败');
  }
};

// 获取活动图标和颜色
const getActivityIconAndColor = (type: string) => {
  switch (type) {
    case 'user_register':
      return { icon: User, color: 'green' };
    case 'skill_publish':
      return { icon: Document, color: 'blue' };
    case 'order_created':
      return { icon: Document, color: 'orange' };
    case 'skill_update':
      return { icon: Refresh, color: 'blue' };
    default:
      return { icon: Clock, color: 'gray' };
  }
};

// 格式化时间
const formatActivityTime = (time: string) => {
  if (!time) return '';
  
  const date = new Date(time);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffMins < 60) {
    return `${diffMins}分钟前`;
  } else if (diffHours < 24) {
    return `${diffHours}小时前`;
  } else if (diffDays < 30) {
    return `${diffDays}天前`;
  } else {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
};

// 处理窗口大小变化
const handleResize = () => {
  userChart?.resize();
  categoryChart?.resize();
};

// 监听时间范围变化
watch(timeRange, () => {
  loadUserGrowthData();
});

// 初始化
onMounted(() => {
  loadStatistics();
  // 初始化图表
  initUserChart();
  initCategoryChart();
  // 加载最近活动
  loadRecentActivities();
  // 监听窗口大小变化
  window.addEventListener('resize', handleResize);
});

// 组件卸载时清理
const onBeforeUnmount = () => {
  window.removeEventListener('resize', handleResize);
  // 释放图表实例
  userChart?.dispose();
  categoryChart?.dispose();
};
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">仪表盘</h2>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <el-card class="stat-card">
        <div class="stat-value">{{ statistics.totalUserCount }}</div>
        <div class="stat-label">总用户数</div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-value">{{ statistics.totalSkillCount }}</div>
        <div class="stat-label">已发布技能</div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-value">{{ statistics.monthlyTransactionCount }}</div>
        <div class="stat-label">本月交易</div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-value">¥{{ statistics.monthlyIncome.toFixed(2) }}</div>
        <div class="stat-label">本月收入</div>
      </el-card>
    </div>
    
    <!-- 图表部分 -->
    <div class="charts-container">
      <el-card class="chart-card">
        <template #header>
          <div class="chart-header">
            <h3 class="chart-title">用户增长趋势</h3>
            <div class="chart-actions">
              <el-radio-group v-model="timeRange" size="small">
                <el-radio-button label="week">周</el-radio-button>
                <el-radio-button label="month">月</el-radio-button>
                <el-radio-button label="year">年</el-radio-button>
              </el-radio-group>
            </div>
          </div>
        </template>
        <div ref="userChartRef" class="chart-container"></div>
      </el-card>
      
      <el-card class="chart-card">
        <template #header>
          <div class="chart-header">
            <h3 class="chart-title">技能分类分布</h3>
          </div>
        </template>
        <div ref="categoryChartRef" class="chart-container"></div>
      </el-card>
    </div>
    
    <!-- 最近活动 -->
    <el-card class="recent-activity">
      <template #header>
        <div class="activity-header">
          <h3 class="activity-title">最近活动</h3>
          <el-button text>查看全部</el-button>
        </div>
      </template>
      
      <div class="activity-list">
        <div class="activity-item" v-for="activity in recentActivities" :key="activity.id">
          <div class="activity-icon" :class="getActivityIconAndColor(activity.type).color">
            <el-icon><component :is="getActivityIconAndColor(activity.type).icon" /></el-icon>
          </div>
          <div class="activity-content">
            <div class="activity-title">{{ activity.title }}</div>
            <div class="activity-time">
              {{ formatActivityTime(activity.time) }}
              <template v-if="activity.userName"> · 用户: {{ activity.userName }}</template>
              <template v-if="activity.amount"> · 交易额: {{ activity.amount }}元</template>
            </div>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.page-container {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  font-size: 24px;
  font-weight: bold;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
  width: 100%;
}

.stat-card {
  padding: 20px;
  text-align: center;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.charts-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(48%, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.chart-card {
  height: 400px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

.chart-container {
  height: 300px;
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.activity-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

.activity-list {
  display: flex;
  flex-direction: column;
}

.activity-item {
  display: flex;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  color: white;
}

.activity-icon.blue {
  background-color: #4a6bff;
}

.activity-icon.green {
  background-color: #67c23a;
}

.activity-icon.orange {
  background-color: #e6a23c;
}

.activity-content {
  flex: 1;
}

.activity-title {
  font-weight: 500;
  margin-bottom: 5px;
}

.activity-time {
  font-size: 12px;
  color: #999;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .stat-cards {
    grid-template-columns: repeat(auto-fill, minmax(100%, 1fr));
  }
  
  .charts-container {
    grid-template-columns: 1fr;
  }
}
</style> 