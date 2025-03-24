<script setup lang="ts">
import { ref, reactive } from 'vue';
import { Download, Search, View, Timer, CloseBold } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';

// 举报类型接口
interface Report {
  id: number;
  reason: string;
  type: string;
  typeName: string;
  reporter: {
    avatar: string;
    name: string;
    email: string;
  };
  reported: {
    avatar?: string;
    name: string;
    info: string;
  };
  time: string;
  status: string;
  statusName: string;
  extraInfo?: string;
}

// 统计数据
const statistics = reactive({
  total: 128,
  totalChange: 12,
  pending: 36,
  pendingChange: 5,
  resolved: 92,
  resolvedChange: 15,
  avgTime: '6.8h',
  avgTimeChange: 0.5
});

// 过滤条件
const filters = reactive({
  type: 'all',
  status: 'all',
  timeRange: 'all',
  searchQuery: ''
});

// 分页数据
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 128
});

// 举报类型选项
const reportTypes = [
  { value: 'all', label: '全部' },
  { value: 'content', label: '内容举报' },
  { value: 'user', label: '用户举报' },
  { value: 'skill', label: '技能举报' },
  { value: 'comment', label: '评论举报' }
];

// 状态选项
const statusOptions = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '待处理' },
  { value: 'processing', label: '处理中' },
  { value: 'resolved', label: '已解决' },
  { value: 'rejected', label: '已驳回' }
];

// 时间范围选项
const timeRangeOptions = [
  { value: 'all', label: '全部时间' },
  { value: 'today', label: '今天' },
  { value: 'week', label: '本周' },
  { value: 'month', label: '本月' }
];

// 举报列表数据
const reportsList = ref<Report[]>([
  {
    id: 1,
    reason: '该用户多次发布广告内容，扰乱社区秩序',
    type: 'user',
    typeName: '用户举报',
    reporter: {
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      name: '李小明',
      email: 'lixm@example.com'
    },
    reported: {
      avatar: 'https://randomuser.me/api/portraits/men/28.jpg',
      name: '广告达人',
      info: 'ad123@example.com'
    },
    time: '2023-08-15 14:30',
    status: 'pending',
    statusName: '待处理',
    extraInfo: '用户在多个技能评论区发布推广链接，影响用户体验'
  },
  {
    id: 2,
    reason: '技能介绍包含误导性内容，实际课程与介绍不符',
    type: 'skill',
    typeName: '技能举报',
    reporter: {
      avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
      name: '王小花',
      email: 'wangxh@example.com'
    },
    reported: {
      name: 'Python数据分析入门',
      info: '技能ID: 10056'
    },
    time: '2023-08-14 09:15',
    status: 'processing',
    statusName: '处理中'
  },
  {
    id: 3,
    reason: '评论含有侮辱性语言，违反社区规范',
    type: 'comment',
    typeName: '评论举报',
    reporter: {
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
      name: '张大山',
      email: 'zhangds@example.com'
    },
    reported: {
      name: '评论ID: 28945',
      info: '技能：UI设计入门'
    },
    time: '2023-08-13 16:45',
    status: 'resolved',
    statusName: '已解决'
  },
  {
    id: 4,
    reason: '文章内容包含版权侵权材料，使用了未授权的图片和文字',
    type: 'content',
    typeName: '内容举报',
    reporter: {
      avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
      name: '赵玲玲',
      email: 'zhaoll@example.com'
    },
    reported: {
      name: '如何快速提升设计技能',
      info: '文章ID: 5682'
    },
    time: '2023-08-12 11:30',
    status: 'rejected',
    statusName: '已驳回'
  },
  {
    id: 5,
    reason: '用户资料照片不适当，包含暴力元素',
    type: 'user',
    typeName: '用户举报',
    reporter: {
      avatar: 'https://randomuser.me/api/portraits/women/42.jpg',
      name: '杨小果',
      email: 'yangxg@example.com'
    },
    reported: {
      avatar: 'https://randomuser.me/api/portraits/men/62.jpg',
      name: '黑暗骑士',
      info: 'darknight@example.com'
    },
    time: '2023-08-11 17:20',
    status: 'pending',
    statusName: '待处理'
  }
]);

// 当前查看的举报详情
const currentReport = ref<Report | null>(null);
const detailDialogVisible = ref(false);

// 查看举报详情
const viewReportDetail = (report: Report) => {
  currentReport.value = report;
  detailDialogVisible.value = true;
};

