<script setup lang="ts">
import { ref, reactive, computed, onMounted, watch } from 'vue';
import { Search, Download, Delete, Refresh, View, Filter, Check, Close, CircleCheck, WarningFilled, CircleCloseFilled, InfoFilled } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';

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
}

// 自定义标签定义
interface CustomTag {
  id: number;
  content: string;
}

// 修改统计数据对象结构
const statistics = reactive({
  todayCount: 138,
  todayIncrease: 23,
  weekCount: 842,
  weekIncrease: 56,
  mostActiveAdmin: '张管理',
  mostActiveCount: 42,
  mostFrequentOperation: '用户管理',
  mostFrequentCount: 289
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
  operationType: 'all',
  module: 'all',
  operator: 'all',
  startDate: getLastMonthDate(),
  endDate: getCurrentDate()
});

// 操作类型选项
const operationTypes = [
  { value: 'all', label: '全部类型' },
  { value: 'add', label: '新增' },
  { value: 'edit', label: '修改' },
  { value: 'delete', label: '删除' },
  { value: 'login', label: '登录' },
  { value: 'import', label: '导入' },
  { value: 'export', label: '导出' },
  { value: 'system', label: '系统操作' }
];

// 模块选项
const modules = [
  { value: 'all', label: '全部模块' },
  { value: 'user', label: '用户管理' },
  { value: 'skill', label: '技能管理' },
  { value: 'finance', label: '财务管理' },
  { value: 'content', label: '内容管理' },
  { value: 'system', label: '系统设置' }
];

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
  total: 0 // 会在onMounted中更新
});

