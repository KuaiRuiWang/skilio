<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Download, Plus, Search, View, ArrowUp, ArrowDown, Money, Wallet, Check, Close } from '@element-plus/icons-vue';
import { getTransactionList, getTransactionDetail, updateTransactionStatus, getFinanceStatistics } from '../api/finance';

// 定义接口
interface TransactionRecord {
  id: number | string;
  type: string;
  userId: number | string;
  userName: string;
  userEmail: string;
  userAvatar: string;
  amount: number;
  paymentMethod: string;
  status: string;
  createdAt: string;
  completedAt?: string;
  description?: string;
  isRefund?: boolean;
}

// 财务统计数据
const financeStats = reactive({
  monthlyIncome: 0,
  monthlyWithdrawal: 0,
  monthlyRecharge: 0,
  pendingWithdrawals: 0
});

// 分页数据
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
});

// 筛选条件
const filters = reactive({
  status: '',
  type: '',
  minAmount: '',
  maxAmount: '',
  startTime: '',
  endTime: '',
  searchKeyword: '',
});

// 交易记录数据
const transactionRecords = ref<TransactionRecord[]>([]);

// 当前查看的交易记录详情
const currentTransaction = ref<TransactionRecord | null>(null);
const detailDialogVisible = ref(false);

// 表格加载状态
const tableLoading = ref(false);

// 加载财务统计数据
const loadFinanceStatistics = async () => {
  try {
    const res = await getFinanceStatistics();
    if (res && res.data) {
      const stats = res.data;
      financeStats.monthlyIncome = stats.monthlyIncome || 0;
      financeStats.monthlyWithdrawal = stats.monthlyWithdrawal || 0;
      financeStats.monthlyRecharge = stats.monthlyRecharge || 0;
      financeStats.pendingWithdrawals = stats.pendingWithdrawals || 0;
    }
  } catch (error) {
    console.error('加载财务统计数据失败:', error);
    ElMessage.error('加载财务统计数据失败');
  }
};

// 加载交易记录
const loadTransactions = async () => {
  tableLoading.value = true;
  try {
    const params = {
      page: pagination.currentPage,
      pageSize: pagination.pageSize,
      status: filters.status || undefined,
      type: filters.type || undefined,
      minAmount: filters.minAmount || undefined,
      maxAmount: filters.maxAmount || undefined,
      startTime: filters.startTime || undefined,
      endTime: filters.endTime || undefined,
      userName: filters.searchKeyword || undefined
    };
    
    console.log('查询参数:', params);
    const res = await getTransactionList(params);
    console.log('查询结果:', res);
    
    if (res && res.data) {
      transactionRecords.value = res.data.records || [];
      pagination.total = res.data.total || 0;
      console.log('更新后的分页数据:', pagination);
    } else {
      transactionRecords.value = [];
      pagination.total = 0;
    }
  } catch (error) {
    console.error('加载交易记录失败:', error);
    ElMessage.error('加载交易记录失败');
    transactionRecords.value = [];
    pagination.total = 0;
  } finally {
    tableLoading.value = false;
  }
};

// 查看交易详情
const viewTransactionDetail = async (record: TransactionRecord) => {
  try {
    const res = await getTransactionDetail(record.id);
    if (res && res.data) {
      currentTransaction.value = res.data;
      detailDialogVisible.value = true;
    } else {
      ElMessage.warning('获取交易详情失败');
    }
  } catch (error) {
    console.error('获取交易详情失败:', error);
    ElMessage.error('获取交易详情失败');
  }
};

