<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue';
import { Search, Download, View, ArrowRight, ArrowDown, ArrowLeft } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { getTransactionList, getTransactionDetail, updateTransactionStatus, exportTransactions } from '../api/transaction';

// 交易接口
interface Transaction {
  id: string;
  skill: {
    name: string;
    type: string;
    typeName: string;
    icon: string;
    price: string;
    duration: string;
  };
  users: {
    teacher: {
      name: string;
      avatar: string;
      email: string;
    };
    student: {
      name: string;
      avatar: string;
      email: string;
    };
  };
  amount: string;
  time?: string;
  createTime?: string;
  updateTime?: string;
  createdAt?: string;
  completedAt?: string;
  status: string;
  statusName?: string;
  transactionMethod?: string;
  platformFee?: string;
  feePercentage?: string;
  actualIncome?: string;
  review?: {
    rating: string;
    comment: string;
  };
  courseName?: string;
  courseType?: number;
  teacherName?: string;
  studentName?: string;
  teacherAvatar?: string;
  studentAvatar?: string;
  sellerName?: string;
  sellerEmail?: string;
  sellerAvatar?: string;
  buyerName?: string;
  buyerEmail?: string;
  buyerAvatar?: string;
}

// 过滤条件
const filters = reactive({
  status: 'all',
  amountRange: 'all',
  searchQuery: '',
  searchType: 'orderId'
});

// 分页数据
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 120,
  pageSizes: [10, 20, 50, 100]
});

// 表格加载状态
const tableLoading = ref(false);

// 状态选项
const statusOptions = [
  { value: 'all', label: '全部' },
  { value: 'teaching', label: '授课中' },
  { value: 'completed', label: '已完成' },
  { value: 'pending', label: '进行中' },
  { value: 'cancelled', label: '已取消' },
  { value: 'refunded', label: '已退款' }
];

// 金额范围选项
const amountRangeOptions = [
  { value: 'all', label: '全部金额' },
  { value: '0-50', label: '0-50币' },
  { value: '51-100', label: '51-100币' },
  { value: '101-200', label: '101-200币' },
  { value: '201+', label: '200币以上' }
];

// 交易列表数据
const transactionsList = ref<Transaction[]>([]);

// 当前查看的交易详情
const currentTransaction = ref<Transaction | null>(null);
const detailDialogVisible = ref(false);

// 确认对话框
const confirmDialogVisible = ref(false);
const confirmDialogTitle = ref('');
const confirmDialogContent = ref('');
const confirmDialogAction = ref('');
const confirmDialogTransactionId = ref('');

// 页面跳转变量
const jumpPage = ref('');

// 计算分页按钮
const paginationPages = computed(() => {
  const totalPages = Math.ceil(pagination.total / pagination.pageSize) || 1;
  const current = pagination.currentPage;
  const pages: number[] = [];
  
  // 显示当前页附近的5个页码
  const maxVisiblePages = 5;
  const halfVisible = Math.floor(maxVisiblePages / 2);
  
  let startPage = Math.max(1, current - halfVisible);
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }
  
  return pages;
});

