<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { Search, Plus, Download, View, Edit, Delete, ArrowLeft, ArrowRight, Upload } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';
import { getAchievementList, getAchievementById, addAchievement, updateAchievement, deleteAchievement } from '../api/achievement';
import axios from 'axios';

// 成就类型接口
interface Achievement {
  id: number;
  name: string;
  description: string;
  iconUrl: string;
  unlockConditions: number;
  skillcoinReward: number;
  completions: number;
  status: number;
}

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
  total: 0,
  pageSizes: [10, 20, 50, 100]
});

// 成就列表数据
const achievementsList = ref<Achievement[]>([]);
const loading = ref(false);

// 当前选中的成就详情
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
  iconUrl: '',
  unlockConditions: 1,
  skillcoinReward: 10,
  status: 1
});

// 上传图片相关
const uploadLoading = ref(false);
const imageUrl = ref('');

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
  iconUrl: [
    { required: true, message: '请选择图标', trigger: 'change' }
  ],
  unlockConditions: [
    { required: true, message: '请输入获取条件', trigger: 'blur' }
  ],
  skillcoinReward: [
    { required: true, message: '请输入奖励内容', trigger: 'blur' }
  ]
};

// 图标选项
const iconOptions = [
  { value: 'Trophy.png', label: '奖杯' },
  { value: 'Star.png', label: '星星' },
  { value: 'Medal.png', label: '奖牌' },
  { value: 'Rocket.png', label: '火箭' },
  { value: 'Reading.png', label: '阅读' },
  { value: 'MagicStick.png', label: '魔杖' }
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

// 自定义上传请求接口
interface UploadRequestOptions {
  file: File;
  [key: string]: any;
}

// 获取成就列表
const fetchAchievements = async () => {
  loading.value = true;
  try {
    const response = await getAchievementList({
      page: pagination.currentPage,
      pageSize: pagination.pageSize,
      keyword: filters.searchQuery,
      status: filters.status,
      sort: filters.sort
    });
    
    if (response && response.data) {
      achievementsList.value = response.data.records || [];
      pagination.total = response.data.total || 0;
    }
  } catch (error) {
    console.error('获取成就列表失败:', error);
    ElMessage.error('获取成就列表失败');
  } finally {
    loading.value = false;
  }
};

// 查看成就详情
const viewAchievementDetail = async (achievement: Achievement) => {
  try {
    const loading = ElLoading.service({
      lock: true,
      text: '加载中...',
      background: 'rgba(0, 0, 0, 0.7)',
    });
    
    const response = await getAchievementById(achievement.id);
    
    if (response && response.data) {
      currentAchievement.value = response.data;
      detailDialogVisible.value = true;
    }
    
    loading.close();
  } catch (error) {
    ElMessage.error('获取成就详情失败');
    console.error('获取成就详情失败:', error);
  }
};

// 图片上传
const handleImageUpload = async (file: File) => {
  uploadLoading.value = true;
  
  try {
    const formData = new FormData();
    formData.append('file', file);
    
    // 调整URL格式，适配Vite代理配置
    const response = await axios.post('/api/common/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'token': localStorage.getItem('token') || '' // 确保带上token
      }
    });
    
    if (response.data && response.data.code === 1) {
      imageUrl.value = response.data.data;
      achievementForm.iconUrl = response.data.data;
      ElMessage.success('图片上传成功');
    } else {
      ElMessage.error(response.data.msg || '图片上传失败');
    }
  } catch (error) {
    console.error('图片上传失败:', error);
    ElMessage.error('图片上传失败，请检查网络连接');
  } finally {
    uploadLoading.value = false;
  }
};

// 自定义上传处理
const customUpload = (options: any) => {
  handleImageUpload(options.file);
}

// 图片上传前的验证
const beforeImageUpload = (file: File) => {
  const isJPG = file.type === 'image/jpeg';
  const isPNG = file.type === 'image/png';
  const isLt2M = file.size / 1024 / 1024 < 2;

  if (!isJPG && !isPNG) {
    ElMessage.error('上传图片只能是 JPG 或 PNG 格式!');
    return false;
  }
  if (!isLt2M) {
    ElMessage.error('上传图片大小不能超过 2MB!');
    return false;
  }
  return true;
};

// 重置成就表单
const resetAchievementForm = () => {
  if (achievementFormRef.value) {
    (achievementFormRef.value as any).resetFields();
  }
  
  achievementForm.id = 0;
  achievementForm.name = '';
  achievementForm.description = '';
  achievementForm.iconUrl = '';
  achievementForm.unlockConditions = 1;
  achievementForm.skillcoinReward = 10;
  achievementForm.status = 1;
  
  imageUrl.value = '';
};