// 处理提现请求
const handleWithdrawal = (id: number | string, status: string) => {
  ElMessageBox.confirm(
    `确定要将提现请求标记为${status === '已完成' ? '已完成' : '处理中'}吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      const res = await updateTransactionStatus(id, status);
      if (res && res.code === 1) {
        ElMessage.success('操作成功');
        // 重新加载数据
        loadTransactions();
        // 如果正在查看详情，关闭详情弹窗
        if (detailDialogVisible.value) {
          detailDialogVisible.value = false;
        }
      } else {
        ElMessage.error(res?.msg || '操作失败');
      }
    } catch (error) {
      console.error('更新交易状态失败:', error);
      ElMessage.error('操作失败');
    }
  }).catch(() => {
    // 用户取消操作
  });
};

// 应用筛选条件
const applyFilters = () => {
  pagination.currentPage = 1;
  loadTransactions();
};

// 重置筛选条件
const resetFilters = () => {
  filters.status = '';
  filters.type = '';
  filters.minAmount = '';
  filters.maxAmount = '';
  filters.startTime = '';
  filters.endTime = '';
  filters.searchKeyword = '';
  
  pagination.currentPage = 1;
  loadTransactions();
  
  ElMessage.info('已重置筛选条件');
};

// 搜索交易记录
const searchTransactions = () => {
  pagination.currentPage = 1;
  loadTransactions();
};

// 处理页码变化
const handleCurrentChange = (val: number) => {
  console.log('页码变化:', val);
  pagination.currentPage = val;
  loadTransactions();
};

// 处理每页条数变化
const handleSizeChange = (val: number) => {
  console.log('每页条数变化:', val);
  pagination.pageSize = val;
  pagination.currentPage = 1;
  loadTransactions();
};

// 导出财务数据 (仅显示消息，未实际实现)
const exportFinanceData = () => {
  ElMessage.success('财务数据导出功能开发中');
};

// 获取状态样式类
const getStatusClass = (status: string) => {
  switch (status) {
    case '已完成':
      return 'status-completed';
    case '处理中':
      return 'status-pending';
    default:
      return 'status-unknown';
  }
};

// 获取类型样式类
const getTypeClass = (type: string) => {
  switch (type) {
    case '充值':
      return 'type-deposit';
    case '提现':
      return 'type-withdraw';
    case '退款':
      return 'type-refund';
    default:
      return 'type-unknown';
  }
};

// 获取金额显示
const getAmountDisplay = (amount: number, type: string) => {
  const symbol = type === '充值' ? '+' : (type === '提现' || type === '退款') ? '-' : '';
  return `${symbol}¥${Math.abs(amount)}`;
};

// 获取金额样式类
const getAmountClass = (type: string) => {
  return type === '充值' ? 'amount-positive' : (type === '提现' || type === '退款') ? 'amount-negative' : '';
};

// 格式化时间
const formatDateTime = (datetime: string | null | undefined) => {
  if (!datetime) return '-';
  return new Date(datetime).toLocaleString('zh-CN', { 
    year: 'numeric', 
    month: '2-digit', 
    day: '2-digit',
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false
  });
};

// 初始加载
onMounted(() => {
  console.log('组件挂载，开始加载数据');
  loadFinanceStatistics();
  loadTransactions();
});
</script>

<template>
  <div class="finance-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">财务管理</div>
      <div class="page-actions">
        <el-button :icon="Download" @click="exportFinanceData">导出数据</el-button>
      </div>
    </div>
    
    <!-- 财务概览 -->
    <div class="finance-overview">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="finance-card">
            <div class="card-content">
              <div class="card-title">本月平台收入</div>
              <div class="card-value">¥{{ financeStats.monthlyIncome.toLocaleString() }}</div>
              <div class="card-trend">本月平台总收入</div>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="6">
          <el-card class="finance-card">
            <div class="card-content">
              <div class="card-title">本月充值总额</div>
              <div class="card-value">¥{{ financeStats.monthlyRecharge.toLocaleString() }}</div>
              <div class="card-trend">本月用户充值总额</div>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="6">
          <el-card class="finance-card">
            <div class="card-content">
              <div class="card-title">本月提现总额</div>
              <div class="card-value">¥{{ financeStats.monthlyWithdrawal.toLocaleString() }}</div>
              <div class="card-trend">本月提现总额</div>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="6">
          <el-card class="finance-card">
            <div class="card-content">
              <div class="card-title">待处理提现</div>
              <div class="card-value">{{ financeStats.pendingWithdrawals }}笔</div>
              <div class="card-trend">待处理的提现申请</div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    
    <!-- 筛选栏 -->
    <div class="filter-section">
      <el-row :gutter="20">
        <el-col :xs="24" :sm="18" :md="16" :lg="16">
          <el-form :inline="true" class="filter-form">
            <el-form-item label="类型">
              <el-select v-model="filters.type" placeholder="选择类型" style="width: 110px">
                <el-option label="全部" value=""></el-option>
                <el-option label="充值" value="充值"></el-option>
                <el-option label="提现" value="提现"></el-option>
                <el-option label="退款" value="退款"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="状态">
              <el-select v-model="filters.status" placeholder="选择状态" style="width: 110px">
                <el-option label="全部" value=""></el-option>
                <el-option label="已完成" value="已完成"></el-option>
                <el-option label="处理中" value="处理中"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="金额">
              <el-input-number v-model="filters.minAmount" placeholder="最小金额" :min="0" :precision="2" style="width: 120px" />
              <span style="margin: 0 5px">-</span>
              <el-input-number v-model="filters.maxAmount" placeholder="最大金额" :min="0" :precision="2" style="width: 120px" />
            </el-form-item>
            
            <el-form-item>
              <el-button type="primary" @click="applyFilters">筛选</el-button>
              <el-button @click="resetFilters">重置</el-button>
            </el-form-item>
          </el-form>
        </el-col>
        
        <el-col :xs="24" :sm="6" :md="8" :lg="8">
          <div class="search-box">
            <el-input 
              v-model="filters.searchKeyword" 
              placeholder="搜索用户名" 
              :prefix-icon="Search"
              @keyup.enter="searchTransactions"
            >
              <template #append>
                <el-button @click="searchTransactions">搜索</el-button>
              </template>
            </el-input>
          </div>
        </el-col>
      </el-row>
    </div>
    
    <!-- 财务表格 -->
    <div style="background: #fff; border-radius: 4px; margin-bottom: 20px; overflow: hidden;">
      <el-table 
        :data="transactionRecords" 
        stripe 
        style="width: 100%; margin-bottom: 0;" 
        v-loading="tableLoading" 
        border
      >
        <el-table-column prop="id" label="交易ID" min-width="80" fixed="left" />
        
        <el-table-column label="类型" width="100">
          <template #default="scope">
            <div :class="['transaction-type', getTypeClass(scope.row.type)]">
              {{ scope.row.type }}
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="用户" min-width="180">
          <template #default="scope">
            <div class="finance-user">
              <el-avatar :size="32" :src="scope.row.userAvatar || ''" />
              <div class="user-info">
                <div class="user-name">{{ scope.row.userName || '未知用户' }}</div>
                <div class="user-email">{{ scope.row.userEmail || '' }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="金额" min-width="120">
          <template #default="scope">
            <div :class="['finance-amount', getAmountClass(scope.row.type)]">
              {{ getAmountDisplay(scope.row.amount, scope.row.type) }}
            </div>
          </template>
        </el-table-column>
        
        <el-table-column prop="paymentMethod" label="支付方式" min-width="120" />
        
        <el-table-column label="状态" width="100">
          <template #default="scope">
            <el-tag
              :type="scope.row.status === '已完成' ? 'success' : 'warning'"
            >
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column label="创建时间" min-width="150">
          <template #default="scope">
            {{ formatDateTime(scope.row.createdAt) }}
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="140" fixed="right">
          <template #default="scope">
            <div class="operation-buttons">
              <el-button 
                type="primary" 
                :icon="View" 
                size="small" 
                @click="viewTransactionDetail(scope.row)"
              >
                查看
              </el-button>
              
              <el-button 
                v-if="scope.row.type === '提现' && scope.row.status === '处理中'"
                type="success" 
                size="small" 
                @click="handleWithdrawal(scope.row.id, '已完成')"
              >
                处理
                </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 自定义分页 -->
      <div style="padding: 16px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #EBEEF5;">
        <span>共 {{ pagination.total }} 条记录</span>
        
        <div style="display: flex; align-items: center;">
          <span style="margin-right: 10px;">每页显示:</span>
          <el-select v-model="pagination.pageSize" style="width: 100px; margin-right: 20px;" @change="handleSizeChange">
            <el-option v-for="size in [10, 20, 50, 100]" :key="size" :value="size" :label="`${size}条/页`"></el-option>
          </el-select>
          
          <el-button :disabled="pagination.currentPage <= 1" @click="handleCurrentChange(pagination.currentPage - 1)">上一页</el-button>
          <span style="margin: 0 10px;">第 {{ pagination.currentPage }} 页 / 共 {{ Math.ceil(pagination.total / pagination.pageSize) || 1 }} 页</span>
          <el-button :disabled="pagination.currentPage >= Math.ceil(pagination.total / pagination.pageSize)" @click="handleCurrentChange(pagination.currentPage + 1)">下一页</el-button>
        </div>
      </div>
    </div>
    
    <!-- 无数据提示 -->
    <el-empty v-if="transactionRecords.length === 0 && !tableLoading" description="暂无财务记录" :image-size="200"></el-empty>
    
    <!-- 财务详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="交易详情"
      width="600px"
    >
      <div v-if="currentTransaction" class="finance-detail">
        <div class="detail-section">
          <div class="section-title">基本信息</div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="交易ID">{{ currentTransaction.id }}</el-descriptions-item>
            <el-descriptions-item label="交易类型">{{ currentTransaction.type }}</el-descriptions-item>
            <el-descriptions-item label="创建时间">{{ formatDateTime(currentTransaction.createdAt) }}</el-descriptions-item>
            <el-descriptions-item label="完成时间">{{ formatDateTime(currentTransaction.completedAt) || '-' }}</el-descriptions-item>
            <el-descriptions-item label="交易状态">
              <el-tag
                :type="currentTransaction.status === '已完成' ? 'success' : 'warning'"
              >
                {{ currentTransaction.status }}
              </el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-section">
          <div class="section-title">交易信息</div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="金额">
              <span :class="getAmountClass(currentTransaction.type)">
                {{ getAmountDisplay(currentTransaction.amount, currentTransaction.type) }}
              </span>
            </el-descriptions-item>
            <el-descriptions-item label="支付方式">{{ currentTransaction.paymentMethod || '-' }}</el-descriptions-item>
            <el-descriptions-item label="用户姓名">{{ currentTransaction.userName }}</el-descriptions-item>
            <el-descriptions-item label="用户邮箱">{{ currentTransaction.userEmail || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-section" v-if="currentTransaction.description">
          <div class="section-title">交易描述</div>
          <div class="detail-note">{{ currentTransaction.description }}</div>
        </div>
      </div>
      
      <template #footer>
        <div class="dialog-footer">
          <el-button 
            v-if="currentTransaction && currentTransaction.type === '提现' && currentTransaction.status === '处理中'"
            type="success"
            @click="handleWithdrawal(currentTransaction.id, '已完成')"
          >
            批准提现
          </el-button>
          <el-button @click="detailDialogVisible = false">关闭</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.finance-page {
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

.finance-overview {
  margin-bottom: 20px;
}

.finance-card {
  height: 100%;
}

.card-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-title {
  font-size: 14px;
  color: #606266;
  margin-bottom: 10px;
}

.card-value {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 10px;
}

.card-trend {
  font-size: 13px;
  color: #606266;
  display: flex;
  align-items: center;
  gap: 4px;
}

.trend-up {
  color: #67c23a;
}

.trend-down {
  color: #f56c6c;
}

.filter-section {
  margin-bottom: 20px;
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
}

.search-box {
  width: 100%;
}

.table-wrapper {
  background-color: #fff;
  border-radius: 4px;
  margin-bottom: 20px;
  padding: 0;
}

.finance-user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-weight: 500;
}

.user-email {
  font-size: 12px;
  color: #909399;
}

.finance-amount {
  font-weight: 600;
}

.amount-positive {
  color: #67c23a;
}

.amount-negative {
  color: #f56c6c;
}

.operation-buttons {
  display: flex;
  gap: 8px;
}

.transaction-type {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  color: white;
  text-align: center;
}

.type-deposit {
  background-color: #67c23a;
}

.type-withdraw {
  background-color: #f56c6c;
}

.type-refund {
  background-color: #e6a23c;
}

.type-unknown {
  background-color: #909399;
}

.finance-detail {
  max-height: 500px;
  overflow-y: auto;
}

.detail-section {
  margin-bottom: 20px;
}

.section-title {
  font-weight: 600;
  margin-bottom: 10px;
  padding-bottom: 5px;
  border-bottom: 1px solid #ebeef5;
}

.detail-note {
  background-color: #f5f7fa;
  padding: 10px;
  border-radius: 4px;
  font-size: 14px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.mt-4 {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
  padding: 10px 0;
}

@media (max-width: 768px) {
  .filter-section {
    flex-direction: column;
  }
  
  .search-box {
    margin-top: 10px;
    width: 100%;
  }
  
  .finance-overview .el-col {
    margin-bottom: 10px;
  }
}
</style> 