// 获取交易列表数据
const loadTransactions = async () => {
  tableLoading.value = true;
  
  try {
    // 构建查询参数
    const params: any = {
      page: pagination.currentPage,
      pageSize: pagination.pageSize
    };
    
    // 处理状态筛选
    if (filters.status && filters.status !== 'all') {
      // 转换状态值为后端接受的格式
      switch (filters.status) {
        case 'teaching':
          params.status = '授课中';
          break;
        case 'completed':
          params.status = '已完成';
          break;
        case 'pending':
          params.status = '进行中';
          break;
        case 'cancelled':
          params.status = '已取消';
          break;
        case 'refunded':
          params.status = '已退款';
          break;
      }
    }
    
    // 处理搜索关键词
    if (filters.searchQuery && filters.searchQuery.trim()) {
      const query = filters.searchQuery.trim();
      
      // 根据搜索类型执行不同查询
      switch (filters.searchType) {
        case 'orderId':
          // 订单ID精准查询
          if (/^\d+$/.test(query)) {
            params.orderId = parseInt(query);
          } else {
            ElMessage.warning('订单ID应为纯数字');
            return;
          }
          break;
        case 'userName':
          // 用户名模糊查询
          params.userName = query;
          break;
        case 'courseName':
          // 技能名模糊查询
          params.courseName = query;
          break;
        default:
          // 默认情况下判断是否为纯数字
          if (/^\d+$/.test(query)) {
            params.orderId = parseInt(query);
          } else {
            // 其他情况同时搜索课程名和用户名
            params.courseName = query;
            params.userName = query;
          }
      }
    }
    
    // 处理金额范围
    if (filters.amountRange && filters.amountRange !== 'all') {
      if (filters.amountRange === '0-50') {
        params.minAmount = 0;
        params.maxAmount = 50;
      } else if (filters.amountRange === '51-100') {
        params.minAmount = 51;
        params.maxAmount = 100;
      } else if (filters.amountRange === '101-200') {
        params.minAmount = 101;
        params.maxAmount = 200;
      } else if (filters.amountRange === '201+') {
        params.minAmount = 201;
      }
    }
    
    console.log('查询参数:', params);
    
    // 调用API获取数据
    const res = await getTransactionList(params);
    console.log('获取到的交易数据:', res);
    
    if (res && res.data) {
      // 更新表格数据
      transactionsList.value = res.data.records || [];
      
      // 更新分页数据
      pagination.total = res.data.total || 0;
      
      if (transactionsList.value.length > 0) {
        ElMessage.success('数据加载成功');
      } else {
        ElMessage.warning('没有查询到符合条件的数据');
      }
    } else {
      ElMessage.warning('未获取到数据');
      transactionsList.value = [];
      pagination.total = 0;
    }
  } catch (error) {
    console.error('加载交易数据失败:', error);
    ElMessage.error('加载数据失败，请重试');
    transactionsList.value = [];
    pagination.total = 0;
  } finally {
    tableLoading.value = false;
  }
};

// 查看交易详情
const viewTransactionDetail = async (transaction: Transaction) => {
  tableLoading.value = true;
  
  try {
    // 调用API获取详细数据
    const res = await getTransactionDetail(transaction.id);
    console.log('获取到的交易详情:', res);
    
    if (res && res.data) {
      currentTransaction.value = res.data;
      detailDialogVisible.value = true;
    } else {
      ElMessage.warning('无法获取交易详情');
    }
  } catch (error) {
    console.error('获取交易详情失败:', error);
    ElMessage.error('获取交易详情失败，请重试');
  } finally {
    tableLoading.value = false;
  }
};

// 搜索交易
const searchTransactions = () => {
  pagination.currentPage = 1; // 重置为第一页
  loadTransactions();
};

// 重置筛选条件
const resetFilters = () => {
  // 重置所有筛选条件
  filters.status = 'all';
  filters.amountRange = 'all';
  filters.searchQuery = '';
  filters.searchType = 'orderId';
  
  // 重新加载数据
  pagination.currentPage = 1;
  loadTransactions();
  
  ElMessage({
    message: '已重置所有筛选条件',
    type: 'info'
  });
};

// 页码变化
const handlePageChange = (page: number) => {
  pagination.currentPage = page;
  loadTransactions();
};

// 处理每页条数变化
const handleSizeChange = (size: number) => {
  pagination.pageSize = size;
  pagination.currentPage = 1;
  loadTransactions();
};

// 处理交易状态变更
const handleTransactionAction = (action: string, transaction: Transaction) => {
  if (action === 'complete') {
    showConfirmDialog('确认完成交易', `确定要将交易 ${transaction.id} 标记为已完成吗？`, 'complete', transaction.id);
  } else if (action === 'cancel') {
    showConfirmDialog('取消交易', `确定要取消交易 ${transaction.id} 吗？`, 'cancel', transaction.id);
  }
};

// 显示确认对话框
const showConfirmDialog = (title: string, content: string, action: string, transactionId: string) => {
  confirmDialogTitle.value = title;
  confirmDialogContent.value = content;
  confirmDialogAction.value = action;
  confirmDialogTransactionId.value = transactionId;
  confirmDialogVisible.value = true;
};