// 日志列表数据
const logsList = ref<LogItem[]>([
  {
    id: 1001,
    time: '2023-08-15 14:30:22',
    type: 'login',
    typeName: '登录',
    module: '系统',
    operatorId: 1,
    operatorName: '张管理',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    content: '管理员登录系统',
    ip: '192.168.1.100'
  },
  {
    id: 1000,
    time: '2023-08-15 14:25:18',
    type: 'edit',
    typeName: '修改',
    module: '用户管理',
    operatorId: 1,
    operatorName: '张管理',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    content: '修改用户[ID:235]状态为已禁用',
    ip: '192.168.1.100'
  },
  {
    id: 999,
    time: '2023-08-15 14:20:45',
    type: 'add',
    typeName: '新增',
    module: '技能管理',
    operatorId: 3,
    operatorName: '王编辑',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    content: '新增技能分类[Web前端开发]',
    ip: '192.168.1.102'
  },
  {
    id: 998,
    time: '2023-08-15 14:15:32',
    type: 'delete',
    typeName: '删除',
    module: '内容管理',
    operatorId: 3,
    operatorName: '王编辑',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    content: '删除违规内容[ID:689]',
    ip: '192.168.1.102'
  },
  {
    id: 997,
    time: '2023-08-15 14:05:12',
    type: 'system',
    typeName: '系统',
    module: '系统设置',
    operatorId: 1,
    operatorName: '张管理',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    content: '修改系统参数[注册奖励]值为50',
    ip: '192.168.1.100'
  },
  {
    id: 996,
    time: '2023-08-15 13:55:38',
    type: 'export',
    typeName: '导出',
    module: '财务管理',
    operatorId: 5,
    operatorName: '钱财务',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    content: '导出财务报表[2023-08-01至2023-08-15]',
    ip: '192.168.1.105'
  },
  {
    id: 995,
    time: '2023-08-15 13:50:21',
    type: 'edit',
    typeName: '修改',
    module: '用户管理',
    operatorId: 4,
    operatorName: '赵客服',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    content: '重置用户[ID:153]密码',
    ip: '192.168.1.103'
  },
  {
    id: 994,
    time: '2023-08-15 13:45:02',
    type: 'import',
    typeName: '导入',
    module: '分类管理',
    operatorId: 3,
    operatorName: '王编辑',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    content: '批量导入分类数据[共52条]',
    ip: '192.168.1.102'
  },
  {
    id: 993,
    time: '2023-08-15 13:30:57',
    type: 'add',
    typeName: '新增',
    module: '管理员账号',
    operatorId: 1,
    operatorName: '张管理',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    content: '新增管理员账号[周小助]',
    ip: '192.168.1.100'
  },
  {
    id: 992,
    time: '2023-08-15 13:20:33',
    type: 'edit',
    typeName: '修改',
    module: '成就管理',
    operatorId: 3,
    operatorName: '王编辑',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    content: '更新成就[技能达人]奖励规则',
    ip: '192.168.1.102'
  },
  // 新增日志数据
  {
    id: 991,
    time: '2023-08-15 13:15:22',
    type: 'add',
    typeName: '新增',
    module: '技能管理',
    operatorId: 2,
    operatorName: '李超管',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    content: '新增技能[Python数据分析]及相关课程',
    ip: '192.168.1.101'
  },
  {
    id: 990,
    time: '2023-08-15 13:10:15',
    type: 'login',
    typeName: '登录',
    module: '系统',
    operatorId: 2,
    operatorName: '李超管',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    content: '管理员登录系统',
    ip: '192.168.1.101'
  },
  {
    id: 989,
    time: '2023-08-15 13:05:43',
    type: 'delete',
    typeName: '删除',
    module: '用户管理',
    operatorId: 4,
    operatorName: '赵客服',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    content: '删除僵尸用户[ID:891-905]共15个',
    ip: '192.168.1.103'
  },
  {
    id: 988,
    time: '2023-08-15 13:00:18',
    type: 'edit',
    typeName: '修改',
    module: '交易管理',
    operatorId: 5,
    operatorName: '钱财务',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    content: '修改订单[NO:20230815-6428]支付状态为已退款',
    ip: '192.168.1.105'
  },
  {
    id: 987,
    time: '2023-08-15 12:55:32',
    type: 'system',
    typeName: '系统',
    module: '系统设置',
    operatorId: 1,
    operatorName: '张管理',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    content: '重启服务器[PROD-01]完成系统更新',
    ip: '192.168.1.100'
  },
  {
    id: 986,
    time: '2023-08-15 12:50:55',
    type: 'add',
    typeName: '新增',
    module: '内容管理',
    operatorId: 3,
    operatorName: '王编辑',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    content: '新增平台公告[关于技能认证费用调整的通知]',
    ip: '192.168.1.102'
  },
  {
    id: 985,
    time: '2023-08-15 12:45:22',
    type: 'import',
    typeName: '导入',
    module: '用户管理',
    operatorId: 2,
    operatorName: '李超管',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    content: '导入企业用户[文档企业用户导入.xlsx]共63条',
    ip: '192.168.1.101'
  },
  {
    id: 984,
    time: '2023-08-15 12:40:11',
    type: 'edit',
    typeName: '修改',
    module: '财务管理',
    operatorId: 5,
    operatorName: '钱财务',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    content: '修改平台手续费率为1.8%',
    ip: '192.168.1.105'
  },
  {
    id: 983,
    time: '2023-08-15 12:35:43',
    type: 'add',
    typeName: '新增',
    module: '分类管理',
    operatorId: 3,
    operatorName: '王编辑',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    content: '新增技能分类[移动应用开发]及子分类',
    ip: '192.168.1.102'
  },
  {
    id: 982,
    time: '2023-08-15 12:30:28',
    type: 'system',
    typeName: '系统',
    module: '系统设置',
    operatorId: 1,
    operatorName: '张管理',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    content: '启用新版本API接口V2.3.0',
    ip: '192.168.1.100'
  },
  {
    id: 981,
    time: '2023-08-15 12:25:15',
    type: 'edit',
    typeName: '修改',
    module: '技能管理',
    operatorId: 3,
    operatorName: '王编辑',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    content: '更新技能[UI设计基础]课程大纲',
    ip: '192.168.1.102'
  },
  {
    id: 980,
    time: '2023-08-15 12:20:58',
    type: 'delete',
    typeName: '删除',
    module: '举报管理',
    operatorId: 4,
    operatorName: '赵客服',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    content: '删除违规评论[ID:2458-2462]共5条',
    ip: '192.168.1.103'
  },
  {
    id: 979,
    time: '2023-08-15 12:15:33',
    type: 'export',
    typeName: '导出',
    module: '用户管理',
    operatorId: 2,
    operatorName: '李超管',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    content: '导出VIP用户数据[2023年8月新增]',
    ip: '192.168.1.101'
  },
  {
    id: 978,
    time: '2023-08-15 12:10:19',
    type: 'add',
    typeName: '新增',
    module: '优惠活动',
    operatorId: 1,
    operatorName: '张管理',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    content: '创建新活动[技能学习节优惠券]',
    ip: '192.168.1.100'
  },
  {
    id: 977,
    time: '2023-08-15 12:05:42',
    type: 'edit',
    typeName: '修改',
    module: '内容管理',
    operatorId: 3,
    operatorName: '王编辑',
    operatorAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    content: '修改首页Banner图[秋季课程上新]',
    ip: '192.168.1.102'
  },
  {
    id: 976,
    time: '2023-08-15 12:00:15',
    type: 'system',
    typeName: '系统',
    module: '系统设置',
    operatorId: 1,
    operatorName: '张管理',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    content: '系统数据库备份完成',
    ip: '192.168.1.100'
  },
  {
    id: 975,
    time: '2023-08-15 11:55:28',
    type: 'edit',
    typeName: '修改',
    module: '技能认证',
    operatorId: 2,
    operatorName: '李超管',
    operatorAvatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    content: '更新Java工程师认证考试题库',
    ip: '192.168.1.101'
  }
]);