// 打开编辑成就对话框
const editAchievement = async (achievement: Achievement) => {
  resetAchievementForm();
  isEditMode.value = true;
  achievementFormTitle.value = '编辑成就';
  
  try {
    const loading = ElLoading.service({
      lock: true,
      text: '加载中...',
      background: 'rgba(0, 0, 0, 0.7)',
    });
    
    const response = await getAchievementById(achievement.id);
    
    loading.close();
    
    if (response && response.data) {
      const data = response.data;
      
      // 填充表单数据
      achievementForm.id = data.id;
      achievementForm.name = data.name;
      achievementForm.description = data.description;
      achievementForm.iconUrl = data.iconUrl;
      imageUrl.value = data.iconUrl;
      achievementForm.unlockConditions = data.unlockConditions;
      achievementForm.skillcoinReward = data.skillcoinReward;
      achievementForm.status = data.status;
      
      achievementFormVisible.value = true;
    }
  } catch (error) {
    ElMessage.error('获取成就信息失败');
    console.error('获取成就信息失败:', error);
  }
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
  
  await (achievementFormRef.value as any).validate(async (valid: boolean) => {
    if (valid) {
      try {
        const loading = ElLoading.service({
          lock: true,
          text: '提交中...',
          background: 'rgba(0, 0, 0, 0.7)',
        });
        
        let result;
        if (isEditMode.value) {
          // 编辑成就
          result = await updateAchievement({
            id: achievementForm.id,
            name: achievementForm.name,
            description: achievementForm.description,
            iconUrl: achievementForm.iconUrl,
            unlockConditions: achievementForm.unlockConditions,
            skillcoinReward: achievementForm.skillcoinReward,
            status: achievementForm.status
          });
          ElMessage.success(`成就 "${achievementForm.name}" 已更新`);
        } else {
          // 添加成就
          result = await addAchievement({
            name: achievementForm.name,
            description: achievementForm.description,
            iconUrl: achievementForm.iconUrl,
            unlockConditions: achievementForm.unlockConditions,
            skillcoinReward: achievementForm.skillcoinReward,
            status: achievementForm.status
          });
          ElMessage.success(`成就 "${achievementForm.name}" 已添加`);
        }
        
        loading.close();
        
        if (result) {
          achievementFormVisible.value = false;
          fetchAchievements(); // 刷新列表
        }
      } catch (error) {
        console.error('提交成就表单失败:', error);
        ElMessage.error('操作失败');
      }
    } else {
      ElMessage.error('表单验证失败，请检查输入');
      return false;
    }
  });
};

// 删除成就
const deleteAchievementById = (achievement: Achievement) => {
  ElMessageBox.confirm(
    `确定要删除成就 "${achievement.name}" 吗？此操作不可恢复。`,
    '删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(async () => {
    try {
      const loading = ElLoading.service({
        lock: true,
        text: '删除中...',
        background: 'rgba(0, 0, 0, 0.7)',
      });
      
      await deleteAchievement(achievement.id);
      
      loading.close();
      
      ElMessage.success(`成就 "${achievement.name}" 已删除`);
      fetchAchievements(); // 刷新列表
    } catch (error) {
      console.error('删除成就失败:', error);
      ElMessage.error('删除失败');
    }
  }).catch(() => {
    ElMessage.info('已取消删除');
  });
};

// 导出成就列表
const exportAchievements = () => {
  ElMessage.success('开始导出成就列表，请稍候...');
  // 导出逻辑实现，后续可根据需求开发
};

// 搜索成就
const searchAchievements = () => {
  pagination.currentPage = 1; // 重置页码
  fetchAchievements();
};

// 重置筛选器
const resetFilters = () => {
  filters.status = 'all';
  filters.sort = 'newest';
  filters.searchQuery = '';
  pagination.currentPage = 1; // 重置页码
  fetchAchievements();
};

// 页码变化
const handlePageChange = (page: number) => {
  pagination.currentPage = page;
  fetchAchievements();
};

// 处理每页条数变化
const handleSizeChange = (size: number) => {
  pagination.pageSize = size;
  pagination.currentPage = 1;
  fetchAchievements();
};

// 获取状态名称
const getStatusName = (status: number) => {
  return status === 1 ? '已启用' : '已禁用';
};

// 获取状态类型
const getStatusType = (status: number) => {
  return status === 1 ? 'success' : 'info';
};

// 清除已上传的图片
const clearUploadedImage = () => {
  imageUrl.value = '';
  achievementForm.iconUrl = '';
};

