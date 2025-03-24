<script setup lang="ts">
// Dashboard页面
import { ref, reactive } from 'vue';
import { ArrowUp, Document, User, Refresh } from '@element-plus/icons-vue';

// 时间范围选择
const timeRange = ref('month');
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">仪表盘</h2>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <el-card class="stat-card">
        <div class="stat-value">2,845</div>
        <div class="stat-label">总用户数</div>
        <div class="stat-change increase">
          <el-icon><ArrowUp /></el-icon> 12% 较上月
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-value">1,253</div>
        <div class="stat-label">已发布技能</div>
        <div class="stat-change increase">
          <el-icon><ArrowUp /></el-icon> 8% 较上月
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-value">328</div>
        <div class="stat-label">本月交易</div>
        <div class="stat-change increase">
          <el-icon><ArrowUp /></el-icon> 15% 较上月
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-value">¥15,280</div>
        <div class="stat-label">本月收入</div>
        <div class="stat-change increase">
          <el-icon><ArrowUp /></el-icon> 3% 较上月
        </div>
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
        <div class="chart-placeholder">
          [用户增长趋势图表 - 这里需要集成ECharts绘制图表]
        </div>
      </el-card>
      
      <el-card class="chart-card">
        <template #header>
          <div class="chart-header">
            <h3 class="chart-title">技能分类分布</h3>
          </div>
        </template>
        <div class="chart-placeholder">
          [技能分类饼图 - 这里需要集成ECharts绘制图表]
        </div>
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
        <div class="activity-item">
          <div class="activity-icon blue">
            <el-icon><Document /></el-icon>
          </div>
          <div class="activity-content">
            <div class="activity-title">新技能发布: "Python数据分析入门课程"</div>
            <div class="activity-time">10分钟前 · 用户: 李教授</div>
          </div>
        </div>
        
        <div class="activity-item">
          <div class="activity-icon green">
            <el-icon><User /></el-icon>
          </div>
          <div class="activity-content">
            <div class="activity-title">新用户注册: 王学习</div>
            <div class="activity-time">25分钟前</div>
          </div>
        </div>
        
        <div class="activity-item">
          <div class="activity-icon orange">
            <el-icon><Document /></el-icon>
          </div>
          <div class="activity-content">
            <div class="activity-title">新文章发布: "营销策略入门课程"</div>
            <div class="activity-time">1小时前 · 交易额: 3049元</div>
          </div>
        </div>
        
        <div class="activity-item">
          <div class="activity-icon blue">
            <el-icon><Refresh /></el-icon>
          </div>
          <div class="activity-content">
            <div class="activity-title">技能更新: "UI设计从零到一"</div>
            <div class="activity-time">2小时前 · 用户: 张设计</div>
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
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  padding: 20px;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.stat-change {
  display: flex;
  align-items: center;
  font-size: 14px;
}

.increase {
  color: #67c23a;
}

.decrease {
  color: #f56c6c;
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

.chart-placeholder {
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  background-color: #f9f9f9;
  border-radius: 4px;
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