// 当前选中的日志详情
const currentLog = ref<LogItem | null>(null);
const dialogVisible = ref(false);

// 查看日志详情
const showLogDetail = (log: LogItem) => {
  currentLog.value = log;
  dialogVisible.value = true;
};

// 导出日志
const exportLogs = () => {
  ElMessage.success('开始导出日志，请稍候...');
  // 导出逻辑
};

// 清除旧日志
const clearOldLogs = () => {
  ElMessage.success('已清除30天前的日志');
  // 清除逻辑
};

// 搜索日志
const searchLogs = () => {
  ElMessage.success('搜索中...');
  // 搜索逻辑 - 重置分页到第一页
  pagination.currentPage = 1;
};

// 页码变化
const handlePageChange = (page: number) => {
  pagination.currentPage = page;
  // 加载对应页码的数据
};

// 处理页大小变化
const handleSizeChange = (size: number) => {
  pagination.pageSize = size;
  pagination.currentPage = 1;
};

// 增加表格加载状态
const tableLoading = ref(false);

// 增加高级筛选状态
const showAdvancedFilter = ref(false);

// 自定义标签选项
const customTags = ref<CustomTag[]>([]);

// 最近刷新时间
const lastRefreshTime = ref(new Date().toLocaleTimeString());

// 增加标签筛选
const tagFilters = ref([]);

// 计算过滤后的日志列表
const filteredLogs = computed(() => {
  return logsList.value.filter(log => {
    // 操作类型筛选
    if (filters.operationType !== 'all' && log.type !== filters.operationType) {
      return false;
    }
    
    // 模块筛选
    if (filters.module !== 'all' && log.module !== filters.module) {
      return false;
    }
    
    // 操作人筛选
    if (filters.operator !== 'all' && log.operatorId.toString() !== filters.operator) {
      return false;
    }
    
    // 搜索内容筛选
    if (searchQuery.value && !log.content.toLowerCase().includes(searchQuery.value.toLowerCase())) {
      return false;
    }
    
    // 日期筛选
    if (filters.startDate && filters.endDate) {
      const logDate = new Date(log.time);
      const startDate = new Date(filters.startDate);
      const endDate = new Date(filters.endDate);
      endDate.setHours(23, 59, 59); // 设置为当天结束时间
      
      if (logDate < startDate || logDate > endDate) {
        return false;
      }
    }
    
    return true;
  });
});

