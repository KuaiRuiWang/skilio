<script setup lang="ts">
import { ref, computed } from 'vue';
import { ElPagination } from 'element-plus';
import { Document, Delete, View, Edit, Timer } from '@element-plus/icons-vue';

interface Activity {
  id: number;
  action: string;
  time: string;
  ip: string;
  device: string;
}

// 定义组件属性
const props = defineProps<{
  activities: Activity[];
  showPagination?: boolean;
  maxItems?: number;
}>();

// 分页相关
const currentPage = ref(1);
const pageSize = ref(5);

// 计算需要显示的活动列表
const displayActivities = computed(() => {
  if (props.maxItems && !props.showPagination) {
    return props.activities.slice(0, props.maxItems);
  }
  
  if (props.showPagination) {
    const startIndex = (currentPage.value - 1) * pageSize.value;
    return props.activities.slice(startIndex, startIndex + pageSize.value);
  }
  
  return props.activities;
});

// 计算总页数
const totalItems = computed(() => props.activities.length);

// 处理页码变化
const handleCurrentChange = (val: number) => {
  currentPage.value = val;
};

// 获取活动图标
const getActivityIcon = (action: string) => {
  if (action.includes('登录')) {
    return View;
  } else if (action.includes('新增') || action.includes('添加')) {
    return Document;
  } else if (action.includes('修改') || action.includes('更新')) {
    return Edit;
  } else if (action.includes('删除')) {
    return Delete;
  } else {
    return Timer;
  }
};

// 获取活动颜色
const getActivityColor = (action: string) => {
  if (action.includes('登录')) {
    return '#67C23A'; // 绿色
  } else if (action.includes('新增') || action.includes('添加')) {
    return '#409EFF'; // 蓝色
  } else if (action.includes('修改') || action.includes('更新')) {
    return '#E6A23C'; // 橙色
  } else if (action.includes('删除')) {
    return '#F56C6C'; // 红色
  } else {
    return '#909399'; // 灰色
  }
};
</script>

<template>
  <div class="activity-card">
    <template v-if="displayActivities.length > 0">
      <div class="activity-list">
        <div v-for="activity in displayActivities" :key="activity.id" class="activity-item">
          <div 
            class="activity-icon" 
            :style="{ backgroundColor: getActivityColor(activity.action) }"
          >
            <el-icon><component :is="getActivityIcon(activity.action)" /></el-icon>
          </div>
          
          <div class="activity-content">
            <div class="activity-action">{{ activity.action }}</div>
            <div class="activity-info">
              <div class="activity-time">{{ activity.time }}</div>
              <div class="activity-ip">IP: {{ activity.ip }}</div>
            </div>
            <div class="activity-device">{{ activity.device }}</div>
          </div>
        </div>
      </div>
      
      <div v-if="props.showPagination && totalItems > pageSize" class="activity-pagination">
        <el-pagination
          background
          layout="prev, pager, next"
          :total="totalItems"
          :page-size="pageSize"
          :current-page="currentPage"
          @current-change="handleCurrentChange"
          hide-on-single-page
        />
      </div>
    </template>
    
    <el-empty v-else description="暂无活动记录" />
  </div>
</template>

<style scoped>
.activity-card {
  padding: 10px 0;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  padding: 10px;
  background-color: #f9f9f9;
  border-radius: 6px;
  transition: background-color 0.3s;
}

.activity-item:hover {
  background-color: #f0f0f0;
}

.activity-icon {
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  margin-right: 12px;
  color: white;
  flex-shrink: 0;
}

.activity-content {
  flex: 1;
}

.activity-action {
  font-weight: 500;
  margin-bottom: 4px;
}

.activity-info {
  display: flex;
  gap: 15px;
  font-size: 13px;
  color: #606266;
  margin-bottom: 2px;
}

.activity-time {
  color: #8c8c8c;
}

.activity-device {
  font-size: 12px;
  color: #909399;
}

.activity-pagination {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}
</style> 