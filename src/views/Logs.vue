<script setup lang="ts">
import { ref, reactive, computed, onMounted, watch } from 'vue';
import { Search, Download, Delete, Refresh, View, Filter, Check, Close, CircleCheck, WarningFilled, CircleCloseFilled, InfoFilled, Upload, ArrowLeft, ArrowRight } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { getLogsList, getLogsStatistics, getLogDetail, exportLogs, clearOldLogs, clearBeforeTodayLogs as apiClearBeforeTodayLogs } from '@/api/log';
import type { LogQueryParams } from '@/api/log';

// 定义日志类型接口
interface LogItem {
  id: number;
  time: string;
  type: string;
  typeName: string;
  module: string;
  operatorId: number;
  operatorName: string;
  operatorAvatar: string;
  content: string;
  ip: string;
  requestParams?: string;
  responseResult?: string;
}

// 自定义标签定义
interface CustomTag {
  id: number;
  content: string;
}

// 颜色数组，用于生成头像背景色
const avatarColors = [
  '#409EFF', // 蓝色
  '#67C23A', // 绿色
  '#E6A23C', // 黄色
  '#F56C6C', // 红色
  '#909399', // 灰色
  '#6B8E23', // 橄榄绿
  '#9370DB', // 中紫色
  '#20B2AA', // 浅海绿
  '#FF6347', // 番茄红
  '#7B68EE'  // 中紫蓝色
];

// 生成用户名首字母头像和背景色
const getUserAvatarInfo = (name: string) => {
  if (!name) return { initial: '?', color: '#909399' };
  
  // 获取用户名首字母（支持中文）
  const initial = name.charAt(0).toUpperCase();
  
  // 根据用户名生成一个确定的颜色索引
  const charCodeSum = name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const colorIndex = charCodeSum % avatarColors.length;
  
  return {
    initial,
    color: avatarColors[colorIndex]
  };
};

// 修改统计数据对象结构
const statistics = reactive({
  todayCount: 0,
  todayIncrease: 0,
  weekCount: 0,
  weekIncrease: 0,
  mostActiveAdmin: '',
  mostActiveCount: 0,
  mostFrequentOperation: '',
  mostFrequentCount: 0
});

// 日志搜索和筛选条件 - 修改默认日期为当前日期范围
const getCurrentDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getLastMonthDate = () => {
  const today = new Date();
  today.setMonth(today.getMonth() - 1);
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const searchQuery = ref('');
const filters = reactive({
  startDate: getLastMonthDate(),
  endDate: getCurrentDate()
});

// 操作人选项
const operators = [
  { value: 'all', label: '全部人员' },
  { value: '1', label: '张管理' },
  { value: '2', label: '李超管' },
  { value: '3', label: '王编辑' },
  { value: '4', label: '赵客服' },
  { value: '5', label: '钱财务' }
];

// 分页数据
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0,
  pageSizes: [10, 20, 50, 100]  // 添加可选的每页显示数量
});

// 日志列表数据
const logsList = ref<LogItem[]>([]);

// 当前选中的日志详情
const currentLog = ref<LogItem | null>(null);
const dialogVisible = ref(false);

// 表格加载状态
const tableLoading = ref(false);

// 自定义标签选项
const customTags = ref<CustomTag[]>([]);

// 最近刷新时间
const lastRefreshTime = ref(new Date().toLocaleTimeString());

// 日期范围变量
const dateRange = ref<string[]>([]);