// 确认操作
const confirmAction = async () => {
  const action = confirmDialogAction.value;
  const transactionId = confirmDialogTransactionId.value;
  tableLoading.value = true;
  
  try {
    let newStatus = '';
    
    if (action === 'complete') {
      newStatus = '已完成';
    } else if (action === 'cancel') {
      newStatus = '已取消';
    }
    
    if (!newStatus) {
      ElMessage.error('无效的操作类型');
      confirmDialogVisible.value = false;
      return;
    }
    
    // 调用API更新状态
    const res = await updateTransactionStatus(transactionId, newStatus);
    console.log('更新交易状态结果:', res);
    
    if (res && res.code === 1) {
      ElMessage.success(res.msg || '操作成功');
      
      // 更新本地数据状态
      const index = transactionsList.value.findIndex(t => t.id === transactionId);
      if (index !== -1) {
        transactionsList.value[index].status = newStatus;
        transactionsList.value[index].statusName = getStatusName(newStatus);
      }
      
      // 如果当前正在查看详情，也要更新详情的状态
      if (currentTransaction.value && currentTransaction.value.id === transactionId) {
        currentTransaction.value.status = newStatus;
        currentTransaction.value.statusName = getStatusName(newStatus);
      }
      
      // 刷新数据
      loadTransactions();
    } else {
      ElMessage.error(res?.msg || '操作失败');
    }
  } catch (error) {
    console.error('交易状态更新失败:', error);
    ElMessage.error('操作失败，请重试');
  } finally {
    tableLoading.value = false;
    confirmDialogVisible.value = false;
  }
};

// 导出交易数据
const exportTransactionData = async () => {
  try {
    ElMessage.info('开始导出数据，请稍候...');
    
    // 构建导出参数，与查询参数相同
    const params: any = {};
    
    // 处理状态筛选
    if (filters.status && filters.status !== 'all') {
      // 转换状态值为后端接受的格式
      switch (filters.status) {
        case 'teaching':
          params.status = '授课中';
          break;
        case 'completed':
          params.status = '已完成';
          break;
        case 'pending':
          params.status = '进行中';
          break;
        case 'cancelled':
          params.status = '已取消';
          break;
        case 'refunded':
          params.status = '已退款';
          break;
      }
    }
    
    // 处理搜索关键词
    if (filters.searchQuery && filters.searchQuery.trim()) {
      const query = filters.searchQuery.trim();
      
      // 根据搜索类型执行不同查询
      switch (filters.searchType) {
        case 'orderId':
          // 订单ID精准查询
          if (/^\d+$/.test(query)) {
            params.orderId = parseInt(query);
          } else {
            ElMessage.warning('订单ID应为纯数字');
            return;
          }
          break;
        case 'userName':
          // 用户名模糊查询
          params.userName = query;
          break;
        case 'courseName':
          // 技能名模糊查询
          params.courseName = query;
          break;
        default:
          // 默认情况下判断是否为纯数字
          if (/^\d+$/.test(query)) {
            params.orderId = parseInt(query);
          } else {
            // 其他情况同时搜索课程名和用户名
            params.courseName = query;
            params.userName = query;
          }
      }
    }
    
    // 处理金额范围
    if (filters.amountRange && filters.amountRange !== 'all') {
      if (filters.amountRange === '0-50') {
        params.minAmount = 0;
        params.maxAmount = 50;
      } else if (filters.amountRange === '51-100') {
        params.minAmount = 51;
        params.maxAmount = 100;
      } else if (filters.amountRange === '101-200') {
        params.minAmount = 101;
        params.maxAmount = 200;
      } else if (filters.amountRange === '201+') {
        params.minAmount = 201;
      }
    }
    
    console.log('导出参数:', params);
    
    // 调用导出API
    const response = await exportTransactions(params);
    
    // 创建下载链接
    const blob = new Blob([response.data]);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `交易数据_${new Date().toISOString().substring(0, 10)}.xlsx`;
    link.click();
    
    ElMessage.success('数据导出成功');
  } catch (error) {
    console.error('导出数据失败:', error);
    ElMessage.error('导出失败，请重试');
  }
};

