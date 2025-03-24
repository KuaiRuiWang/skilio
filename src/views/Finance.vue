<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { Download, Plus, Search, View, ArrowUp, ArrowDown, Money, Wallet, Check, Close } from '@element-plus/icons-vue';
import * as echarts from 'echarts';

// 定义财务记录接口
interface FinanceRecord {
  id: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string;
  };
  amount: number;
  paymentMethod: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
  type: 'deposit' | 'withdraw' | 'income' | 'adjustment';
  details?: {
    createTime: string;
    completeTime?: string;
    thirdPartyOrderId?: string;
    coinValue?: number;
    reason?: string;
    note?: string;
  };
}

// 财务统计数据
const financeStats = reactive({
  monthlyIncome: 15280,
  monthlyIncomeChange: 12,
  monthlyDeposit: 28450,
  monthlyDepositChange: 8,
  monthlyWithdraw: 12680,
  monthlyWithdrawChange: 3,
  pendingWithdraw: 8,
  pendingWithdrawAmount: 4250
});

// 当前选中的选项卡
const activeTab = ref('deposit');

// 分页数据
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 42,
  pageSizes: [10, 20, 50, 100]
});

// 筛选条件
const filters = reactive({
  status: 'all',
  timeRange: 'all',
  amountRange: 'all',
  searchKeyword: '',
  dateRange: [] as string[] // 自定义日期范围
});

