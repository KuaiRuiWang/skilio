<script setup lang="ts">
import { ref, reactive } from 'vue';
import { Search, Plus, Download, View, Edit, Delete, CaretRight, CaretLeft } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';

// 成就类型接口
interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  type: string;
  typeName: string;
  condition: string;
  reward: string;
  completions: number;
  status: string;
  statusName: string;
}

// 统计数据
const statistics = reactive({
  total: 24,
  totalTrend: 2,
  beginner: 10,
  beginnerTrend: 0,
  intermediate: 12,
  intermediateTrend: 2,
  hidden: 2,
  hiddenTrend: 0
});

// 当前选中的标签
const activeTab = ref('all');

// 过滤条件
const filters = reactive({
  status: 'all',
  sort: 'newest',
  searchQuery: ''
});

// 分页数据
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 24,
  pageSizes: [10, 20, 50, 100] // 添加页面大小选项
});

// 成就列表数据
const achievementsList = ref<Achievement[]>([
  {
    id: 1,
    name: '初出茅庐',
    description: '完成第一次技能教学',
    icon: 'Rocket',
    type: 'beginner',
    typeName: '初级',
    condition: '完成1次技能教学',
    reward: '10技能币',
    completions: 1845,
    status: 'active',
    statusName: '已启用'
  },
  {
    id: 2,
    name: '求知若渴',
    description: '完成5次技能学习',
    icon: 'Reading',
    type: 'beginner',
    typeName: '初级',
    condition: '完成5次技能学习',
    reward: '20技能币',
    completions: 1253,
    status: 'active',
    statusName: '已启用'
  },
  {
    id: 3,
    name: '好评如潮',
    description: '获得10个5星评价',
    icon: 'Star',
    type: 'intermediate',
    typeName: '中级',
    condition: '获得10个5星评价',
    reward: '50技能币',
    completions: 856,
    status: 'active',
    statusName: '已启用'
  },
  {
    id: 4,
    name: '技能大师',
    description: '教授超过100小时的技能课程',
    icon: 'Trophy',
    type: 'advanced',
    typeName: '高级',
    condition: '教授超过100小时技能课程',
    reward: '200技能币',
    completions: 124,
    status: 'active',
    statusName: '已启用'
  },
  {
    id: 5,
    name: '神秘礼物',
    description: '特定日期登录平台获得神秘礼物',
    icon: 'MagicStick',
    type: 'hidden',
    typeName: '隐藏',
    condition: '平台周年日登录',
    reward: '100技能币',
    completions: 78,
    status: 'inactive',
    statusName: '已禁用'
  }
]);

// 标签选项
const tabs = [
  { value: 'all', label: '全部' },
  { value: 'beginner', label: '初级' },
  { value: 'intermediate', label: '中级' },
  { value: 'advanced', label: '高级' },
  { value: 'hidden', label: '隐藏' }
];

// 状态选项
const statusOptions = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '已启用' },
  { value: 'inactive', label: '已禁用' }
];

// 排序选项
const sortOptions = [
  { value: 'newest', label: '最新添加' },
  { value: 'oldest', label: '最早添加' },
  { value: 'completion', label: '完成率' }
];

// 当前查看的成就详情
const currentAchievement = ref<Achievement | null>(null);
const detailDialogVisible = ref(false);

// 添加和编辑成就的对话框状态
const achievementFormVisible = ref(false);
const achievementFormTitle = ref('添加成就');
const isEditMode = ref(false);
const achievementFormRef = ref(null);

// 成就表单数据
const achievementForm = reactive({
  id: 0,
  name: '',
  description: '',
  icon: 'Trophy',
  type: 'beginner',
  condition: '',
  reward: '',
  status: 'active'
});