// 获取状态名称
const getStatusName = (status: string): string => {
  switch (status) {
    case 'completed':
    case '已完成':
      return '已完成';
    case 'teaching':
    case '授课中':
      return '授课中';
    case 'pending':
    case '进行中':
      return '进行中';
    case 'cancelled':
    case '已取消':
      return '已取消';
    case 'refunded':
    case '已退款':
      return '已退款';
    default:
      return '未知状态';
  }
};

// 导出交易详情
const exportTransactionDetail = (transaction: Transaction) => {
  ElMessage.success(`正在导出交易 ${transaction.id} 的详细信息...`);
  setTimeout(() => {
    ElMessage.success('导出成功');
  }, 1000);
};

// 获取状态样式类名
const getStatusClass = (status: string): string => {
  switch (status) {
    case '已完成':
      return 'completed';
    case '授课中':
      return 'teaching';
    case '进行中':
      return 'pending';
    case '已取消':
      return 'cancelled';
    case '已退款':
      return 'refunded';
    default:
      return 'unknown';
  }
};

// 获取搜索占位符
const getSearchPlaceholder = () => {
  switch (filters.searchType) {
    case 'orderId':
      return '搜索订单ID';
    case 'userName':
      return '搜索用户名';
    case 'courseName':
      return '搜索技能名';
    default:
      return '搜索交易ID、技能或用户';
  }
};

// 处理页码跳转
const handleJumpPage = () => {
  if (!jumpPage.value) return;
  
  const page = parseInt(jumpPage.value);
  if (isNaN(page)) return;
  
  const maxPage = Math.ceil(pagination.total / pagination.pageSize) || 1;
  if (page < 1 || page > maxPage) {
    ElMessage.warning(`请输入1-${maxPage}之间的页码`);
    return;
  }
  
  handlePageChange(page);
  jumpPage.value = '';
};

// 时间格式化函数
const formatDateTime = (dateTimeStr: string | undefined): string => {
  if (!dateTimeStr) return '';
  
  try {
    const dateObj = new Date(dateTimeStr);
    if (isNaN(dateObj.getTime())) return dateTimeStr;
    
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    const hours = String(dateObj.getHours()).padStart(2, '0');
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  } catch (error) {
    console.error('日期格式化错误:', error);
    return dateTimeStr;
  }
};

// 初始加载
onMounted(() => {
  loadTransactions();
});
</script>