// 处理举报
const processReport = (report: Report) => {
  ElMessageBox.confirm(
    `确定要处理此举报吗？状态将变更为"处理中"`,
    '处理确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    if (report.status === 'pending') {
      report.status = 'processing';
      report.statusName = '处理中';
      ElMessage.success(`举报 #${report.id} 状态已更新为"处理中"`);
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 驳回举报
const rejectReport = (report: Report) => {
  ElMessageBox.confirm(
    `确定要驳回此举报吗？此操作不可逆`,
    '驳回确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    if (report.status !== 'resolved' && report.status !== 'rejected') {
      report.status = 'rejected';
      report.statusName = '已驳回';
      ElMessage.success(`举报 #${report.id} 已被驳回`);
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 解决举报
const resolveReport = (report: Report) => {
  ElMessageBox.confirm(
    `确定已解决此举报吗？此操作将记录在日志中`,
    '解决确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    if (report.status !== 'resolved' && report.status !== 'rejected') {
      report.status = 'resolved';
      report.statusName = '已解决';
      ElMessage.success(`举报 #${report.id} 已标记为已解决`);
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 导出举报数据
const exportReports = () => {
  ElMessage.success('开始导出举报数据，请稍候...');
  // 导出逻辑
};

// 搜索举报
const searchReports = () => {
  ElMessage.success('搜索中...');
  // 搜索逻辑
  setTimeout(() => {
    ElMessage.success('搜索完成');
  }, 1000);
};

// 重置筛选器
const resetFilters = () => {
  filters.type = 'all';
  filters.status = 'all';
  filters.timeRange = 'all';
  filters.searchQuery = '';
  ElMessage.success('筛选条件已重置');
};

// 页码变化
const handlePageChange = (page: number) => {
  pagination.currentPage = page;
  // 加载对应页码的数据
  setTimeout(() => {
    ElMessage.success(`已加载第 ${page} 页数据`);
  }, 800);
};

// 处理每页条数变化
const handleSizeChange = (size: number) => {
  pagination.pageSize = size;
  pagination.currentPage = 1;
  // 加载对应页码的数据
  setTimeout(() => {
    ElMessage.success(`已更新每页显示 ${size} 条数据`);
  }, 800);
};
</script>

<template>
  <div class="reports-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">举报管理</div>
      <div class="header-actions">
        <el-button type="primary" :icon="Download" @click="exportReports">导出数据</el-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">总举报数</div>
        </template>
        <div class="stat-value">{{ statistics.total }}</div>
        <div class="stat-change change-up">
          <el-icon><i class="el-icon-arrow-up" /></el-icon>
          {{ statistics.totalChange }}% 较上月
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">待处理举报</div>
        </template>
        <div class="stat-value">{{ statistics.pending }}</div>
        <div class="stat-change change-up">
          <el-icon><i class="el-icon-arrow-up" /></el-icon>
          {{ statistics.pendingChange }}% 较上月
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">已处理举报</div>
        </template>
        <div class="stat-value">{{ statistics.resolved }}</div>
        <div class="stat-change change-up">
          <el-icon><i class="el-icon-arrow-up" /></el-icon>
          {{ statistics.resolvedChange }}% 较上月
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">平均处理时间</div>
        </template>
        <div class="stat-value">{{ statistics.avgTime }}</div>
        <div class="stat-change change-down">
          <el-icon><i class="el-icon-arrow-down" /></el-icon>
          {{ statistics.avgTimeChange }}h 较上月
        </div>
      </el-card>
    </div>
    
    <!-- 筛选栏 -->
    <div class="filter-container">
      <div class="filter-left">
        <el-form :inline="true">
          <el-form-item label="举报类型:">
            <el-select v-model="filters.type" placeholder="选择举报类型" style="width: 150px;">
              <el-option 
                v-for="item in reportTypes" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
          
          <el-form-item label="处理状态:">
            <el-select v-model="filters.status" placeholder="选择处理状态" style="width: 150px;">
              <el-option 
                v-for="item in statusOptions" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
          
          <el-form-item label="时间范围:">
            <el-select v-model="filters.timeRange" placeholder="选择时间范围" style="width: 150px;">
              <el-option 
                v-for="item in timeRangeOptions" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
          
          <el-form-item>
            <el-button type="primary" @click="searchReports">筛选</el-button>
            <el-button @click="resetFilters">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <div class="filter-right">
        <el-input 
          v-model="filters.searchQuery" 
          placeholder="搜索举报内容或用户" 
          :prefix-icon="Search"
          @keyup.enter="searchReports"
          style="width: 300px;"
        >
          <template #append>
            <el-button @click="searchReports">搜索</el-button>
          </template>
        </el-input>
      </div>
    </div>
    
    <!-- 举报表格 -->
    <el-table 
      :data="reportsList" 
      border 
      stripe 
      style="width: 100%"
      class="report-table"
    >
      <el-table-column prop="id" label="ID" />
      <el-table-column label="举报内容">
        <template #default="{ row }">
          <div class="report-reason">{{ row.reason }}</div>
        </template>
      </el-table-column>
      <el-table-column label="举报类型">
        <template #default="{ row }">
          <el-tag
            :type="
              row.type === 'user' ? 'danger' :
              row.type === 'content' ? 'warning' :
              row.type === 'skill' ? 'success' : 'info'
            "
          >
            {{ row.typeName }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="举报人">
        <template #default="{ row }">
          <div class="report-info">
            <el-avatar :size="30" :src="row.reporter.avatar" />
            <div>
              <div class="report-user-name">{{ row.reporter.name }}</div>
              <div class="report-user-email">{{ row.reporter.email }}</div>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="被举报对象">
        <template #default="{ row }">
          <div class="report-info">
            <el-avatar v-if="row.reported.avatar" :size="30" :src="row.reported.avatar" />
            <div>
              <div class="report-user-name">{{ row.reported.name }}</div>
              <div class="report-user-email">{{ row.reported.info }}</div>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="time" label="举报时间" />
      <el-table-column label="状态">
        <template #default="{ row }">
          <el-tag
            :type="
              row.status === 'pending' ? 'warning' :
              row.status === 'processing' ? 'primary' :
              row.status === 'resolved' ? 'success' : 'info'
            "
          >
            {{ row.statusName }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <div class="report-actions">
            <el-button type="primary" text @click="viewReportDetail(row)">
              <el-icon><View /></el-icon>
              查看
            </el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 分页 -->
    <div class="pagination-container">
      <span class="pagination-info">共 {{ pagination.total }} 条</span>
      <el-select v-model="pagination.pageSize" @change="handleSizeChange" size="small" class="pagination-size-select">
        <el-option
          v-for="item in [10, 20, 50, 100]"
          :key="item"
          :label="`${item}条/页`"
          :value="item"
        />
      </el-select>
      <el-pagination
        v-model:current-page="pagination.currentPage"
        :page-size="pagination.pageSize"
        :total="pagination.total"
        layout="prev, pager, next"
        @current-change="handlePageChange"
        background
        small
      />
      <div class="pagination-jump">
        前往
        <el-input
          v-model="pagination.currentPage"
          size="small"
          @keyup.enter="handlePageChange(pagination.currentPage)"
        />
        页
      </div>
    </div>
    
    <!-- 举报详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="举报详情"
      width="50%"
    >
      <div v-if="currentReport" class="report-detail">
        <div class="detail-section">
          <div class="detail-title">基本信息</div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="举报ID">{{ currentReport.id }}</el-descriptions-item>
            <el-descriptions-item label="举报类型">
              <el-tag
                :type="
                  currentReport.type === 'user' ? 'danger' :
                  currentReport.type === 'content' ? 'warning' :
                  currentReport.type === 'skill' ? 'success' : 'info'
                "
              >
                {{ currentReport.typeName }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="举报时间">{{ currentReport.time }}</el-descriptions-item>
            <el-descriptions-item label="处理状态">
              <el-tag
                :type="
                  currentReport.status === 'pending' ? 'warning' :
                  currentReport.status === 'processing' ? 'primary' :
                  currentReport.status === 'resolved' ? 'success' : 'info'
                "
              >
                {{ currentReport.statusName }}
              </el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="detail-section">
          <div class="detail-title">举报内容</div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="举报原因">{{ currentReport.reason }}</el-descriptions-item>
            <el-descriptions-item v-if="currentReport.extraInfo" label="补充说明">
              {{ currentReport.extraInfo }}
            </el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="detail-section">
          <div class="detail-title">相关用户信息</div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="举报人">
              <div class="report-info">
                <el-avatar :size="40" :src="currentReport.reporter.avatar" />
                <div>
                  <div class="report-user-name">{{ currentReport.reporter.name }}</div>
                  <div class="report-user-email">{{ currentReport.reporter.email }}</div>
                </div>
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="被举报对象">
              <div class="report-info">
                <el-avatar v-if="currentReport.reported.avatar" :size="40" :src="currentReport.reported.avatar" />
                <div>
                  <div class="report-user-name">{{ currentReport.reported.name }}</div>
                  <div class="report-user-email">{{ currentReport.reported.info }}</div>
                </div>
              </div>
            </el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="detail-actions">
          <el-button 
            type="primary" 
            @click="resolveReport(currentReport)"
            :disabled="currentReport.status === 'resolved' || currentReport.status === 'rejected'"
          >
            标记为已解决
          </el-button>
          <el-button 
            type="warning" 
            @click="processReport(currentReport)"
            :disabled="currentReport.status === 'resolved' || currentReport.status === 'rejected' || currentReport.status === 'processing'"
          >
            标记为处理中
          </el-button>
          <el-button 
            type="danger" 
            @click="rejectReport(currentReport)"
            :disabled="currentReport.status === 'resolved' || currentReport.status === 'rejected'"
          >
            驳回举报
          </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
.reports-page {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  height: 100%;
}

.stat-title {
  font-size: 14px;
  color: #606266;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  margin: 10px 0;
}

.stat-change {
  font-size: 12px;
  color: #909399;
  display: flex;
  align-items: center;
}

.change-up {
  color: #67c23a;
}

.change-down {
  color: #f56c6c;
}

.filter-container {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  background-color: #fff;
  padding: 15px 20px;
  border-radius: 4px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  flex-wrap: wrap;
  gap: 15px;
}

.filter-left {
  display: flex;
  align-items: flex-start;
  flex: 1;
  min-width: 300px;
}

.filter-left :deep(.el-form) {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  row-gap: 10px;
  column-gap: 15px;
}

.filter-left :deep(.el-form-item) {
  margin-bottom: 0;
  margin-right: 0;
}

.filter-left :deep(.el-form-item__content) {
  display: flex;
  align-items: center;
}

.filter-left :deep(.el-form-item__label) {
  font-weight: 500;
  color: #606266;
  padding-right: 8px;
}

.filter-right {
  min-width: 300px;
  display: flex;
  justify-content: flex-end;
}

.filter-bar {
  display: none;
}

.report-table {
  margin-bottom: 20px;
  border-radius: 4px;
  overflow: hidden;
}

.report-table :deep(.el-table__header-wrapper) {
  background-color: #f5f7fa;
}

.report-table :deep(.el-table__header th) {
  background-color: #f5f7fa;
  color: #606266;
  font-weight: 500;
  height: 50px;
  padding: 8px 0;
}

.report-table :deep(.el-table__row) {
  height: 65px;
}

.report-table :deep(.el-button--text) {
  padding: 4px 8px;
}

.report-table :deep(.cell) {
  word-break: break-word;
}

.report-table :deep(.el-table__cell) {
  text-align: center;
}

.report-table :deep(.el-table__body td) {
  padding: 8px;
}

.report-reason {
  max-height: 80px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  white-space: normal;
  word-break: break-word;
  line-height: 1.5;
  text-align: left;
}

.report-info {
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
}

.report-user-name {
  font-weight: 500;
  margin-bottom: 2px;
}

.report-user-email {
  font-size: 12px;
  color: #606266;
}

.report-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.pagination {
  display: none;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  align-items: center;
  gap: 12px;
  padding: 15px 0;
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.pagination-info {
  color: #606266;
  font-size: 13px;
  white-space: nowrap;
  margin-right: 5px;
}

.pagination-size-select {
  width: 110px;
}

.pagination-size-select :deep(.el-input__wrapper) {
  padding: 0 8px;
}

.pagination-size-select :deep(.el-select-dropdown__item) {
  padding: 0 10px;
  text-align: center;
}

.pagination-container :deep(.el-pagination) {
  padding: 0;
  margin: 0;
  font-weight: normal;
}

.pagination-container :deep(.el-pagination .el-pager li) {
  margin: 0 3px;
  min-width: 30px;
  height: 30px;
  line-height: 30px;
  border-radius: 4px;
  font-weight: normal;
}

.pagination-container :deep(.el-pagination .el-pager li.is-active) {
  background-color: #409eff;
  color: #fff;
  font-weight: bold;
}

.pagination-jump {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: #606266;
  white-space: nowrap;
  margin-left: 5px;
}

.pagination-jump .el-input {
  width: 40px;
  margin: 0 5px;
}

.pagination-jump :deep(.el-input__wrapper) {
  padding: 0 5px;
}

.report-detail {
  padding: 0 15px;
}

.detail-section {
  margin-bottom: 20px;
}

.detail-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 10px;
  padding-bottom: 5px;
  border-bottom: 1px solid #eee;
}

.detail-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.detail-actions .el-button {
  padding: 10px 20px;
  min-width: 100px;
}
</style> 