// 页面加载时获取数据
onMounted(() => {
  fetchAchievements();
});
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
      v-loading="loading"
      :data="achievementsList" 
      border 
      stripe 
      style="width: 100%"
      class="achievement-table"
    >
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column label="成就名称" min-width="150">
        <template #default="{ row }">
          <div class="achievement-info">
            <div class="achievement-icon">
              <img :src="row.iconUrl" alt="icon" class="icon-image" v-if="row.iconUrl" />
              <el-icon v-else><component :is="'Trophy'" /></el-icon>
            </div>
            <div>
              <div class="achievement-title">{{ row.name }}</div>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="description" label="成就描述" min-width="180" />
      <el-table-column prop="skillcoinReward" label="奖励 (技能币)" width="100" align="center" />
      <el-table-column label="完成人数" width="100" align="center">
        <template #default="{ row }">
          {{ row.completions.toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column label="状态" width="90" align="center">
        <template #default="{ row }">
          <el-tag
            :type="getStatusType(row.status)"
          >
            {{ getStatusName(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="280" fixed="right" align="center">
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
            <el-button type="danger" text @click="deleteAchievementById(row)">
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
      
      <div class="custom-pagination">
        <el-button 
          size="small" 
          :disabled="pagination.currentPage <= 1" 
          @click="handlePageChange(pagination.currentPage - 1)" 
          class="pagination-button"
        >
          <el-icon><ArrowLeft /></el-icon> 上一页
        </el-button>
        
        <span class="pagination-current">{{ pagination.currentPage }} / {{ Math.ceil(pagination.total / pagination.pageSize) || 1 }}</span>
        
        <el-button 
          size="small" 
          :disabled="pagination.currentPage >= Math.ceil(pagination.total / pagination.pageSize)" 
          @click="handlePageChange(pagination.currentPage + 1)" 
          class="pagination-button"
        >
          下一页 <el-icon><ArrowRight /></el-icon>
        </el-button>
      </div>
      
      <div class="pagination-jump">
        前往
        <el-input
          v-model="pagination.currentPage"
          size="small"
          @keyup.enter="handlePageChange(Number(pagination.currentPage))"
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
            <img :src="currentAchievement.iconUrl" alt="icon" class="icon-image" v-if="currentAchievement.iconUrl" />
            <el-icon :size="40" v-else><component :is="'Trophy'" /></el-icon>
          </div>
          <div>
            <h2 class="achievement-detail-title">{{ currentAchievement.name }}</h2>
          </div>
        </div>
        
        <el-descriptions border direction="vertical" :column="1">
          <el-descriptions-item label="成就ID">{{ currentAchievement.id }}</el-descriptions-item>
          <el-descriptions-item label="成就描述">{{ currentAchievement.description }}</el-descriptions-item>
          <el-descriptions-item label="获取条件">{{ currentAchievement.unlockConditions }}</el-descriptions-item>
          <el-descriptions-item label="奖励技能币">{{ currentAchievement.skillcoinReward }}</el-descriptions-item>
          <el-descriptions-item label="完成人数">{{ currentAchievement.completions.toLocaleString() }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag
              :type="getStatusType(currentAchievement.status)"
            >
              {{ getStatusName(currentAchievement.status) }}
            </el-tag>
          </el-descriptions-item>
        </el-descriptions>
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
        
        <el-form-item label="成就图标" prop="iconUrl">
          <el-upload
            class="avatar-uploader"
            action="#"
            :show-file-list="false"
            :before-upload="beforeImageUpload"
            :http-request="customUpload"
          >
            <img v-if="imageUrl" :src="imageUrl" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Upload /></el-icon>
          </el-upload>
          <div class="upload-tip">
            <span>请上传 JPG/PNG 格式图片，大小不超过 2MB</span>
            <el-button v-if="imageUrl" type="text" class="clear-image" @click.stop="clearUploadedImage">清除图片</el-button>
          </div>
        </el-form-item>
        
        <el-form-item label="获取条件" prop="unlockConditions">
          <el-input v-model.number="achievementForm.unlockConditions" placeholder="请输入获取条件" type="number" />
        </el-form-item>
        
        <el-form-item label="奖励技能币" prop="skillcoinReward">
          <el-input v-model.number="achievementForm.skillcoinReward" placeholder="请输入奖励技能币数量" type="number" />
        </el-form-item>
        
        <el-form-item label="状态">
          <el-radio-group v-model="achievementForm.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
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
  overflow: hidden;
}

.icon-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.achievement-title {
  font-weight: 500;
  margin-bottom: 4px;
  color: #303133;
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

.custom-pagination {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pagination-button {
  background-color: #f0f2f5;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.pagination-button:hover {
  background-color: #e6e8eb;
}

.pagination-button:disabled {
  background-color: #f0f2f5;
  cursor: not-allowed;
}

.pagination-current {
  font-weight: 500;
  color: #409eff;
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
  overflow: hidden;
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
  overflow: hidden;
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

.pagination-container :deep(.el-pagination .btn-prev i),
.pagination-container :deep(.el-pagination .btn-next i) {
  font-size: 12px;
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

/* 图片上传样式 */
.avatar-uploader {
  width: 100%;
  text-align: center;
}

.avatar-uploader .avatar {
  width: 120px;
  height: 120px;
  display: block;
  object-fit: cover;
  border-radius: 8px;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
  width: 120px;
  height: 120px;
  line-height: 120px;
  text-align: center;
  margin: 0 auto;
}

.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 120px;
  height: 120px;
  line-height: 120px;
  text-align: center;
}

.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 10px;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.clear-image {
  padding: 0;
  margin-left: 5px;
  color: #f56c6c;
}

.clear-image:hover {
  color: #f78989;
}

/* 确保图片预览区域大小一致 */
.avatar {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.avatar-uploader .avatar {
  width: 100%;
  height: 100%;
  border-radius: 8px;
}
</style> 