<template>
  <div class="transactions-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">交易管理</div>
      <div class="header-actions">
        <el-button :icon="Download" @click="exportTransactionData">导出数据</el-button>
      </div>
    </div>
    
    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="filter-left">
        <el-form :inline="true">
          <el-form-item label="交易状态">
            <el-select v-model="filters.status" placeholder="选择状态" style="width: 140px">
              <el-option 
                v-for="item in statusOptions" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
          
          <el-form-item label="金额范围">
            <el-select v-model="filters.amountRange" placeholder="选择金额范围" style="width: 140px">
              <el-option 
                v-for="item in amountRangeOptions" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
          
          <el-form-item>
            <el-button type="primary" @click="searchTransactions">筛选</el-button>
            <el-button @click="resetFilters">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <div class="filter-right">
        <div class="search-container">
          <el-select v-model="filters.searchType" placeholder="搜索类型" style="width: 100px">
            <el-option label="订单ID" value="orderId" />
            <el-option label="用户名" value="userName" />
            <el-option label="技能名" value="courseName" />
          </el-select>
          <el-input 
            v-model="filters.searchQuery" 
            :placeholder="getSearchPlaceholder()"
            @keyup.enter="searchTransactions"
            style="width: 220px; margin-left: 10px;"
            clearable
          >
            <template #append>
              <el-button @click="searchTransactions">搜索</el-button>
            </template>
          </el-input>
        </div>
      </div>
    </div>
    
    <!-- 交易表格 -->
    <el-table 
      :data="transactionsList" 
      border 
      stripe 
      style="width: 100%"
      class="transactions-table"
      v-loading="tableLoading"
      element-loading-text="加载中..."
      element-loading-background="rgba(255, 255, 255, 0.8)"
    >
      <el-table-column label="交易ID" min-width="150" fixed="left">
        <template #default="{ row }">
          <div class="transaction-id">{{ row.id }}</div>
        </template>
      </el-table-column>
      
      <!-- 简化的技能信息列 -->
      <el-table-column label="技能信息" min-width="250">
        <template #default="{ row }">
          <div class="transaction-skill">
            <div class="skill-info">
              <div class="skill-title">{{ row.courseName || '未知技能' }}</div>
              <div :class="['skill-type', Number(row.courseType) === 1 ? 'type-teach' : 'type-learn']">
                {{ Number(row.courseType) === 1 ? '我能教' : '想学习' }}
              </div>
            </div>
          </div>
        </template>
      </el-table-column>
      
      <!-- 简化的交易双方列 -->
      <el-table-column label="交易双方" min-width="200">
        <template #default="{ row }">
          <div class="transaction-users">
            <div class="user-info-compact">
              <el-avatar :size="30" :src="row.sellerAvatar || ''" />
              <span class="user-name-compact">{{ row.sellerName || '未知' }}</span>
            </div>
            <div class="transaction-arrow">
              <el-icon><ArrowRight /></el-icon>
            </div>
            <div class="user-info-compact">
              <el-avatar :size="30" :src="row.buyerAvatar || ''" />
              <span class="user-name-compact">{{ row.buyerName || '未知' }}</span>
            </div>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column label="交易金额" min-width="100">
        <template #default="{ row }">
          <div class="transaction-amount">{{ row.amount }}</div>
        </template>
      </el-table-column>
      
      <el-table-column label="交易时间" min-width="150">
        <template #default="{ row }">
          {{ formatDateTime(row.createdAt) }}
        </template>
      </el-table-column>
      
      <el-table-column label="状态" min-width="100">
        <template #default="{ row }">
          <div class="transaction-status" :class="`status-${getStatusClass(row.status)}`">
            {{ row.status }}
          </div>
        </template>
      </el-table-column>
      
      <el-table-column label="操作" min-width="180" fixed="right">
        <template #default="{ row }">
          <div class="transaction-actions">
            <el-button type="primary" text @click="viewTransactionDetail(row)">
              <el-icon><View /></el-icon>
              查看
            </el-button>
            <el-dropdown>
              <el-button type="primary" text>
                更多
                <el-icon class="el-icon--right"><arrow-down /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item v-if="row.status === '进行中'" @click="handleTransactionAction('complete', row)">确认完成</el-dropdown-item>
                  <el-dropdown-item v-if="row.status === '进行中'" @click="handleTransactionAction('cancel', row)">取消交易</el-dropdown-item>
                  <el-dropdown-item @click="exportTransactionDetail(row)">导出详情</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 分页 -->
    <div class="pagination-container">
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
        >首页</el-button>
        
        <el-button 
          size="small" 
          :disabled="pagination.currentPage <= 1" 
          @click="pagination.currentPage > 1 && handlePageChange(pagination.currentPage - 1)"
        >
          <el-icon><ArrowLeft /></el-icon> 上一页
        </el-button>
        
        <div class="page-buttons">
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
        >尾页</el-button>
      </div>
      
      <div class="pagination-jump">
        <span>跳至</span>
        <el-input 
          v-model="jumpPage" 
          size="small" 
          @keyup.enter="handleJumpPage"
        />
        <span>页</span>
        <el-button size="small" @click="handleJumpPage">确定</el-button>
      </div>
    </div>
    
    <!-- 交易详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="交易详情"
      width="65%"
      top="5vh"
      class="transaction-detail-dialog"
    >
      <div v-if="currentTransaction" class="transaction-detail">
        <div class="detail-section">
          <div class="detail-title">基本信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="交易ID">{{ currentTransaction.id }}</el-descriptions-item>
            <el-descriptions-item label="交易时间">{{ formatDateTime(currentTransaction.createdAt) }}</el-descriptions-item>
            <el-descriptions-item label="交易状态">
              <div class="transaction-status" :class="`status-${getStatusClass(currentTransaction.status)}`">
                {{ currentTransaction.statusName || getStatusName(currentTransaction.status) }}
              </div>
            </el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-section">
          <div class="detail-title">技能信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="技能名称">
              {{ currentTransaction.courseName || '未知技能' }}
            </el-descriptions-item>
            <el-descriptions-item label="技能类型">
              <div :class="['skill-type', Number(currentTransaction.courseType) === 1 ? 'type-teach' : 'type-learn']">
                {{ Number(currentTransaction.courseType) === 1 ? '我能教' : '想学习' }}
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="技能价格">
              {{ currentTransaction.amount + '币' }}
            </el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-section">
          <div class="detail-title">交易双方</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="教授方">
              <div class="user-info">
                <el-avatar :size="40" :src="currentTransaction.sellerAvatar || ''" />
                <span class="user-name">{{ currentTransaction.sellerName || '未知' }}</span>
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="学习方">
              <div class="user-info">
                <el-avatar :size="40" :src="currentTransaction.buyerAvatar || ''" />
                <span class="user-name">{{ currentTransaction.buyerName || '未知' }}</span>
              </div>
            </el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-actions">
          <el-button v-if="currentTransaction.status === '进行中'" type="success" @click="handleTransactionAction('complete', currentTransaction)">确认完成交易</el-button>
          <el-button v-if="currentTransaction.status === '进行中'" type="danger" @click="handleTransactionAction('cancel', currentTransaction)">取消交易</el-button>
          <el-button type="info" @click="exportTransactionDetail(currentTransaction)">打印交易记录</el-button>
        </div>
      </div>
    </el-dialog>

    <!-- 确认操作对话框 -->
    <el-dialog
      v-model="confirmDialogVisible"
      :title="confirmDialogTitle"
      width="400px"
    >
      <div class="confirm-dialog-content">
        {{ confirmDialogContent }}
      </div>
      <template #footer>
        <span>
          <el-button @click="confirmDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmAction">确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.transactions-page {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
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

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
  flex-wrap: wrap;
}