// 模拟财务记录数据
const financeRecords = ref<FinanceRecord[]>([
  {
    id: 'CR202308150001',
    user: {
      id: 'USER10023',
      name: '李小明',
      email: 'li@example.com',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    amount: 100,
    paymentMethod: '支付宝',
    timestamp: '2023-08-15 14:30',
    status: 'completed',
    type: 'deposit',
    details: {
      createTime: '2023-08-15 14:30:25',
      completeTime: '2023-08-15 14:31:08',
      thirdPartyOrderId: '2023081514302500001',
      coinValue: 100,
      note: '用户通过移动端APP完成充值，充值后账户余额为125币。'
    }
  },
  {
    id: 'CR202308140002',
    user: {
      id: 'USER10045',
      name: '赵教育',
      email: 'zhao@example.com',
      avatar: 'https://randomuser.me/api/portraits/women/42.jpg'
    },
    amount: 200,
    paymentMethod: '微信支付',
    timestamp: '2023-08-14 10:15',
    status: 'completed',
    type: 'deposit',
    details: {
      createTime: '2023-08-14 10:15:00',
      completeTime: '2023-08-14 10:16:30',
      thirdPartyOrderId: '2023081410150000022',
      coinValue: 200
    }
  },
  {
    id: 'CR202308130003',
    user: {
      id: 'USER10018',
      name: '王数据',
      email: 'wang@example.com',
      avatar: 'https://randomuser.me/api/portraits/men/22.jpg'
    },
    amount: 50,
    paymentMethod: '支付宝',
    timestamp: '2023-08-13 16:45',
    status: 'pending',
    type: 'deposit',
    details: {
      createTime: '2023-08-13 16:45:10',
      thirdPartyOrderId: '2023081316451000033'
    }
  },
  {
    id: 'CR202308120004',
    user: {
      id: 'USER10060',
      name: '钱多多',
      email: 'qian@example.com',
      avatar: 'https://randomuser.me/api/portraits/men/52.jpg'
    },
    amount: 500,
    paymentMethod: '微信支付',
    timestamp: '2023-08-12 09:30',
    status: 'failed',
    type: 'deposit',
    details: {
      createTime: '2023-08-12 09:30:22',
      thirdPartyOrderId: '2023081209302200044',
      note: '支付失败，用户取消支付'
    }
  },
  {
    id: 'WD202308110005',
    user: {
      id: 'USER10032',
      name: '张老师',
      email: 'zhang@example.com',
      avatar: 'https://randomuser.me/api/portraits/men/28.jpg'
    },
    amount: -300,
    paymentMethod: '银行卡',
    timestamp: '2023-08-11 15:20',
    status: 'completed',
    type: 'withdraw',
    details: {
      createTime: '2023-08-11 15:20:00',
      completeTime: '2023-08-11 15:50:30',
      thirdPartyOrderId: '2023081115200000055',
      note: '提现到招商银行(尾号3344)'
    }
  }
]);

// 当前查看的财务记录详情
const currentRecord = ref<FinanceRecord | null>(null);
const detailDialogVisible = ref(false);

// 调整账户对话框
const adjustmentDialogVisible = ref(false);
const adjustmentForm = reactive({
  userId: '',
  username: '',
  amount: 0,
  reason: '',
  note: ''
});
const adjustmentLoading = ref(false);
const adjustmentRules = {
  userId: [{ required: true, message: '请输入用户ID', trigger: 'blur' }],
  amount: [
    { required: true, message: '请输入调整金额', trigger: 'blur' },
    { type: 'number', message: '金额必须为数字', trigger: 'blur' }
  ],
  reason: [{ required: true, message: '请选择调整原因', trigger: 'change' }]
};
const adjustmentReasons = [
  { value: 'reward', label: '奖励发放' },
  { value: 'refund', label: '退款处理' },
  { value: 'compensation', label: '赔偿补偿' },
  { value: 'correction', label: '信息修正' },
  { value: 'other', label: '其他' }
];

// 查找用户
const searchUserTimeout = ref<number | null>(null);
const searchUserLoading = ref(false);
const userSearchResults = ref<Array<{id: string, name: string, email: string}>>([]);
const userSearchVisible = ref(false);

// 查看财务记录详情
const viewRecordDetail = (record: FinanceRecord) => {
  currentRecord.value = record;
  detailDialogVisible.value = true;
};

// 导出财务数据
const exportFinanceData = () => {
  ElMessage.success('财务数据已导出');
};

// 添加手动调整
const addAdjustment = () => {
  adjustmentDialogVisible.value = true;
  resetAdjustmentForm();
};

// 重置调整表单
const resetAdjustmentForm = () => {
  adjustmentForm.userId = '';
  adjustmentForm.username = '';
  adjustmentForm.amount = 0;
  adjustmentForm.reason = '';
  adjustmentForm.note = '';
};

// 搜索用户
const searchUser = (query: string) => {
  if (searchUserTimeout.value) {
    clearTimeout(searchUserTimeout.value);
  }
  if (query.length < 2) {
    userSearchResults.value = [];
    userSearchVisible.value = false;
    return;
  }
  
  searchUserLoading.value = true;
  searchUserTimeout.value = setTimeout(() => {
    // 模拟API调用
    const results = [
      { id: 'USER10025', name: '李数据', email: 'li@example.com' },
      { id: 'USER10045', name: '赵教育', email: 'zhao@example.com' },
      { id: 'USER10018', name: '王数据', email: 'wang@example.com' },
      { id: 'USER10060', name: '钱多多', email: 'qian@example.com' }
    ].filter(user => 
      user.id.includes(query) || 
      user.name.includes(query) || 
      user.email.includes(query)
    );
    
    userSearchResults.value = results;
    userSearchVisible.value = results.length > 0;
    searchUserLoading.value = false;
  }, 500);
};

// 选择用户
const selectUser = (user: {id: string, name: string}) => {
  adjustmentForm.userId = user.id;
  adjustmentForm.username = user.name;
  userSearchVisible.value = false;
};

// 提交调整表单
const submitAdjustment = (formEl: any) => {
  if (!formEl) return;
  
  formEl.validate((valid: boolean) => {
    if (valid) {
      adjustmentLoading.value = true;
      
      // 模拟API调用
      setTimeout(() => {
        // 创建新调整记录并添加到记录列表
        const newRecord: FinanceRecord = {
          id: `AD${new Date().getTime().toString().substring(0, 10)}`,
          user: {
            id: adjustmentForm.userId,
            name: adjustmentForm.username,
            email: `${adjustmentForm.userId.toLowerCase()}@example.com`,
            avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
          },
          amount: adjustmentForm.amount,
          paymentMethod: '手动调整',
          timestamp: new Date().toLocaleString('zh-CN', { hour12: false }),
          status: 'completed',
          type: 'adjustment',
          details: {
            createTime: new Date().toLocaleString('zh-CN', { hour12: false }),
            completeTime: new Date().toLocaleString('zh-CN', { hour12: false }),
            reason: adjustmentForm.reason,
            note: adjustmentForm.note
          }
        };
        
        financeRecords.value.unshift(newRecord);
        ElMessage.success('账户调整成功');
        adjustmentDialogVisible.value = false;
        adjustmentLoading.value = false;
        
        // 如果当前在调整选项卡，就切换到调整选项卡
        if (activeTab.value !== 'adjustment') {
          activeTab.value = 'adjustment';
        }
      }, 1000);
    }
  });
};

// 批准提现请求
const approveWithdraw = (record: FinanceRecord) => {
  if (record.status !== 'pending' || record.type !== 'withdraw') return;
  
  ElMessage.info('正在处理提现请求...');
  // 模拟API调用
  setTimeout(() => {
    const index = financeRecords.value.findIndex(r => r.id === record.id);
    if (index !== -1) {
      financeRecords.value[index] = {
        ...financeRecords.value[index],
        status: 'completed',
        details: {
          ...financeRecords.value[index].details,
          completeTime: new Date().toLocaleString('zh-CN', { hour12: false })
        }
      } as FinanceRecord;
      ElMessage.success('提现请求已批准');
    }
  }, 800);
};

// 拒绝提现请求
const rejectWithdraw = (record: FinanceRecord) => {
  if (record.status !== 'pending' || record.type !== 'withdraw') return;
  
  ElMessage.info('正在拒绝提现请求...');
  // 模拟API调用
  setTimeout(() => {
    const index = financeRecords.value.findIndex(r => r.id === record.id);
    if (index !== -1) {
      financeRecords.value[index] = {
        ...financeRecords.value[index],
        status: 'failed',
        details: {
          ...financeRecords.value[index].details,
          completeTime: new Date().toLocaleString('zh-CN', { hour12: false }),
          note: '提现请求被管理员拒绝'
        }
      } as FinanceRecord;
      ElMessage.warning('提现请求已拒绝');
    }
  }, 800);
};

// 切换选项卡
const switchTab = (tab: any) => {
  // 重置分页
  pagination.currentPage = 1;
  // 这里应该重新加载对应类型的数据
};

// 应用筛选条件
const applyFilters = () => {
  // 应用筛选逻辑，重新加载数据
  ElMessage.success('筛选条件已应用');
};

// 重置筛选条件
const resetFilters = () => {
  filters.status = 'all';
  filters.timeRange = 'all';
  filters.amountRange = 'all';
  filters.searchKeyword = '';
  filters.dateRange = [];
  ElMessage.info('已重置筛选条件');
};

// 搜索财务记录
const searchRecords = () => {
  // 搜索逻辑
  if (filters.searchKeyword) {
    ElMessage.success(`正在搜索: ${filters.searchKeyword}`);
  }
};

// 处理页码变化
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

// 获取状态样式类
const getStatusClass = (status: string) => {
  switch (status) {
    case 'completed':
      return 'status-completed';
    case 'pending':
      return 'status-pending';
    case 'failed':
      return 'status-failed';
    default:
      return '';
  }
};

// 获取金额显示
const getAmountDisplay = (record: FinanceRecord) => {
  const symbol = record.type === 'deposit' ? '+' : (record.type === 'withdraw' ? '-' : '');
  return `${symbol}¥${Math.abs(record.amount)}`;
};

// 获取金额样式类
const getAmountClass = (record: FinanceRecord) => {
  return record.type === 'deposit' || record.type === 'income' 
    ? 'amount-positive' 
    : 'amount-negative';
};

// 表格加载状态
const tableLoading = ref(false);

// 图表引用和数据
const incomeChartRef = ref<HTMLElement | null>(null);
const depositChartRef = ref<HTMLElement | null>(null);
let incomeChart: echarts.ECharts | null = null;
let depositChart: echarts.ECharts | null = null;

// 设置时间范围
const timeRange = ref('month');

// 图表数据
const chartData = reactive({
  income: {
    months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    values: [12500, 13200, 14100, 13800, 14500, 15200, 15800, 15280, 16100, 17200, 18100, 19500]
  },
  deposit: {
    days: Array.from({ length: 30 }, (_, i) => `${i + 1}日`),
    values: Array.from({ length: 30 }, () => Math.floor(Math.random() * 1000 + 500))
  }
});

// 初始化图表
const initCharts = () => {
  if (incomeChartRef.value) {
    incomeChart = echarts.init(incomeChartRef.value);
    const option = {
      title: {
        text: '平台月度收入趋势',
        left: 'center'
      },
      tooltip: {
        trigger: 'axis',
        formatter: '{b}: {c} 元'
      },
      xAxis: {
        type: 'category',
        data: chartData.income.months
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          formatter: '{value} 元'
        }
      },
      series: [
        {
          data: chartData.income.values,
          type: 'line',
          smooth: true,
          lineStyle: {
            width: 3,
            color: '#409EFF'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: 'rgba(64, 158, 255, 0.8)'
                },
                {
                  offset: 1,
                  color: 'rgba(64, 158, 255, 0.1)'
                }
              ]
            }
          }
        }
      ]
    };
    incomeChart.setOption(option);
  }
  
  if (depositChartRef.value) {
    depositChart = echarts.init(depositChartRef.value);
    const option = {
      title: {
        text: '本月每日充值金额',
        left: 'center'
      },
      tooltip: {
        trigger: 'axis',
        formatter: '{b}: {c} 元'
      },
      xAxis: {
        type: 'category',
        data: chartData.deposit.days
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          formatter: '{value} 元'
        }
      },
      series: [
        {
          data: chartData.deposit.values,
          type: 'bar',
          barWidth: '60%',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: '#67C23A'
                },
                {
                  offset: 1,
                  color: '#95D475'
                }
              ]
            }
          }
        }
      ]
    };
    depositChart.setOption(option);
  }
};