// 成就表单验证规则
const achievementFormRules = {
  name: [
    { required: true, message: '请输入成就名称', trigger: 'blur' },
    { min: 2, max: 20, message: '长度应为2-20个字符', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入成就描述', trigger: 'blur' },
    { max: 100, message: '最多100个字符', trigger: 'blur' }
  ],
  icon: [
    { required: true, message: '请选择图标', trigger: 'change' }
  ],
  condition: [
    { required: true, message: '请输入获取条件', trigger: 'blur' }
  ],
  reward: [
    { required: true, message: '请输入奖励内容', trigger: 'blur' }
  ]
};

// 图标选项
const iconOptions = [
  { value: 'Trophy', label: '奖杯' },
  { value: 'Star', label: '星星' },
  { value: 'Medal', label: '奖牌' },
  { value: 'Rocket', label: '火箭' },
  { value: 'Reading', label: '阅读' },
  { value: 'MagicStick', label: '魔杖' }
];

// 类型选项
const typeOptions = [
  { value: 'beginner', label: '初级' },
  { value: 'intermediate', label: '中级' },
  { value: 'advanced', label: '高级' },
  { value: 'hidden', label: '隐藏' }
];

// 查看成就详情
const viewAchievementDetail = (achievement: Achievement) => {
  currentAchievement.value = achievement;
  detailDialogVisible.value = true;
};

// 重置成就表单
const resetAchievementForm = () => {
  if (achievementFormRef.value) {
    (achievementFormRef.value as any).resetFields();
  }
  
  achievementForm.id = 0;
  achievementForm.name = '';
  achievementForm.description = '';
  achievementForm.icon = 'Trophy';
  achievementForm.type = 'beginner';
  achievementForm.condition = '';
  achievementForm.reward = '';
  achievementForm.status = 'active';
};

// 打开编辑成就对话框
const editAchievement = (achievement: Achievement) => {
  resetAchievementForm();
  isEditMode.value = true;
  achievementFormTitle.value = '编辑成就';
  
  // 填充表单数据
  achievementForm.id = achievement.id;
  achievementForm.name = achievement.name;
  achievementForm.description = achievement.description;
  achievementForm.icon = achievement.icon;
  achievementForm.type = achievement.type;
  achievementForm.condition = achievement.condition;
  achievementForm.reward = achievement.reward;
  achievementForm.status = achievement.status;
  
  achievementFormVisible.value = true;
};

// 添加新成就
const addNewAchievement = () => {
  resetAchievementForm();
  isEditMode.value = false;
  achievementFormTitle.value = '添加成就';
  achievementFormVisible.value = true;
};

// 提交成就表单
const submitAchievementForm = async () => {
  if (!achievementFormRef.value) return;
  
  await (achievementFormRef.value as any).validate((valid: boolean) => {
    if (valid) {
      if (isEditMode.value) {
        // 编辑成就
        const index = achievementsList.value.findIndex(item => item.id === achievementForm.id);
        if (index !== -1) {
          // 获取类型对应的名称
          const typeItem = typeOptions.find(item => item.value === achievementForm.type);
          const typeName = typeItem ? typeItem.label : '';
          
          // 创建一个新对象来更新数组中的对象
          const updatedAchievement = { ...achievementsList.value[index] };
          
          // 更新属性
          updatedAchievement.name = achievementForm.name;
          updatedAchievement.description = achievementForm.description;
          updatedAchievement.icon = achievementForm.icon;
          updatedAchievement.type = achievementForm.type;
          updatedAchievement.typeName = typeName;
          updatedAchievement.condition = achievementForm.condition;
          updatedAchievement.reward = achievementForm.reward;
          updatedAchievement.status = achievementForm.status;
          updatedAchievement.statusName = achievementForm.status === 'active' ? '已启用' : '已禁用';
          
          // 更新数组
          achievementsList.value[index] = updatedAchievement;
          
          ElMessage.success(`成就 "${achievementForm.name}" 已更新`);
        }
      } else {
        // 添加成就
        // 获取类型对应的名称
        const typeItem = typeOptions.find(item => item.value === achievementForm.type);
        const typeName = typeItem ? typeItem.label : '';
        
        const newAchievement: Achievement = {
          id: Math.max(...achievementsList.value.map(c => c.id), 0) + 1,
          name: achievementForm.name,
          description: achievementForm.description,
          icon: achievementForm.icon,
          type: achievementForm.type,
          typeName: typeName,
          condition: achievementForm.condition,
          reward: achievementForm.reward,
          completions: 0,
          status: achievementForm.status,
          statusName: achievementForm.status === 'active' ? '已启用' : '已禁用'
        };
        
        achievementsList.value.unshift(newAchievement);
        
        // 更新统计数据
        statistics.total++;
        statistics.totalTrend++;
        
        if (newAchievement.type === 'beginner') {
          statistics.beginner++;
          statistics.beginnerTrend++;
        } else if (newAchievement.type === 'intermediate' || newAchievement.type === 'advanced') {
          statistics.intermediate++;
          statistics.intermediateTrend++;
        } else if (newAchievement.type === 'hidden') {
          statistics.hidden++;
          statistics.hiddenTrend++;
        }
        
        ElMessage.success(`成就 "${achievementForm.name}" 已添加`);
      }
      
      achievementFormVisible.value = false;
    } else {
      ElMessage.error('表单验证失败，请检查输入');
      return false;
    }
  });
};

// 删除成就
const deleteAchievement = (achievement: Achievement) => {
  ElMessageBox.confirm(
    `确定要删除成就 "${achievement.name}" 吗？此操作不可恢复。`,
    '删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    // 从列表中删除这个成就
    const index = achievementsList.value.findIndex(item => item.id === achievement.id);
    if (index !== -1) {
      // 更新统计数据
      const type = achievementsList.value[index].type;
      statistics.total--;
      
      if (type === 'beginner') {
        statistics.beginner--;
      } else if (type === 'intermediate' || type === 'advanced') {
        statistics.intermediate--;
      } else if (type === 'hidden') {
        statistics.hidden--;
      }
      
      // 从数组中删除
      achievementsList.value.splice(index, 1);
      
      ElMessage.success(`成就 "${achievement.name}" 已删除`);
    }
  }).catch(() => {
    ElMessage.info('已取消删除');
  });
};

