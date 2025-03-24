<script setup lang="ts">
import { ref, reactive } from 'vue';
import { Search, Download, View, ArrowRight, ArrowDown } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';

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
  time: string;
  status: string;
  statusName: string;
  platformFee?: string;
  feePercentage?: string;
  actualIncome?: string;
  review?: {
    rating: string;
    comment: string;
  };
}

// 过滤条件
const filters = reactive({
  status: 'all',
  timeRange: 'all',
  amountRange: 'all',
  searchQuery: ''
});

// 自定义日期范围
const customDateRange = ref([]);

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
  { value: 'completed', label: '已完成' },
  { value: 'pending', label: '进行中' },
  { value: 'cancelled', label: '已取消' },
  { value: 'refunded', label: '已退款' }
];

// 时间范围选项
const timeRangeOptions = [
  { value: 'all', label: '全部时间' },
  { value: 'today', label: '今天' },
  { value: 'week', label: '本周' },
  { value: 'month', label: '本月' },
  { value: 'custom', label: '自定义' }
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
const transactionsList = ref<Transaction[]>([
  {
    id: 'TX202308150001',
    skill: {
      name: 'Python数据分析入门到精通',
      type: 'teach',
      typeName: '我能教',
      icon: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      price: '25币/小时',
      duration: '1小时'
    },
    users: {
      teacher: {
        name: '李数据',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        email: 'lidata@example.com'
      },
      student: {
        name: '王学习',
        avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
        email: 'wangxuexi@example.com'
      }
    },
    amount: '25币',
    time: '2023-08-15 14:30',
    status: 'completed',
    statusName: '已完成',
    platformFee: '2.5币',
    feePercentage: '10%',
    actualIncome: '22.5币',
    review: {
      rating: '4.5/5',
      comment: '老师讲解很清晰，知识点覆盖得很全面，对初学者非常友好。希望有进阶课程。'
    }
  },
  {
    id: 'TX202308140002',
    skill: {
      name: '商业计划书撰写指导',
      type: 'teach',
      typeName: '我能教',
      icon: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      price: '30币/小时',
      duration: '1小时'
    },
    users: {
      teacher: {
        name: '赵专家',
        avatar: 'https://randomuser.me/api/portraits/women/42.jpg',
        email: 'zhaozj@example.com'
      },
      student: {
        name: '钱创业',
        avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
        email: 'qiancy@example.com'
      }
    },
    amount: '30币',
    time: '2023-08-14 10:15',
    status: 'pending',
    statusName: '进行中'
  },
  {
    id: 'TX202308130003',
    skill: {
      name: '高效学习方法指导',
      type: 'learn',
      typeName: '想学习',
      icon: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      price: '18币/小时',
      duration: '1小时'
    },
    users: {
      teacher: {
        name: '孙老师',
        avatar: 'https://randomuser.me/api/portraits/men/42.jpg',
        email: 'sunls@example.com'
      },
      student: {
        name: '周同学',
        avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
        email: 'zhoutx@example.com'
      }
    },
    amount: '18币',
    time: '2023-08-13 16:45',
    status: 'cancelled',
    statusName: '已取消'
  },
  {
    id: 'TX202308120004',
    skill: {
      name: '居家健身计划指导',
      type: 'teach',
      typeName: '我能教',
      icon: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      price: '25币/小时',
      duration: '1小时'
    },
    users: {
      teacher: {
        name: '吴健身',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        email: 'wujs@example.com'
      },
      student: {
        name: '郑减肥',
        avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
        email: 'zhengjf@example.com'
      }
    },
    amount: '25币',
    time: '2023-08-12 09:30',
    status: 'refunded',
    statusName: '已退款'
  }
]);

// 当前查看的交易详情
const currentTransaction = ref<Transaction | null>(null);
const detailDialogVisible = ref(false);

// 确认对话框
const confirmDialogVisible = ref(false);
const confirmDialogTitle = ref('');
const confirmDialogContent = ref('');
const confirmDialogAction = ref('');
const confirmDialogTransactionId = ref('');

// 查看交易详情
const viewTransactionDetail = (transaction: Transaction) => {
  currentTransaction.value = transaction;
  detailDialogVisible.value = true;
};

// 导出交易数据
const exportTransactions = () => {
  ElMessage.success('开始导出交易数据，请稍候...');
  // 导出逻辑
  setTimeout(() => {
    ElMessage.success('交易数据导出成功');
  }, 1500);
};

// 搜索交易
const searchTransactions = () => {
  tableLoading.value = true;
  ElMessage.success('搜索中...');
  // 搜索逻辑
  setTimeout(() => {
    tableLoading.value = false;
    ElMessage.success('搜索完成');
  }, 1000);
};

// 重置筛选条件
const resetFilters = () => {
  filters.status = 'all';
  filters.timeRange = 'all';
  filters.amountRange = 'all';
  filters.searchQuery = '';
  customDateRange.value = [];
  ElMessage.info('已重置筛选条件');
};

// 页码变化
const handlePageChange = (page: number) => {
  pagination.currentPage = page;
  tableLoading.value = true;
  // 加载对应页码的数据
  setTimeout(() => {
    tableLoading.value = false;
    ElMessage.success(`已加载第 ${page} 页数据`);
  }, 800);
};

// 处理每页条数变化
const handleSizeChange = (size: number) => {
  pagination.pageSize = size;
  pagination.currentPage = 1;
  tableLoading.value = true;
  // 加载对应页码的数据
  setTimeout(() => {
    tableLoading.value = false;
    ElMessage.success(`已更新每页显示 ${size} 条数据`);
  }, 800);
};

// 处理交易状态变更
const handleTransactionAction = (action: string, transaction: Transaction) => {
  if (action === 'complete') {
    showConfirmDialog('确认完成交易', `确定要将交易 ${transaction.id} 标记为已完成吗？`, 'complete', transaction.id);
  } else if (action === 'cancel') {
    showConfirmDialog('取消交易', `确定要取消交易 ${transaction.id} 吗？`, 'cancel', transaction.id);
  } else if (action === 'refund') {
    showConfirmDialog('申请退款', `确定要为交易 ${transaction.id} 申请退款吗？`, 'refund', transaction.id);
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
const confirmAction = () => {
  const action = confirmDialogAction.value;
  const transactionId = confirmDialogTransactionId.value;
  
  // 模拟API调用
  setTimeout(() => {
    const index = transactionsList.value.findIndex(t => t.id === transactionId);
    if (index !== -1) {
      const transaction = { ...transactionsList.value[index] };
      
      if (action === 'complete') {
        transaction.status = 'completed';
        transaction.statusName = '已完成';
        ElMessage.success('交易已标记为完成');
      } else if (action === 'cancel') {
        transaction.status = 'cancelled';
        transaction.statusName = '已取消';
        ElMessage.warning('交易已取消');
      } else if (action === 'refund') {
        transaction.status = 'refunded';
        transaction.statusName = '已退款';
        ElMessage.info('退款申请已提交');
      }
      
      transactionsList.value[index] = transaction;
    }
    
    confirmDialogVisible.value = false;
  }, 1000);
};

// 联系用户
const contactUser = (transaction: Transaction) => {
  ElMessage.info(`即将联系交易相关用户，邮件将发送至：${transaction.users.teacher.email} 和 ${transaction.users.student.email}`);
};

// 导出交易详情
const exportTransactionDetail = (transaction: Transaction) => {
  ElMessage.success(`正在导出交易 ${transaction.id} 的详细信息...`);
  setTimeout(() => {
    ElMessage.success('导出成功');
  }, 1000);
};
</script>

<template>
  <div class="transactions-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">交易管理</div>
      <div class="header-actions">
        <el-button :icon="Download" @click="exportTransactions">导出数据</el-button>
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
          
          <el-form-item label="交易时间">
            <el-select v-model="filters.timeRange" placeholder="选择时间范围" style="width: 140px">
              <el-option 
                v-for="item in timeRangeOptions" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
            
            <el-date-picker
              v-if="filters.timeRange === 'custom'"
              v-model="customDateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              format="YYYY-MM-DD"
              style="margin-left: 10px; width: 260px"
            />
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
        <el-input 
          v-model="filters.searchQuery" 
          placeholder="搜索交易ID、技能或用户" 
          :prefix-icon="Search"
          @keyup.enter="searchTransactions"
          style="width: 300px"
        >
          <template #append>
            <el-button @click="searchTransactions">搜索</el-button>
          </template>
        </el-input>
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
      <el-table-column label="技能信息" min-width="250">
        <template #default="{ row }">
          <div class="transaction-skill">
            <div class="skill-icon">
              <el-image :src="row.skill.icon" fit="cover" :preview-src-list="[row.skill.icon]" />
            </div>
            <div class="skill-info">
              <div class="skill-title">{{ row.skill.name }}</div>
              <div class="skill-type" :class="row.skill.type === 'teach' ? 'type-teach' : 'type-learn'">
                {{ row.skill.typeName }}
              </div>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="交易双方" min-width="200">
        <template #default="{ row }">
          <div class="transaction-users">
            <div class="user-info-compact">
              <el-avatar :size="30" :src="row.users.teacher.avatar" />
              <span class="user-name-compact">{{ row.users.teacher.name }}</span>
            </div>
            <div class="transaction-arrow">
              <el-icon><ArrowRight /></el-icon>
            </div>
            <div class="user-info-compact">
              <el-avatar :size="30" :src="row.users.student.avatar" />
              <span class="user-name-compact">{{ row.users.student.name }}</span>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="交易金额" min-width="100">
        <template #default="{ row }">
          <div class="transaction-amount">{{ row.amount }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="time" label="交易时间" min-width="150" />
      <el-table-column label="状态" min-width="100">
        <template #default="{ row }">
          <div class="transaction-status" :class="`status-${row.status}`">
            {{ row.statusName }}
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
                  <el-dropdown-item v-if="row.status === 'pending'" @click="handleTransactionAction('complete', row)">确认完成</el-dropdown-item>
                  <el-dropdown-item v-if="row.status === 'pending'" @click="handleTransactionAction('cancel', row)">取消交易</el-dropdown-item>
                  <el-dropdown-item v-if="row.status === 'completed'" @click="handleTransactionAction('refund', row)">申请退款</el-dropdown-item>
                  <el-dropdown-item divided @click="contactUser(row)">联系用户</el-dropdown-item>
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
        共 {{ pagination.total }} 条
      </div>
      <div class="pagination-size-select">
        <el-select v-model="pagination.pageSize" @change="handleSizeChange" size="small">
          <el-option
            v-for="item in pagination.pageSizes"
            :key="item"
            :label="`${item}条/页`"
            :value="item"
          />
        </el-select>
      </div>
      <el-pagination
        v-model:current-page="pagination.currentPage"
        :page-size="pagination.pageSize"
        :total="pagination.total"
        layout="prev, pager, next"
        @current-change="handlePageChange"
        background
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
            <el-descriptions-item label="交易时间">{{ currentTransaction.time }}</el-descriptions-item>
            <el-descriptions-item label="交易状态">
              <div class="transaction-status" :class="`status-${currentTransaction.status}`">
                {{ currentTransaction.statusName }}
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="交易金额">{{ currentTransaction.amount }}</el-descriptions-item>
            <el-descriptions-item v-if="currentTransaction.platformFee" label="平台抽成">
              {{ currentTransaction.platformFee }} ({{ currentTransaction.feePercentage }})
            </el-descriptions-item>
            <el-descriptions-item v-if="currentTransaction.actualIncome" label="实际收入">
              {{ currentTransaction.actualIncome }}
            </el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-section">
          <div class="detail-title">技能信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="技能名称">{{ currentTransaction.skill.name }}</el-descriptions-item>
            <el-descriptions-item label="技能类型">
              <div class="skill-type" :class="currentTransaction.skill.type === 'teach' ? 'type-teach' : 'type-learn'">
                {{ currentTransaction.skill.typeName }}
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="技能价格">{{ currentTransaction.skill.price }}</el-descriptions-item>
            <el-descriptions-item label="课程时长">{{ currentTransaction.skill.duration }}</el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-section">
          <div class="detail-title">交易双方</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="教授方">
              <div class="user-info">
                <el-avatar :size="40" :src="currentTransaction.users.teacher.avatar" />
                <div>
                  {{ currentTransaction.users.teacher.name }} ({{ currentTransaction.users.teacher.email }})
                </div>
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="学习方">
              <div class="user-info">
                <el-avatar :size="40" :src="currentTransaction.users.student.avatar" />
                <div>
                  {{ currentTransaction.users.student.name }} ({{ currentTransaction.users.student.email }})
                </div>
              </div>
            </el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div v-if="currentTransaction.review" class="detail-section">
          <div class="detail-title">课程评价</div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="评分">{{ currentTransaction.review.rating }}</el-descriptions-item>
            <el-descriptions-item label="评价内容">{{ currentTransaction.review.comment }}</el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-actions">
          <el-button v-if="currentTransaction.status === 'pending'" type="success" @click="handleTransactionAction('complete', currentTransaction)">确认完成交易</el-button>
          <el-button v-if="currentTransaction.status === 'pending'" type="danger" @click="handleTransactionAction('cancel', currentTransaction)">取消交易</el-button>
          <el-button v-if="currentTransaction.status === 'completed'" type="warning" @click="handleTransactionAction('refund', currentTransaction)">申请退款</el-button>
          <el-button v-if="currentTransaction.status === 'pending' || currentTransaction.status === 'completed'" type="primary" @click="contactUser(currentTransaction)">联系用户</el-button>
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
  min-width: 300px;
  margin-top: 10px;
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
  align-items: center;
  gap: 10px;
}

.skill-icon {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  overflow: hidden;
}

.skill-info {
  display: flex;
  flex-direction: column;
}

.skill-title {
  font-weight: 500;
  margin-bottom: 5px;
}

.skill-type {
  display: inline-block;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
  color: white;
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
  justify-content: flex-end;
  margin-top: 20px;
  align-items: center;
  gap: 15px;
}

.pagination-info {
  color: #606266;
  font-size: 14px;
}

.pagination-size-select {
  width: 100px;
}

.pagination-size-select :deep(.el-input__inner) {
  text-align: center;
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

.transaction-detail {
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

.confirm-dialog-content {
  margin: 20px 0;
  color: #606266;
}

.transaction-detail-dialog :deep(.el-dialog__body) {
  padding-top: 10px;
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
}
</style> 