// 计算分页页码
const paginationPages = computed(() => {
  const totalPages = Math.ceil(pagination.total / pagination.pageSize) || 1;
  const current = pagination.currentPage;
  
  // 最多显示5个页码
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  
  // 处理页码过多的情况
  if (current <= 3) {
    return [1, 2, 3, 4, 5];
  } else if (current >= totalPages - 2) {
    return [totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  } else {
    return [current - 2, current - 1, current, current + 1, current + 2];
  }
});

// 查看日志详情
const showLogDetail = async (log: LogItem) => {
  currentLog.value = log;
  dialogVisible.value = true;
  
  // 加载完整的日志详情
  try {
    const { data } = await getLogDetail(log.id);
    if (data) {
      // 更新详情信息
      currentLog.value = {
        ...log,
        requestParams: data.requestParams,
        responseResult: data.responseResult
      };
    }
  } catch (error) {
    console.error('获取日志详情失败', error);
    ElMessage.error('获取日志详情失败');
  }
};

// 加载统计数据
const loadStatistics = async () => {
  try {
    const { data } = await getLogsStatistics();
    if (data) {
      statistics.todayCount = data.todayCount;
      statistics.todayIncrease = data.todayIncrease;
      statistics.weekCount = data.weekCount;
      statistics.weekIncrease = data.weekIncrease;
      statistics.mostActiveAdmin = data.mostActiveAdmin;
      statistics.mostActiveCount = data.mostActiveCount;
      statistics.mostFrequentOperation = data.mostFrequentOperation;
      statistics.mostFrequentCount = data.mostFrequentCount;
    }
  } catch (error) {
    console.error('获取统计数据失败', error);
    ElMessage.error('获取统计数据失败');
  }
};

// 搜索日志
const searchLogs = async () => {
  tableLoading.value = true;
  
  try {
    const params: LogQueryParams = {
      page: pagination.currentPage,
      pageSize: pagination.pageSize,
      startDate: filters.startDate,
      endDate: filters.endDate
    };
    
    console.log('查询参数:', params);
    const res = await getLogsList(params);
    console.log('查询结果:', res);
    
    if (res && res.data) {
      logsList.value = res.data.records || [];
      // 调试日志列表数据
      console.log('处理后的日志列表:', logsList.value);
      
      // 确保操作人名称显示正确
      logsList.value.forEach(log => {
        if (!log.operatorName) {
          console.warn(`日志ID ${log.id} 没有操作人名称`);
          log.operatorName = "未知用户";
        }
      });
      
      pagination.total = res.data.total || 0;
      pagination.currentPage = res.data.current || 1;
      lastRefreshTime.value = new Date().toLocaleTimeString();
    }
  } catch (error) {
    console.error('查询日志失败', error);
    ElMessage.error('查询日志失败');
  } finally {
    tableLoading.value = false;
  }
};

// 导出日志
const exportLogsData = async () => {
  ElMessage.success('开始导出日志，请稍候...');
  
  try {
    const params: LogQueryParams = {
      startDate: filters.startDate,
      endDate: filters.endDate
    };
    
    const response = await exportLogs(params);
    
    // 处理文件下载
    const blob = new Blob([response.data], { type: 'application/vnd.ms-excel' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `操作日志_${new Date().getTime()}.xlsx`;
    link.click();
    URL.revokeObjectURL(link.href);
    
    ElMessage.success('导出成功');
  } catch (error) {
    console.error('导出日志失败', error);
    ElMessage.error('导出日志失败');
  }
};

// 清除旧日志
const clearLogsData = async () => {
  try {
    await clearOldLogs();
    ElMessage.success('已清除30天前的日志');
    // 刷新数据
    searchLogs();
    loadStatistics();
  } catch (error) {
    console.error('清除日志失败', error);
    ElMessage.error('清除日志失败');
  }
};

// 添加清除今日前日志的方法
const clearBeforeTodayLogs = async () => {
  try {
    // 确认对话框
    await ElMessageBox.confirm('确定要清除今日之前的所有日志记录吗？此操作不可恢复！', '操作确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
    
    try {
      // 调用API函数
      const response = await apiClearBeforeTodayLogs(1); // 1表示今天之前的日志
      
      ElMessage.success(`已清除今日之前的日志，共 ${response.data || 0} 条记录`);
      // 刷新数据
      searchLogs();
      loadStatistics();
    } catch (apiError: any) {
      console.error('清除今日前日志API调用失败', apiError);
      
      // 向用户显示具体错误信息
      ElMessage.error(`清除失败: ${apiError.message || '未知错误'}`);
      
      // 询问是否使用备用方式清除
      try {
        await ElMessageBox.confirm('API调用失败，是否尝试使用备用方式（清除30天前日志）？', '错误提示', {
          confirmButtonText: '使用备用方式',
          cancelButtonText: '取消',
          type: 'warning'
        });
        
        // 备用方式：使用30天前清除功能
        await clearOldLogs();
        ElMessage.success('使用备用方式清除日志完成');
        
        // 刷新数据
        searchLogs();
        loadStatistics();
      } catch (confirmError) {
        // 用户取消了备用方式
        return;
      }
    }
  } catch (error: any) {
    if (error === 'cancel') {
      return;
    }
    console.error('清除今日前日志失败', error);
    ElMessage.error(typeof error === 'string' ? error : (error.message || '清除今日前日志失败'));
  }
};

// 处理页码变化
const handlePageChange = (page: number) => {
  pagination.currentPage = page;
  searchLogs(); // 当页码变化时重新查询
};

// 处理每页显示条数变化
const handleSizeChange = (size: number) => {
  pagination.pageSize = size;
  pagination.currentPage = 1; // 重置为第一页
  searchLogs(); // 重新查询
};

// 刷新日志数据
const refreshLogs = () => {
  tableLoading.value = true;
  ElMessage.success('正在刷新日志数据...');
  searchLogs();
  loadStatistics();
};

// 监听日期范围变化
watch(dateRange, (newValue) => {
  if (newValue && newValue.length === 2) {
    filters.startDate = newValue[0];
    filters.endDate = newValue[1];
    searchLogs();
  }
});

// 初始化日期范围
const initDateRange = () => {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 30);
  
  const start = startDate.toISOString().split('T')[0];
  const end = endDate.toISOString().split('T')[0];
  
  filters.startDate = start;
  filters.endDate = end;
  dateRange.value = [start, end];
};

// 重置筛选条件
const resetFilters = () => {
  // 重置日期为最近30天
  initDateRange();
  
  // 搜索日志
  searchLogs();
  
  ElMessage.success('已重置所有筛选条件');
};

// 添加自定义标签
const addCustomTag = (content: string) => {
  customTags.value.push({
    id: Date.now(),
    content
  });
  ElMessage.success(`已添加自定义标签: ${content}`);
};

// 删除自定义标签
const removeCustomTag = (id: number) => {
  const index = customTags.value.findIndex(tag => tag.id === id);
  if (index !== -1) {
    customTags.value.splice(index, 1);
  }
};

// 获取操作类型图标
const getOperationTypeIcon = (type: string) => {
  switch (type) {
    case 'add':
      return CircleCheck;
    case 'edit':
      return InfoFilled;
    case 'delete':
      return CircleCloseFilled;
    case 'login':
      return Check;
    case 'system':
      return WarningFilled;
    case 'query':
      return Search;
    case 'export':
      return Download;
    case 'import':
      return Upload;
    default:
      return InfoFilled;
  }
};

// 获取操作类型标签颜色
const getOperationTypeColor = (type: string) => {
  switch (type) {
    case 'add':
      return 'success';
    case 'edit':
      return 'warning';
    case 'delete':
      return 'danger';
    case 'login':
      return 'info';
    case 'import':
      return 'primary';
    case 'export':
      return 'primary';
    case 'system':
      return 'primary';
    case 'query':
      return 'info';
    default:
      return 'info';
  }
};

// 页面初始化
onMounted(() => {
  // 初始化日期范围
  initDateRange();
  
  // 加载统计数据
  loadStatistics();
  
  // 加载日志列表
  searchLogs();
});
</script>

<template>
  <div class="logs-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">操作日志</div>
      <div class="header-actions">
        <el-button type="warning" :icon="Delete" @click="clearBeforeTodayLogs">
          清除今日前日志
        </el-button>
        <el-button type="primary" :icon="Download" @click="exportLogsData">导出日志</el-button>
        <el-button type="danger" :icon="Delete" @click="clearLogsData">清除30天前日志</el-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="data-cards">
      <el-card class="data-card" shadow="hover">
        <template #header>
          <div class="data-title">今日操作次数</div>
        </template>
        <div class="data-value">{{ statistics.todayCount }}</div>
        <div class="data-change change-up">
          <el-icon><ArrowUp /></el-icon>
          {{ statistics.todayIncrease }}次 较昨日
        </div>
      </el-card>
      
      <el-card class="data-card" shadow="hover">
        <template #header>
          <div class="data-title">本周操作次数</div>
        </template>
        <div class="data-value">{{ statistics.weekCount }}</div>
        <div class="data-change change-up">
          <el-icon><ArrowUp /></el-icon>
          {{ statistics.weekIncrease }}次 较上周
        </div>
      </el-card>
      
      <el-card class="data-card" shadow="hover">
        <template #header>
          <div class="data-title">最活跃管理员</div>
        </template>
        <div class="data-value">{{ statistics.mostActiveAdmin }}</div>
        <div class="data-change">
          {{ statistics.mostActiveCount }}次操作 本周
        </div>
      </el-card>
      
      <el-card class="data-card" shadow="hover">
        <template #header>
          <div class="data-title">最频繁操作</div>
        </template>
        <div class="data-value">{{ statistics.mostFrequentOperation }}</div>
        <div class="data-change">
          {{ statistics.mostFrequentCount }}次 本周
        </div>
      </el-card>
    </div>
    
    <!-- 简化筛选栏 -->
    <el-card class="filter-card" shadow="hover">
      <div class="filter-header">
        <span class="filter-title">按时间筛选</span>
        <div class="filter-actions">
          <el-button type="primary" size="default" @click="searchLogs">查询</el-button>
          <el-button type="default" size="default" @click="resetFilters">重置</el-button>
        </div>
      </div>
      <div class="date-filter">
        <el-date-picker 
          type="daterange" 
          range-separator="至" 
          start-placeholder="开始日期" 
          end-placeholder="结束日期" 
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          v-model="dateRange"
          style="width: 100%"
        />
      </div>
    </el-card>
    
    <!-- 日志表格 -->
    <el-card shadow="hover" class="table-card">
      <template #header>
        <div class="table-header">
          <div class="table-title">日志记录</div>
          <div class="table-info">总计 {{ pagination.total }} 条记录，最后更新时间: {{ lastRefreshTime }}</div>
        </div>
      </template>
      
      <div v-if="!logsList.length && !tableLoading" class="empty-data">
        <el-empty description="没有符合条件的日志数据">
          <el-button type="primary" @click="refreshLogs">刷新数据</el-button>
          <el-button @click="resetFilters">重置筛选条件</el-button>
        </el-empty>
      </div>
      
      <el-table 
        v-else
        :data="logsList" 
        border 
        stripe 
        style="width: 100%"
        class="logs-table"
        v-loading="tableLoading"
        :header-cell-style="{backgroundColor: '#f5f7fa'}"
      >
        <el-table-column prop="id" label="ID" width="80" sortable />
        <el-table-column prop="time" label="操作时间" width="160" sortable />
        <el-table-column label="操作类型" width="100">
          <template #default="{ row }">
            <el-tag 
              :type="getOperationTypeColor(row.type)"
              effect="dark"
            >
              <el-icon>
                <component :is="getOperationTypeIcon(row.type)"></component>
              </el-icon>
              {{ row.typeName }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="module" label="操作模块" width="120" />
        <el-table-column label="操作人" width="150">
          <template #default="{ row }">
            <div class="operator-info">
              <template v-if="row.operatorAvatar">
                <el-avatar :size="30" :src="row.operatorAvatar" />
              </template>
              <template v-else>
                <el-avatar 
                  :size="30" 
                  :style="{ backgroundColor: getUserAvatarInfo(row.operatorName).color, color: '#fff', fontWeight: 'bold' }"
                >
                  {{ getUserAvatarInfo(row.operatorName).initial }}
                </el-avatar>
              </template>
              <span class="operator-name" v-if="row.operatorName">{{ row.operatorName }}</span>
              <span class="operator-name no-name" v-else>未知用户</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="操作内容" min-width="250" show-overflow-tooltip />
        <el-table-column prop="ip" label="IP地址" width="130" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="showLogDetail(row)">
              <el-icon><View /></el-icon>
              详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 自定义分页 -->
      <div class="custom-pagination" v-if="logsList.length > 0">
        <div class="pagination-info">
          共 <span class="highlight">{{ pagination.total }}</span> 条记录，
          每页 <span class="highlight">{{ pagination.pageSize }}</span> 条，
          当前第 <span class="highlight">{{ pagination.currentPage }}</span> / {{ Math.ceil(pagination.total / pagination.pageSize) || 1 }} 页
        </div>
        
        <div class="pagination-buttons">
          <el-button 
            size="small" 
            :disabled="pagination.currentPage <= 1"
            @click="pagination.currentPage > 1 && handlePageChange(1)"
          >
            首页
          </el-button>
          
          <el-button 
            size="small" 
            :disabled="pagination.currentPage <= 1"
            @click="pagination.currentPage > 1 && handlePageChange(pagination.currentPage - 1)"
          >
            <el-icon><ArrowLeft /></el-icon> 上一页
          </el-button>
          
          <div class="pagination-pages">
            <el-button
              v-for="page in paginationPages"
              :key="page"
              size="small"
              :type="page === pagination.currentPage ? 'primary' : ''"
              @click="handlePageChange(page)"
            >
              {{ page }}
            </el-button>
          </div>
          
          <el-button 
            size="small" 
            :disabled="pagination.currentPage >= Math.ceil(pagination.total / pagination.pageSize)"
            @click="pagination.currentPage < Math.ceil(pagination.total / pagination.pageSize) && handlePageChange(pagination.currentPage + 1)"
          >
            下一页 <el-icon><ArrowRight /></el-icon>
          </el-button>
          
          <el-button 
            size="small" 
            :disabled="pagination.currentPage >= Math.ceil(pagination.total / pagination.pageSize)"
            @click="handlePageChange(Math.ceil(pagination.total / pagination.pageSize))"
          >
            尾页
          </el-button>
        </div>
        
        <div class="pagination-sizes">
          每页显示
          <el-select v-model="pagination.pageSize" @change="handleSizeChange" style="width: 100px; margin: 0 10px;">
            <el-option
              v-for="size in pagination.pageSizes"
              :key="size"
              :label="size + ' 条'"
              :value="size"
            />
          </el-select>
          记录
        </div>
      </div>
    </el-card>
    
    <!-- 日志详情对话框 -->
    <el-dialog
      v-model="dialogVisible"
      title="操作日志详情"
      width="60%"
    >
      <div v-if="currentLog" class="log-detail">
        <el-tabs>
          <el-tab-pane label="基本信息">
            <el-descriptions border :column="2" size="large">
              <el-descriptions-item label="日志ID" :span="1">{{ currentLog.id }}</el-descriptions-item>
              <el-descriptions-item label="操作时间" :span="1">{{ currentLog.time }}</el-descriptions-item>
              <el-descriptions-item label="操作类型" :span="1">
                <el-tag :type="getOperationTypeColor(currentLog.type)">
                  {{ currentLog.typeName }}
                </el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="操作模块" :span="1">{{ currentLog.module }}</el-descriptions-item>
              <el-descriptions-item label="操作人" :span="2">
                <div class="operator-info-detail">
                  <template v-if="currentLog.operatorAvatar">
                    <el-avatar :size="40" :src="currentLog.operatorAvatar" />
                  </template>
                  <template v-else>
                    <el-avatar 
                      :size="40" 
                      :style="{ backgroundColor: getUserAvatarInfo(currentLog.operatorName).color, color: '#fff', fontWeight: 'bold', fontSize: '18px' }"
                    >
                      {{ getUserAvatarInfo(currentLog.operatorName).initial }}
                    </el-avatar>
                  </template>
                  <div class="operator-detail">
                    <div class="operator-name">{{ currentLog.operatorName }}</div>
                    <div class="operator-id">ID: {{ currentLog.operatorId }}</div>
                  </div>
                </div>
              </el-descriptions-item>
              <el-descriptions-item label="操作内容" :span="2">{{ currentLog.content }}</el-descriptions-item>
              <el-descriptions-item label="IP地址" :span="2">{{ currentLog.ip }}</el-descriptions-item>
            </el-descriptions>
          </el-tab-pane>
          
          <el-tab-pane label="请求参数">
            <div class="detail-code">
              {
                "userId": 235,
                "status": "disabled",
                "reason": "违反平台规则",
                "operatorId": 1
              }
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="响应结果">
            <div class="detail-code">
              {
                "code": 200,
                "message": "操作成功",
                "data": {
                  "id": 235,
                  "status": "disabled",
                  "updateTime": "2023-08-15 14:25:18"
                }
              }
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="相关日志">
            <div class="related-logs">
              <p class="related-title">相同操作人的最近日志</p>
              <el-table 
                v-if="currentLog" 
                :data="logsList.filter(log => currentLog && log.operatorId === currentLog.operatorId).slice(0, 5)" 
                border
              >
                <el-table-column prop="time" label="操作时间" width="160" />
                <el-table-column prop="typeName" label="操作类型" width="100" />
                <el-table-column prop="content" label="操作内容" min-width="250" />
              </el-table>
            </div>
          </el-tab-pane>
        </el-tabs>
        
        <div class="dialog-footer">
          <el-button type="warning" @click="addCustomTag(currentLog.content)">标记为重要</el-button>
          <el-button type="primary" @click="dialogVisible = false">关闭</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
.logs-page {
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

.data-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

@media (max-width: 1200px) {
  .data-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .data-cards {
    grid-template-columns: 1fr;
  }
}

.data-card {
  height: 100%;
  transition: all 0.3s;
}

.data-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.data-title {
  font-size: 14px;
  color: #606266;
}

.data-value {
  font-size: 24px;
  font-weight: 600;
  margin: 10px 0;
}

.data-change {
  font-size: 12px;
  color: #909399;
  display: flex;
  align-items: center;
  gap: 5px;
}

.change-up {
  color: #67c23a;
}

.change-down {
  color: #f56c6c;
}

.filter-card {
  margin-bottom: 20px;
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.filter-title {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.filter-actions {
  display: flex;
  gap: 10px;
}

.date-filter {
  width: 100%;
}

.table-card {
  margin-bottom: 20px;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.table-title {
  font-size: 16px;
  font-weight: 500;
}

.table-info {
  font-size: 12px;
  color: #909399;
}

.logs-table {
  margin-bottom: 20px;
}

.operator-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.operator-info-detail {
  display: flex;
  align-items: center;
  gap: 12px;
}

.operator-detail {
  display: flex;
  flex-direction: column;
}

.operator-name {
  font-weight: 500;
  color: #333;
}

.operator-id {
  font-size: 12px;
  color: #909399;
}

.no-name {
  color: #999;
  font-style: italic;
}

.custom-pagination {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  padding: 10px 0;
}

.pagination-info {
  font-size: 14px;
  color: #606266;
}

.highlight {
  color: #409EFF;
  font-weight: bold;
  margin: 0 3px;
}

.pagination-buttons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}

.pagination-pages {
  display: flex;
  gap: 5px;
  margin: 0 5px;
}

.pagination-sizes {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #606266;
}

.log-detail {
  margin-top: 10px;
}

.detail-code {
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
  font-family: monospace;
  white-space: pre-wrap;
  overflow-x: auto;
  font-size: 14px;
  line-height: 1.5;
  margin: 10px 0;
}

.related-logs {
  margin-top: 15px;
}

.related-title {
  margin-bottom: 10px;
  font-weight: 500;
}

.dialog-footer {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.empty-data {
  padding: 30px 0;
  text-align: center;
}

/* 增强分页组件样式 */
:deep(.el-pagination) {
  --el-pagination-button-bg-color: #f4f4f5;
  --el-pagination-hover-color: #409eff;
  justify-content: center;
  margin-top: 10px;
}
</style> 