// 分页数据计算
const paginatedLogs = computed(() => {
  const startIndex = (pagination.currentPage - 1) * pagination.pageSize;
  const endIndex = startIndex + pagination.pageSize;
  // 确保总是返回数组
  return filteredLogs.value?.slice(startIndex, endIndex) || [];
});

// 修改总数计算
const totalFilteredLogs = computed(() => {
  return filteredLogs.value.length || 0;
});

// 刷新日志数据
const refreshLogs = () => {
  tableLoading.value = true;
  ElMessage.success('正在刷新日志数据...');
  
  // 模拟API请求延迟
  setTimeout(() => {
    // 更新总数量
    pagination.total = logsList.value.length;
    // 生成一些额外的日志数据
    if (logsList.value.length === 0 || logsList.value.length < 30) {
      // 添加模拟数据
      for (let i = 0; i < 20; i++) {
        const operationTypes = ['add', 'edit', 'delete', 'login', 'import', 'export', 'system'];
        const moduleTypes = ['用户管理', '技能管理', '财务管理', '内容管理', '系统设置', '分类管理'];
        const operators = [
          { id: 1, name: '张管理', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
          { id: 2, name: '李超管', avatar: 'https://randomuser.me/api/portraits/men/5.jpg' },
          { id: 3, name: '王编辑', avatar: 'https://randomuser.me/api/portraits/women/2.jpg' },
          { id: 4, name: '赵客服', avatar: 'https://randomuser.me/api/portraits/men/3.jpg' },
          { id: 5, name: '钱财务', avatar: 'https://randomuser.me/api/portraits/women/4.jpg' }
        ];
        
        const randomType = operationTypes[Math.floor(Math.random() * operationTypes.length)];
        const randomModule = moduleTypes[Math.floor(Math.random() * moduleTypes.length)];
        const randomOperator = operators[Math.floor(Math.random() * operators.length)];
        
        // 随机生成操作内容
        let content = '';
        switch (randomType) {
          case 'add':
            content = `新增${randomModule}记录[ID:${Math.floor(Math.random() * 1000)}]`;
            break;
          case 'edit':
            content = `修改${randomModule}配置[参数值:${Math.floor(Math.random() * 100)}]`;
            break;
          case 'delete':
            content = `删除${randomModule}记录[ID:${Math.floor(Math.random() * 1000)}]`;
            break;
          case 'login':
            content = '管理员登录系统';
            break;
          case 'import':
            content = `导入${randomModule}数据[共${Math.floor(Math.random() * 100)}条]`;
            break;
          case 'export':
            content = `导出${randomModule}报表数据`;
            break;
          case 'system':
            content = '系统参数配置更新';
            break;
        }
        
        // 随机生成时间，最近30天内
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 30));
        const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`;
        
        // 添加到日志列表
        logsList.value.push({
          id: 1000 - logsList.value.length,
          time: formattedDate,
          type: randomType,
          typeName: getTypeName(randomType),
          module: randomModule,
          operatorId: randomOperator.id,
          operatorName: randomOperator.name,
          operatorAvatar: randomOperator.avatar,
          content: content,
          ip: `192.168.1.${Math.floor(Math.random() * 255)}`
        });
      }
      pagination.total = logsList.value.length;
    }
    
    // 重置当前页
    pagination.currentPage = 1;
    // 更新最后刷新时间
    lastRefreshTime.value = new Date().toLocaleTimeString();
    tableLoading.value = false;
    ElMessage.success(`日志数据已更新，共 ${logsList.value.length} 条记录`);
  }, 800);
};

// 获取操作类型名称
const getTypeName = (type: string) => {
  switch (type) {
    case 'add': return '新增';
    case 'edit': return '修改';
    case 'delete': return '删除';
    case 'login': return '登录';
    case 'import': return '导入';
    case 'export': return '导出';
    case 'system': return '系统';
    default: return '未知';
  }
};

// 日期范围变量
const dateRange = ref<string[]>([]);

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
  filters.operationType = 'all';
  filters.module = 'all';
  filters.operator = 'all';
  searchQuery.value = '';
  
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
    default:
      return InfoFilled;
  }
};

// 页面初始化
onMounted(() => {
  // 初始化日期范围
  initDateRange();
  
  // 确保数据正确加载
  if (logsList.value.length === 0) {
    // 生成一些测试数据
    refreshLogs();
  } else {
    pagination.total = logsList.value.length;
  }
});
</script>

<template>
  <div class="logs-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">操作日志</div>
      <div class="header-actions">
        <el-button type="primary" plain :icon="Refresh" @click="refreshLogs">
          刷新
        </el-button>
        <el-button type="primary" :icon="Download" @click="exportLogs">导出日志</el-button>
        <el-button type="danger" :icon="Delete" @click="clearOldLogs">清除30天前日志</el-button>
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
    
    <!-- 快速筛选栏 -->
    <el-card class="filter-card" shadow="hover">
      <div class="quick-filter-bar">
        <div class="basic-filters">
          <el-select v-model="filters.operationType" placeholder="操作类型" clearable>
            <el-option 
              v-for="item in operationTypes" 
              :key="item.value" 
              :label="item.label" 
              :value="item.value" 
            />
          </el-select>
          
          <el-select v-model="filters.module" placeholder="操作模块" clearable>
            <el-option 
              v-for="item in modules" 
              :key="item.value" 
              :label="item.label" 
              :value="item.value" 
            />
          </el-select>
          
          <el-date-picker 
            type="daterange" 
            range-separator="至" 
            start-placeholder="开始日期" 
            end-placeholder="结束日期" 
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            v-model="dateRange"
            style="width: 320px"
          />
          
          <div class="search-box">
            <el-input 
              v-model="searchQuery" 
              placeholder="搜索操作内容..." 
              :prefix-icon="Search"
              @keyup.enter="searchLogs"
            >
              <template #append>
                <el-button @click="searchLogs">搜索</el-button>
              </template>
            </el-input>
          </div>
        </div>
        
        <div class="filter-actions">
          <el-button type="primary" plain :icon="Filter" @click="showAdvancedFilter = !showAdvancedFilter">
            {{ showAdvancedFilter ? '隐藏高级筛选' : '显示高级筛选' }}
          </el-button>
          <el-button @click="resetFilters">重置筛选</el-button>
        </div>
      </div>
      
      <!-- 高级筛选区域 -->
      <div class="advanced-filter" v-if="showAdvancedFilter">
        <el-divider>高级筛选</el-divider>
        <el-form :inline="true" class="advanced-filter-form">
          <el-form-item label="操作人:">
            <el-select v-model="filters.operator" placeholder="选择操作人" clearable>
              <el-option 
                v-for="item in operators" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
          
          <el-form-item label="IP地址:">
            <el-input v-model="searchQuery" placeholder="输入IP地址" clearable />
          </el-form-item>
          
          <el-form-item>
            <el-button type="primary" @click="searchLogs">应用筛选</el-button>
          </el-form-item>
        </el-form>
        
        <!-- 自定义标签区域 -->
        <div class="custom-tags">
          <div class="tags-header">
            <h4>自定义标签</h4>
            <el-tooltip content="添加标签可以快速筛选常用的操作内容">
              <el-button link type="primary">如何使用?</el-button>
            </el-tooltip>
          </div>
          
          <div class="tags-container">
            <el-tag
              v-for="tag in customTags"
              :key="tag.id"
              closable
              @close="removeCustomTag(tag.id)"
              @click="searchQuery = tag.content; searchLogs();"
              style="cursor: pointer; margin: 5px;"
            >
              {{ tag.content }}
            </el-tag>
            
            <el-input
              v-if="customTags.length < 5"
              class="tag-input"
              v-model="searchQuery"
              placeholder="添加新标签"
              @keyup.enter="addCustomTag(searchQuery)"
            >
              <template #append>
                <el-button @click="addCustomTag(searchQuery)">添加</el-button>
              </template>
            </el-input>
          </div>
        </div>
      </div>
    </el-card>
    
    <!-- 日志表格 -->
    <el-card shadow="hover" class="table-card">
      <template #header>
        <div class="table-header">
          <div class="table-title">日志记录</div>
          <div class="table-info">总计 {{ totalFilteredLogs }} 条记录，最后更新时间: {{ lastRefreshTime }}</div>
        </div>
      </template>
      
      <div v-if="!paginatedLogs.length && !tableLoading" class="empty-data">
        <el-empty description="没有符合条件的日志数据">
          <el-button type="primary" @click="refreshLogs">刷新数据</el-button>
          <el-button @click="resetFilters">重置筛选条件</el-button>
        </el-empty>
      </div>
      
      <el-table 
        v-else
        :data="paginatedLogs" 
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
              :type="
                row.type === 'add' ? 'success' : 
                row.type === 'edit' ? 'warning' : 
                row.type === 'delete' ? 'danger' :
                row.type === 'login' ? 'info' :
                row.type === 'import' ? 'primary' :
                row.type === 'export' ? 'primary' :
                row.type === 'system' ? 'primary' : 'info'
              "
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
              <el-avatar :size="30" :src="row.operatorAvatar" />
              <span>{{ row.operatorName }}</span>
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
      
      <!-- 分页 -->
      <div class="pagination-container" v-if="paginatedLogs.length > 0">
        <span class="pagination-info">共 {{ totalFilteredLogs }} 条</span>
        <el-pagination
          background
          layout="sizes, prev, pager, next, jumper"
          :total="totalFilteredLogs"
          :page-size="pagination.pageSize"
          :current-page="pagination.currentPage"
          :page-sizes="[10, 20, 50, 100]"
          @current-change="handlePageChange"
          @size-change="handleSizeChange"
        />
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
                <el-tag 
                  :type="
                    currentLog.type === 'add' ? 'success' : 
                    currentLog.type === 'edit' ? 'warning' : 
                    currentLog.type === 'delete' ? 'danger' :
                    currentLog.type === 'login' ? 'info' :
                    currentLog.type === 'system' ? 'primary' : 'info'
                  "
                >
                  {{ currentLog.typeName }}
                </el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="操作模块" :span="1">{{ currentLog.module }}</el-descriptions-item>
              <el-descriptions-item label="操作人" :span="2">
                <div class="operator-info-detail">
                  <el-avatar :size="40" :src="currentLog.operatorAvatar" />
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

.quick-filter-bar {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 15px;
}

.basic-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  flex: 1;
}

.filter-actions {
  display: flex;
  gap: 10px;
}

.search-box {
  min-width: 250px;
  flex-grow: 1;
  max-width: 400px;
}

.advanced-filter {
  margin-top: 15px;
}

.advanced-filter-form {
  margin-top: 15px;
}

.custom-tags {
  margin-top: 20px;
}

.tags-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tag-input {
  width: 200px;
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
  gap: 8px;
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
}

.operator-id {
  font-size: 12px;
  color: #909399;
}

.pagination-container {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 20px;
}

.pagination-info {
  margin-right: 15px;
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
</style> 