// 处理窗口大小变化
const handleResize = () => {
  incomeChart?.resize();
  depositChart?.resize();
};

// 获取交易类型显示
const getTypeDisplay = (type: string) => {
  switch (type) {
    case 'deposit':
      return { name: '充值', class: 'type-deposit', icon: 'Plus' };
    case 'withdraw':
      return { name: '提现', class: 'type-withdraw', icon: 'Minus' };
    case 'income':
      return { name: '收入', class: 'type-income', icon: 'Money' };
    case 'adjustment':
      return { name: '调整', class: 'type-adjustment', icon: 'Setting' };
    default:
      return { name: '未知', class: '', icon: 'Info' };
  }
};

onMounted(() => {
  initCharts();
  window.addEventListener('resize', handleResize);
});
</script>

<template>
  <div class="finance-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">财务管理</div>
      <div class="page-actions">
        <el-button :icon="Download" @click="exportFinanceData">导出数据</el-button>
        <el-button type="primary" :icon="Plus" @click="addAdjustment">手动调整</el-button>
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
              <div class="card-trend trend-up">
                <el-icon><ArrowUp /></el-icon>
                {{ financeStats.monthlyIncomeChange }}% 较上月
              </div>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="6">
          <el-card class="finance-card">
            <div class="card-content">
              <div class="card-title">本月充值总额</div>
              <div class="card-value">¥{{ financeStats.monthlyDeposit.toLocaleString() }}</div>
              <div class="card-trend trend-up">
                <el-icon><ArrowUp /></el-icon>
                {{ financeStats.monthlyDepositChange }}% 较上月
              </div>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="6">
          <el-card class="finance-card">
            <div class="card-content">
              <div class="card-title">本月提现总额</div>
              <div class="card-value">¥{{ financeStats.monthlyWithdraw.toLocaleString() }}</div>
              <div class="card-trend trend-up">
                <el-icon><ArrowUp /></el-icon>
                {{ financeStats.monthlyWithdrawChange }}% 较上月
              </div>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="6">
          <el-card class="finance-card">
            <div class="card-content">
              <div class="card-title">待处理提现</div>
              <div class="card-value">{{ financeStats.pendingWithdraw }}笔</div>
              <div class="card-trend">
                总计 ¥{{ financeStats.pendingWithdrawAmount.toLocaleString() }}
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    
    <!-- 标签页 -->
    <div class="finance-tabs">
      <el-tabs v-model="activeTab" @tab-click="switchTab">
        <el-tab-pane label="充值记录" name="deposit"></el-tab-pane>
        <el-tab-pane label="提现记录" name="withdraw"></el-tab-pane>
        <el-tab-pane label="平台收入" name="income"></el-tab-pane>
        <el-tab-pane label="账户调整" name="adjustment"></el-tab-pane>
        <el-tab-pane label="财务统计" name="statistics"></el-tab-pane>
      </el-tabs>
    </div>
    
    <!-- 图表区域 (仅在财务统计选项卡显示) -->
    <div v-if="activeTab === 'statistics'" class="finance-charts">
      <el-row :gutter="20">
        <el-col :span="24">
          <el-card class="chart-card" shadow="hover">
            <div ref="incomeChartRef" class="chart-container"></div>
          </el-card>
        </el-col>
      </el-row>
      
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="24">
          <el-card class="chart-card" shadow="hover">
            <div ref="depositChartRef" class="chart-container"></div>
          </el-card>
        </el-col>
      </el-row>
      
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <el-card class="stat-card" shadow="hover">
            <template #header>
              <div class="stat-header">
                <span>收入统计</span>
                <el-select v-model="timeRange" placeholder="选择时间范围" size="small" style="width: 120px;">
                  <el-option label="今日" value="today"></el-option>
                  <el-option label="本周" value="week"></el-option>
                  <el-option label="本月" value="month"></el-option>
                  <el-option label="本年" value="year"></el-option>
                </el-select>
              </div>
            </template>
            <el-descriptions :column="1" border>
              <el-descriptions-item label="总收入">¥{{ financeStats.monthlyIncome.toLocaleString() }}</el-descriptions-item>
              <el-descriptions-item label="平台抽成">¥{{ Math.round(financeStats.monthlyIncome * 0.1).toLocaleString() }}</el-descriptions-item>
              <el-descriptions-item label="交易笔数">{{ Math.round(financeStats.monthlyIncome / 50) }}笔</el-descriptions-item>
              <el-descriptions-item label="平均单笔">¥{{ Math.round(financeStats.monthlyIncome / (financeStats.monthlyIncome / 50)).toLocaleString() }}</el-descriptions-item>
            </el-descriptions>
          </el-card>
        </el-col>
        
        <el-col :span="12">
          <el-card class="stat-card" shadow="hover">
            <template #header>
              <div class="stat-header">
                <span>充值统计</span>
                <el-select v-model="timeRange" placeholder="选择时间范围" size="small" style="width: 120px;">
                  <el-option label="今日" value="today"></el-option>
                  <el-option label="本周" value="week"></el-option>
                  <el-option label="本月" value="month"></el-option>
                  <el-option label="本年" value="year"></el-option>
                </el-select>
              </div>
            </template>
            <el-descriptions :column="1" border>
              <el-descriptions-item label="充值总额">¥{{ financeStats.monthlyDeposit.toLocaleString() }}</el-descriptions-item>
              <el-descriptions-item label="充值人数">{{ Math.round(financeStats.monthlyDeposit / 200) }}人</el-descriptions-item>
              <el-descriptions-item label="充值次数">{{ Math.round(financeStats.monthlyDeposit / 100) }}次</el-descriptions-item>
              <el-descriptions-item label="平均充值">¥{{ Math.round(financeStats.monthlyDeposit / (financeStats.monthlyDeposit / 200)).toLocaleString() }}</el-descriptions-item>
            </el-descriptions>
          </el-card>
        </el-col>
      </el-row>
    </div>
    
    <!-- 筛选栏 (在财务统计选项卡不显示) -->
    <div v-if="activeTab !== 'statistics'" class="filter-section">
      <el-row :gutter="20">
        <el-col :span="16">
          <el-form :inline="true" class="filter-form">
            <el-form-item label="状态">
              <el-select v-model="filters.status" placeholder="选择状态" style="width: 120px">
                <el-option label="全部" value="all"></el-option>
                <el-option label="已完成" value="completed"></el-option>
                <el-option label="处理中" value="pending"></el-option>
                <el-option label="失败" value="failed"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="时间">
              <el-select v-model="filters.timeRange" placeholder="选择时间范围" style="width: 120px">
                <el-option label="全部时间" value="all"></el-option>
                <el-option label="今天" value="today"></el-option>
                <el-option label="本周" value="week"></el-option>
                <el-option label="本月" value="month"></el-option>
                <el-option label="自定义" value="custom"></el-option>
              </el-select>
              
              <el-date-picker
                v-if="filters.timeRange === 'custom'"
                v-model="filters.dateRange"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
                style="margin-left: 10px; width: 260px"
              />
            </el-form-item>
            
            <el-form-item label="金额">
              <el-select v-model="filters.amountRange" placeholder="选择金额范围" style="width: 130px">
                <el-option label="全部金额" value="all"></el-option>
                <el-option label="0-100元" value="0-100"></el-option>
                <el-option label="101-500元" value="101-500"></el-option>
                <el-option label="501-1000元" value="501-1000"></el-option>
                <el-option label="1000元以上" value="1001+"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item>
              <el-button type="primary" @click="applyFilters">筛选</el-button>
              <el-button @click="resetFilters">重置</el-button>
            </el-form-item>
          </el-form>
        </el-col>
        
        <el-col :span="8">
          <div class="search-box">
            <el-input 
              v-model="filters.searchKeyword" 
              placeholder="搜索订单号或用户" 
              :prefix-icon="Search"
              @keyup.enter="searchRecords"
            >
              <template #append>
                <el-button @click="searchRecords">搜索</el-button>
              </template>
            </el-input>
          </div>
        </el-col>
      </el-row>
    </div>
    
    <!-- 财务表格 -->
    <div class="finance-table">
      <el-table 
        :data="financeRecords" 
        stripe 
        style="width: 100%" 
        v-loading="tableLoading" 
        border
        :default-sort="{ prop: 'timestamp', order: 'descending' }"
      >
        <el-table-column prop="id" label="订单号" min-width="140" fixed="left">
          <template #default="scope">
            <div class="finance-id">{{ scope.row.id }}</div>
          </template>
        </el-table-column>
        
        <el-table-column label="类型" width="100">
          <template #default="scope">
            <div :class="['transaction-type', getTypeDisplay(scope.row.type).class]">
              <el-icon>
                <component :is="getTypeDisplay(scope.row.type).icon"></component>
              </el-icon>
              <span>{{ getTypeDisplay(scope.row.type).name }}</span>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="用户" min-width="200">
          <template #default="scope">
            <div class="finance-user">
              <el-avatar :size="32" :src="scope.row.user.avatar" />
              <div class="user-info">
                <div class="user-name">{{ scope.row.user.name }}</div>
                <div class="user-email">{{ scope.row.user.email }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="金额" min-width="120" sortable>
          <template #default="scope">
            <div :class="['finance-amount', getAmountClass(scope.row)]">
              {{ getAmountDisplay(scope.row) }}
            </div>
          </template>
        </el-table-column>
        
        <el-table-column prop="paymentMethod" label="支付方式" min-width="120"></el-table-column>
        
        <el-table-column prop="timestamp" label="时间" min-width="150" sortable></el-table-column>
        
        <el-table-column label="状态" min-width="100">
          <template #default="scope">
            <el-tag
              :type="scope.row.status === 'completed' ? 'success' : scope.row.status === 'pending' ? 'warning' : 'danger'"
              :class="['finance-status', getStatusClass(scope.row.status)]"
            >
              {{ 
                scope.row.status === 'completed' ? '已完成' : 
                scope.row.status === 'pending' ? '处理中' : '失败' 
              }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column label="操作" min-width="180" fixed="right">
          <template #default="scope">
            <div class="operation-buttons">
              <el-button 
                type="primary" 
                :icon="View" 
                size="small" 
                @click="viewRecordDetail(scope.row)"
              >
                查看
              </el-button>
              
              <el-dropdown v-if="scope.row.type === 'withdraw' && scope.row.status === 'pending'">
                <el-button type="primary" size="small">
                  更多<el-icon class="el-icon--right"><arrow-down /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="approveWithdraw(scope.row)">
                      <el-icon><Check /></el-icon> 批准提现
                    </el-dropdown-item>
                    <el-dropdown-item @click="rejectWithdraw(scope.row)">
                      <el-icon><Close /></el-icon> 拒绝提现
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- 无数据提示 -->
    <el-empty v-if="financeRecords.length === 0" description="暂无财务记录" :image-size="200"></el-empty>
    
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
    
    <!-- 财务详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="财务详情"
      width="600px"
    >
      <div v-if="currentRecord" class="finance-detail">
        <div class="detail-section">
          <div class="section-title">基本信息</div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="订单号">{{ currentRecord.id }}</el-descriptions-item>
            <el-descriptions-item label="创建时间">{{ currentRecord.details?.createTime || currentRecord.timestamp }}</el-descriptions-item>
            <el-descriptions-item label="完成时间">{{ currentRecord.details?.completeTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="交易状态">
              <el-tag
                :type="currentRecord.status === 'completed' ? 'success' : currentRecord.status === 'pending' ? 'warning' : 'danger'"
              >
                {{ 
                  currentRecord.status === 'completed' ? '已完成' : 
                  currentRecord.status === 'pending' ? '处理中' : '失败' 
                }}
              </el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-section">
          <div class="section-title">
            {{ 
              currentRecord.type === 'deposit' ? '充值信息' : 
              currentRecord.type === 'withdraw' ? '提现信息' : 
              currentRecord.type === 'income' ? '收入信息' : '调整信息' 
            }}
          </div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="金额">
              <span :class="getAmountClass(currentRecord)">
                {{ getAmountDisplay(currentRecord) }}
              </span>
            </el-descriptions-item>
            <el-descriptions-item label="支付方式">{{ currentRecord.paymentMethod }}</el-descriptions-item>
            <el-descriptions-item label="第三方订单号" v-if="currentRecord.details?.thirdPartyOrderId">
              {{ currentRecord.details.thirdPartyOrderId }}
            </el-descriptions-item>
            <el-descriptions-item label="币值兑换" v-if="currentRecord.details?.coinValue">
              {{ currentRecord.details.coinValue }}个Skilio币
            </el-descriptions-item>
            <el-descriptions-item label="调整原因" v-if="currentRecord.details?.reason">
              {{ currentRecord.details.reason }}
            </el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-section">
          <div class="section-title">用户信息</div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="用户名">{{ currentRecord.user.name }}</el-descriptions-item>
            <el-descriptions-item label="用户ID">{{ currentRecord.user.id }}</el-descriptions-item>
            <el-descriptions-item label="邮箱">{{ currentRecord.user.email }}</el-descriptions-item>
          </el-descriptions>
        </div>
        
        <div class="detail-section" v-if="currentRecord.details?.note">
          <div class="section-title">备注</div>
          <div class="detail-note">{{ currentRecord.details.note }}</div>
        </div>
      </div>
      
      <template #footer>
        <div class="dialog-footer">
          <el-button 
            v-if="currentRecord && currentRecord.status === 'pending' && currentRecord.type === 'withdraw'"
            type="success"
            @click="approveWithdraw(currentRecord)"
          >
            批准提现
          </el-button>
          <el-button 
            v-if="currentRecord && currentRecord.status === 'pending' && currentRecord.type === 'withdraw'"
            type="danger"
            @click="rejectWithdraw(currentRecord)"
          >
            拒绝提现
          </el-button>
          <el-button @click="detailDialogVisible = false">关闭</el-button>
        </div>
      </template>
    </el-dialog>
    
    <!-- 账户调整对话框 -->
    <el-dialog
      v-model="adjustmentDialogVisible"
      title="账户调整"
      width="500px"
    >
      <el-form 
        ref="adjustmentFormRef" 
        :model="adjustmentForm" 
        :rules="adjustmentRules" 
        label-width="100px"
        @submit.prevent
      >
        <el-form-item label="用户ID" prop="userId">
          <div class="user-search-container">
            <el-input 
              v-model="adjustmentForm.userId" 
              placeholder="输入用户ID或姓名搜索" 
              @input="searchUser($event)"
              class="user-search-input"
            />
            <div v-if="userSearchVisible" class="user-search-results">
              <div v-if="searchUserLoading" class="search-loading">搜索中...</div>
              <template v-else>
                <div 
                  v-for="user in userSearchResults" 
                  :key="user.id" 
                  class="user-search-item"
                  @click="selectUser(user)"
                >
                  <div class="user-search-name">{{ user.name }}</div>
                  <div class="user-search-id">ID: {{ user.id }}</div>
                  <div class="user-search-email">{{ user.email }}</div>
                </div>
                <div v-if="userSearchResults.length === 0" class="no-results">
                  没有找到匹配的用户
                </div>
              </template>
            </div>
          </div>
        </el-form-item>
        
        <el-form-item label="用户名称">
          <el-input v-model="adjustmentForm.username" disabled placeholder="选择用户后自动填充" />
        </el-form-item>
        
        <el-form-item label="调整金额" prop="amount">
          <el-input-number 
            v-model="adjustmentForm.amount" 
            :precision="2" 
            :step="10" 
            :max="10000"
            :min="-10000"
            controls-position="right"
            style="width: 100%"
          />
          <div class="amount-hint">正数为增加，负数为减少，会自动转换为平台币</div>
        </el-form-item>
        
        <el-form-item label="调整原因" prop="reason">
          <el-select v-model="adjustmentForm.reason" placeholder="选择调整原因" style="width: 100%">
            <el-option 
              v-for="item in adjustmentReasons" 
              :key="item.value" 
              :label="item.label" 
              :value="item.value" 
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="备注说明">
          <el-input 
            v-model="adjustmentForm.note" 
            type="textarea" 
            :rows="3" 
            placeholder="请输入调整的详细说明"
          />
        </el-form-item>
      </el-form>
      
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="adjustmentDialogVisible = false">取消</el-button>
          <el-button 
            type="primary" 
            @click="submitAdjustment($refs.adjustmentFormRef)"
            :loading="adjustmentLoading"
          >
            提交调整
          </el-button>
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
}

.trend-up {
  color: #67c23a;
  display: flex;
  align-items: center;
  gap: 4px;
}

.trend-down {
  color: #f56c6c;
  display: flex;
  align-items: center;
  gap: 4px;
}

.finance-tabs {
  margin-bottom: 20px;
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

.finance-table {
  margin-bottom: 20px;
}

.finance-id {
  font-family: monospace;
  font-weight: 500;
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

.status-completed {
  background-color: #f0f9eb;
}

.status-pending {
  background-color: #fdf6ec;
}

.status-failed {
  background-color: #fef0f0;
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

/* 用户搜索样式 */
.user-search-container {
  position: relative;
  width: 100%;
}

.user-search-input {
  width: 100%;
}

.user-search-results {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  max-height: 200px;
  overflow-y: auto;
  background-color: white;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  z-index: 10;
}

.user-search-item {
  padding: 8px 12px;
  cursor: pointer;
  border-bottom: 1px solid #ebeef5;
}

.user-search-item:last-child {
  border-bottom: none;
}

.user-search-item:hover {
  background-color: #f5f7fa;
}

.user-search-name {
  font-weight: 500;
  margin-bottom: 2px;
}

.user-search-id {
  font-size: 12px;
  color: #606266;
  margin-bottom: 2px;
}

.user-search-email {
  font-size: 12px;
  color: #909399;
}

.search-loading, .no-results {
  padding: 10px;
  text-align: center;
  color: #909399;
}

.amount-hint {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
}

.operation-buttons {
  display: flex;
  gap: 8px;
}

.filter-form {
  display: flex;
  flex-wrap: wrap;
}

.finance-charts {
  margin-bottom: 20px;
}

.chart-card {
  margin-bottom: 20px;
}

.chart-container {
  height: 400px;
  width: 100%;
}

.stat-card {
  height: 100%;
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.transaction-type {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: white;
  width: fit-content;
}

.type-deposit {
  background-color: #67c23a;
}

.type-withdraw {
  background-color: #f56c6c;
}

.type-income {
  background-color: #409eff;
}

.type-adjustment {
  background-color: #e6a23c;
}

@media (max-width: 768px) {
  .filter-section {
    flex-direction: column;
  }
  
  .filter-form :deep(.el-form-item) {
    margin-right: 0;
    margin-bottom: 10px;
    width: 100%;
  }
  
  .search-box {
    margin-top: 10px;
    width: 100%;
  }
  
  .finance-overview {
    margin-bottom: 20px;
  }
  
  .finance-overview .el-col {
    margin-bottom: 10px;
  }
  
  .chart-container {
    height: 300px;
  }
}
</style> 