.filter-left {
  flex: 1;
  min-width: 600px;
}

.filter-right {
  min-width: 340px;
  margin-top: 10px;
  display: flex;
  align-items: center;
}

.search-container {
  display: flex;
  align-items: center;
}

.transactions-table {
  margin-bottom: 20px;
}

.transaction-id {
  font-weight: 500;
  color: #409eff;
}

.transaction-skill {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
}

.skill-title {
  font-weight: 500;
  margin-bottom: 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px;
}

.skill-info {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.skill-type {
  display: inline-block;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
  color: white;
  margin-top: 5px;
  width: fit-content;
}

.type-teach {
  background-color: #67c23a;
}

.type-learn {
  background-color: #409eff;
}

.transaction-users {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-info-compact {
  display: flex;
  align-items: center;
  gap: 5px;
}

.user-name-compact {
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 70px;
}

.transaction-arrow {
  color: #909399;
}

.transaction-amount {
  font-weight: 500;
  color: #ff9800;
}

.transaction-status {
  display: inline-block;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
  color: white;
}

.status-completed {
  background-color: #67c23a;
}

.status-teaching {
  background-color: #E6A23C;
}

.status-pending {
  background-color: #409eff;
}

.status-cancelled {
  background-color: #f56c6c;
}

.status-refunded {
  background-color: #909399;
}

.transaction-actions {
  display: flex;
  gap: 5px;
}

.pagination-container {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  align-items: center;
  padding: 15px;
  background-color: #f5f7fa;
  border-radius: 4px;
}

.pagination-info {
  color: #606266;
  font-size: 14px;
}

.pagination-buttons {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pagination-jump {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #606266;
}

.pagination-jump .el-input {
  width: 50px;
  margin: 0 5px;
}

.pagination-jump :deep(.el-input__inner) {
  text-align: center;
  padding: 0 5px;
}

.transaction-detail-dialog :deep(.el-dialog__body) {
  padding-top: 10px;
}

.page-buttons {
  display: flex;
  gap: 5px;
}

.highlight {
  color: #409eff;
  font-weight: bold;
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

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.detail-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

@media (max-width: 992px) {
  .filter-left, .filter-right {
    width: 100%;
    min-width: 100%;
  }
  
  .filter-right {
    margin-top: 15px;
  }
  
  .transaction-detail-dialog {
    width: 95% !important;
  }

  .pagination-container {
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }

  .pagination-info, .pagination-buttons, .pagination-jump {
    justify-content: center;
    width: 100%;
  }

  .pagination-buttons {
    flex-wrap: wrap;
  }
}
</style>