// 导出成就列表
const exportAchievements = () => {
  ElMessage.success('开始导出成就列表，请稍候...');
  // 导出逻辑
};

// 切换标签
const switchTab = (tab: string) => {
  activeTab.value = tab;
  // 根据tab筛选数据
};

// 搜索成就
const searchAchievements = () => {
  ElMessage.success('搜索中...');
  // 搜索逻辑
  setTimeout(() => {
    ElMessage.success('搜索完成');
  }, 1000);
};

// 重置筛选器
const resetFilters = () => {
  filters.status = 'all';
  filters.sort = 'newest';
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
  <div class="achievements-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">成就管理</div>
      <div class="header-actions">
        <el-button :icon="Download" @click="exportAchievements">导出</el-button>
        <el-button type="primary" :icon="Plus" @click="addNewAchievement">添加成就</el-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">成就总数</div>
        </template>
        <div class="stat-value">{{ statistics.total }}</div>
        <div class="stat-trend trend-up">{{ statistics.totalTrend }}个 较上月</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">初级成就</div>
        </template>
        <div class="stat-value">{{ statistics.beginner }}</div>
        <div class="stat-trend trend-neutral">{{ statistics.beginnerTrend }}个 较上月</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">中高级成就</div>
        </template>
        <div class="stat-value">{{ statistics.intermediate }}</div>
        <div class="stat-trend trend-up">{{ statistics.intermediateTrend }}个 较上月</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">隐藏成就</div>
        </template>
        <div class="stat-value">{{ statistics.hidden }}</div>
        <div class="stat-trend trend-neutral">{{ statistics.hiddenTrend }}个 较上月</div>
      </el-card>
    </div>
    
    <!-- 成就类型标签 -->
    <div class="achievement-tabs">
      <el-tabs v-model="activeTab" @tab-click="switchTab">
        <el-tab-pane 
          v-for="tab in tabs" 
          :key="tab.value" 
          :label="tab.label" 
          :name="tab.value"
        />
      </el-tabs>
    </div>
    
    <!-- 筛选器 -->
    <div class="filter-container">
      <div class="filter-left">
        <el-form :inline="true">
          <el-form-item label="状态:">
            <el-select v-model="filters.status" placeholder="选择状态" style="width: 150px;">
              <el-option 
                v-for="item in statusOptions" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
          
          <el-form-item label="排序:">
            <el-select v-model="filters.sort" placeholder="选择排序方式" style="width: 150px;">
              <el-option 
                v-for="item in sortOptions" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
          
          <el-form-item>
            <el-button type="primary" @click="searchAchievements">筛选</el-button>
            <el-button @click="resetFilters">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <div class="filter-right">
        <el-input 
          v-model="filters.searchQuery" 
          placeholder="搜索成就名称或关键词" 
          :prefix-icon="Search"
          @keyup.enter="searchAchievements"
          style="width: 300px;"
        >
          <template #append>
            <el-button @click="searchAchievements">搜索</el-button>
          </template>
        </el-input>
      </div>
    </div>
    
    <!-- 成就表格 -->
    <el-table 
      :data="achievementsList" 
      border 
      stripe 
      style="width: 100%"
      class="achievement-table"
    >
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column label="成就名称">
        <template #default="{ row }">
          <div class="achievement-info">
            <div class="achievement-icon">
              <el-icon>
                <component :is="row.icon" />
              </el-icon>
            </div>
            <div>
              <div class="achievement-title">{{ row.name }}</div>
              <div class="achievement-description">{{ row.description }}</div>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="类型" width="100">
        <template #default="{ row }">
          <el-tag
            :type="
              row.type === 'beginner' ? 'success' :
              row.type === 'intermediate' ? 'warning' :
              row.type === 'advanced' ? 'danger' : 'info'
            "
          >
            {{ row.typeName }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="condition" label="获取条件" />
      <el-table-column prop="reward" label="奖励" />
      <el-table-column label="完成人数" width="100">
        <template #default="{ row }">
          {{ row.completions.toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag
            :type="row.status === 'active' ? 'success' : 'info'"
          >
            {{ row.statusName }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <div class="achievement-actions">
            <el-button type="primary" text @click="viewAchievementDetail(row)">
              <el-icon><View /></el-icon>
              查看
            </el-button>
            <el-button type="warning" text @click="editAchievement(row)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button type="danger" text @click="deleteAchievement(row)">
              <el-icon><Delete /></el-icon>
              删除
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
          v-for="item in pagination.pageSizes"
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
    
    <!-- 成就详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="成就详情"
      width="50%"
    >
      <div v-if="currentAchievement" class="achievement-detail">
        <div class="achievement-header">
          <div class="achievement-detail-icon">
            <el-icon :size="40">
              <component :is="currentAchievement.icon" />
            </el-icon>
          </div>
          <div>
            <h2 class="achievement-detail-title">{{ currentAchievement.name }}</h2>
            <el-tag
              :type="
                currentAchievement.type === 'beginner' ? 'success' :
                currentAchievement.type === 'intermediate' ? 'warning' :
                currentAchievement.type === 'advanced' ? 'danger' : 'info'
              "
            >
              {{ currentAchievement.typeName }}
            </el-tag>
          </div>
        </div>
        
        <el-descriptions border direction="vertical" :column="1">
          <el-descriptions-item label="成就ID">{{ currentAchievement.id }}</el-descriptions-item>
          <el-descriptions-item label="成就描述">{{ currentAchievement.description }}</el-descriptions-item>
          <el-descriptions-item label="获取条件">{{ currentAchievement.condition }}</el-descriptions-item>
          <el-descriptions-item label="奖励">{{ currentAchievement.reward }}</el-descriptions-item>
          <el-descriptions-item label="完成人数">{{ currentAchievement.completions.toLocaleString() }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag
              :type="currentAchievement.status === 'active' ? 'success' : 'info'"
            >
              {{ currentAchievement.statusName }}
            </el-tag>
          </el-descriptions-item>
        </el-descriptions>
        
        <div class="achievement-detail-section">
          <h3 class="achievement-detail-section-title">获取成就用户示例</h3>
          <el-table :data="[
            { id: 1, username: '用户A', time: '2023-08-15 12:30:45' },
            { id: 2, username: '用户B', time: '2023-08-14 09:15:22' },
            { id: 3, username: '用户C', time: '2023-08-12 16:45:18' },
          ]" border>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="username" label="用户名" />
            <el-table-column prop="time" label="获取时间" />
          </el-table>
        </div>
      </div>
    </el-dialog>
    
    <!-- 添加/编辑成就对话框 -->
    <el-dialog
      v-model="achievementFormVisible"
      :title="achievementFormTitle"
      width="600px"
      destroy-on-close
      :close-on-click-modal="false"
    >
      <el-form
        ref="achievementFormRef"
        :model="achievementForm"
        :rules="achievementFormRules"
        label-width="100px"
        label-position="right"
        status-icon
      >
        <el-form-item label="成就名称" prop="name">
          <el-input v-model="achievementForm.name" placeholder="请输入成就名称" />
        </el-form-item>
        
        <el-form-item label="成就描述" prop="description">
          <el-input v-model="achievementForm.description" type="textarea" :rows="2" placeholder="请输入成就描述" />
        </el-form-item>
        
        <el-form-item label="成就图标" prop="icon">
          <el-select v-model="achievementForm.icon" placeholder="请选择图标" style="width: 100%">
            <el-option 
              v-for="item in iconOptions" 
              :key="item.value" 
              :label="item.label" 
              :value="item.value"
            >
              <div class="icon-option">
                <div class="icon-preview">
                  <el-icon><component :is="item.value" /></el-icon>
                </div>
                <span>{{ item.label }}</span>
              </div>
            </el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="成就类型" prop="type">
          <el-select v-model="achievementForm.type" placeholder="请选择成就类型" style="width: 100%">
            <el-option 
              v-for="item in typeOptions" 
              :key="item.value" 
              :label="item.label" 
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="获取条件" prop="condition">
          <el-input v-model="achievementForm.condition" placeholder="请输入获取条件" />
        </el-form-item>
        
        <el-form-item label="奖励内容" prop="reward">
          <el-input v-model="achievementForm.reward" placeholder="请输入奖励内容" />
        </el-form-item>
        
        <el-form-item label="状态">
          <el-radio-group v-model="achievementForm.status">
            <el-radio label="active">启用</el-radio>
            <el-radio label="inactive">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <span>
          <el-button @click="achievementFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitAchievementForm">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.achievements-page {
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

.stat-trend {
  font-size: 12px;
  color: #909399;
}

.trend-up {
  color: #67c23a;
}

.trend-down {
  color: #f56c6c;
}

.trend-neutral {
  color: #909399;
}

.achievement-tabs {
  margin-bottom: 20px;
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.achievement-tabs :deep(.el-tabs__header) {
  margin: 0;
}

.achievement-tabs :deep(.el-tabs__nav) {
  border: none;
}

.achievement-tabs :deep(.el-tabs__item) {
  padding: 0 20px;
  height: 48px;
  line-height: 48px;
  font-size: 14px;
  color: #606266;
  border-bottom: 2px solid transparent;
  transition: all 0.3s;
}

.achievement-tabs :deep(.el-tabs__item.is-active) {
  color: #409eff;
  font-weight: 500;
  border-bottom: 2px solid #409eff;
}

.achievement-tabs :deep(.el-tabs__active-bar) {
  display: none;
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

/* 删除所有不需要的样式 */
.filter-section, .filter-header, .filter-body, 
.filter-row, .filter-item, .filter-label, 
.filter-content, .filter-select, .filter-search, 
.filter-actions, .filter-icon, .filter-title {
  display: none;
}

.achievement-table {
  margin-bottom: 20px;
  border-radius: 4px;
  overflow: hidden;
  max-width: 100%;
}

.achievement-table :deep(.el-table__header-wrapper) {
  background-color: #f5f7fa;
}

.achievement-table :deep(.el-table__header th) {
  background-color: #f5f7fa;
  color: #606266;
  font-weight: 500;
  height: 50px;
  padding: 8px 0;
}

.achievement-table :deep(.el-table__row) {
  height: 65px;
}

.achievement-table :deep(.el-button--text) {
  padding: 4px 8px;
}

.achievement-table :deep(.cell) {
  word-break: break-word;
}

.achievement-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.achievement-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background-color: #f0f3ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #4a6bff;
  flex-shrink: 0;
}

.achievement-title {
  font-weight: 500;
  margin-bottom: 4px;
  color: #303133;
}

.achievement-description {
  font-size: 12px;
  color: #909399;
  line-height: 1.4;
}

.achievement-actions {
  display: flex;
  gap: 8px;
  justify-content: center;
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

.achievement-detail {
  padding: 15px;
}

.achievement-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.achievement-detail-icon {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  background-color: #f0f3ff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4a6bff;
  flex-shrink: 0;
}

.achievement-detail-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: #303133;
}

.achievement-detail :deep(.el-descriptions__label) {
  font-weight: 500;
  color: #606266;
  width: 100px;
}

.achievement-detail-section {
  margin-top: 25px;
}

.achievement-detail-section-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 15px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
  color: #303133;
}

.icon-option {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-preview {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  background-color: #f0f3ff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4a6bff;
}

/* 表单验证相关样式 */
:deep(.el-form-item.is-required .el-form-item__label:before) {
  color: #f56c6c;
}

:deep(.el-form-item.is-error .el-input__wrapper) {
  box-shadow: 0 0 0 1px #f56c6c inset;
}

:deep(.el-form-item__error) {
  padding-top: 2px;
  font-size: 12px;
}
</style> 