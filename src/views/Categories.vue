<script setup lang="ts">
import { ref, reactive } from 'vue';
import { Search, Plus, Download, View, Edit, Delete, ArrowUp, Minus } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';

// 分类接口
interface Category {
  id: number;
  name: string;
  icon: string;
  iconColor: string;
  parent: string | null;
  level: number;
  skillCount: number;
  createTime: string;
  status: string;
  children?: string[];
  lastUpdateTime?: string;
}

// 统计数据
const statistics = reactive({
  total: 15,
  totalChange: 3,
  level1: 6,
  level1Change: 0,
  level2: 9,
  level2Change: 3,
  mostSkills: '技术',
  mostSkillsCount: 42
});

// 过滤条件
const filters = reactive({
  level: 'all',
  status: 'all',
  searchQuery: ''
});

// 分页数据
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 15,
  pageSizes: [10, 20, 50, 100] // 添加页面大小选项
});

// 表格加载状态
const tableLoading = ref(false);

// 分类列表数据
const categoriesList = ref<Category[]>([
  {
    id: 1,
    name: '技术',
    icon: 'Monitor',
    iconColor: '#4a6bff',
    parent: null,
    level: 1,
    skillCount: 42,
    createTime: '2023-01-15',
    status: 'active',
    children: ['Web 前端开发', '后端开发', '移动端开发', '数据科学', '人工智能', '网络安全'],
    lastUpdateTime: '2023-07-10 14:22:05'
  },
  {
    id: 2,
    name: '设计',
    icon: 'Brush',
    iconColor: '#ff6b6b',
    parent: null,
    level: 1,
    skillCount: 35,
    createTime: '2023-01-15',
    status: 'active'
  },
  {
    id: 3,
    name: '语言',
    icon: 'ChatDotRound',
    iconColor: '#47d990',
    parent: null,
    level: 1,
    skillCount: 28,
    createTime: '2023-01-20',
    status: 'active'
  },
  {
    id: 4,
    name: '音乐',
    icon: 'Headset',
    iconColor: '#7e57ff',
    parent: null,
    level: 1,
    skillCount: 20,
    createTime: '2023-02-05',
    status: 'active'
  },
  {
    id: 5,
    name: '运动',
    icon: 'Football',
    iconColor: '#ffa726',
    parent: null,
    level: 1,
    skillCount: 15,
    createTime: '2023-02-10',
    status: 'active'
  },
  {
    id: 6,
    name: 'Web 前端开发',
    icon: 'Connection',
    iconColor: '#607d8b',
    parent: '技术',
    level: 2,
    skillCount: 18,
    createTime: '2023-03-05',
    status: 'active'
  },
  {
    id: 7,
    name: '后端开发',
    icon: 'DataLine',
    iconColor: '#607d8b',
    parent: '技术',
    level: 2,
    skillCount: 15,
    createTime: '2023-03-05',
    status: 'active'
  },
  {
    id: 8,
    name: '移动端开发',
    icon: 'Cellphone',
    iconColor: '#607d8b',
    parent: '技术',
    level: 2,
    skillCount: 12,
    createTime: '2023-03-10',
    status: 'active'
  },
  {
    id: 9,
    name: '英语',
    icon: 'Comment',
    iconColor: '#42a5f5',
    parent: '语言',
    level: 2,
    skillCount: 10,
    createTime: '2023-03-15',
    status: 'active'
  }
]);

// 分类表单对话框状态
const categoryFormVisible = ref(false);
const categoryFormTitle = ref('添加分类');
const isEditMode = ref(false);
const categoryFormRef = ref(null);

// 分类表单数据
const categoryForm = reactive({
  id: 0,
  name: '',
  icon: '',
  iconColor: '#409EFF',
  parent: null as string | null,
  level: 1,
  status: 'active'
});

// 分类表单验证规则
const categoryFormRules = {
  name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { min: 2, max: 20, message: '长度应为2-20个字符', trigger: 'blur' }
  ],
  icon: [
    { required: true, message: '请选择图标', trigger: 'change' }
  ]
};

// 当前查看的分类详情
const currentCategory = ref<Category | null>(null);
const detailDialogVisible = ref(false);

// 查看分类详情
const viewCategoryDetail = (category: Category) => {
  currentCategory.value = category;
  detailDialogVisible.value = true;
};

// 打开添加分类对话框
const addNewCategory = () => {
  resetCategoryForm();
  categoryFormTitle.value = '添加分类';
  isEditMode.value = false;
  categoryFormVisible.value = true;
};

// 打开编辑分类对话框
const editCategory = (category: Category) => {
  resetCategoryForm();
  categoryFormTitle.value = '编辑分类';
  isEditMode.value = true;

  // 填充表单数据
  categoryForm.id = category.id;
  categoryForm.name = category.name;
  categoryForm.icon = category.icon;
  categoryForm.iconColor = category.iconColor;
  categoryForm.parent = category.parent;
  categoryForm.level = category.level;
  categoryForm.status = category.status;
  
  categoryFormVisible.value = true;
};

// 删除分类
const deleteCategory = (category: Category) => {
  ElMessageBox.confirm(
    `确定要删除分类 "${category.name}" 吗？此操作不可恢复，关联的技能将失去分类。`,
    '删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    const index = categoriesList.value.findIndex(c => c.id === category.id);
    if (index !== -1) {
      categoriesList.value.splice(index, 1);
      // 更新统计数据
      statistics.total--;
      if (category.level === 1) {
        statistics.level1--;
      } else {
        statistics.level2--;
      }
      ElMessage.success(`分类 "${category.name}" 已删除`);
    }
  }).catch(() => {
    ElMessage.info('已取消删除');
  });
};

// 重置分类表单
const resetCategoryForm = () => {
  if (categoryFormRef.value) {
    (categoryFormRef.value as any).resetFields();
  }
  
  categoryForm.id = 0;
  categoryForm.name = '';
  categoryForm.icon = '';
  categoryForm.iconColor = '#409EFF';
  categoryForm.parent = null;
  categoryForm.level = 1;
  categoryForm.status = 'active';
};

// 提交分类表单
const submitCategoryForm = async () => {
  if (!categoryFormRef.value) return;
  
  await (categoryFormRef.value as any).validate((valid: boolean) => {
    if (valid) {
      if (isEditMode.value) {
        // 编辑分类
        const index = categoriesList.value.findIndex(item => item.id === categoryForm.id);
        if (index !== -1) {
          // 创建一个新对象来更新数组中的对象
          const updatedCategory = { ...categoriesList.value[index] };
          
          // 更新属性
          updatedCategory.name = categoryForm.name;
          updatedCategory.icon = categoryForm.icon;
          updatedCategory.iconColor = categoryForm.iconColor;
          updatedCategory.parent = categoryForm.parent;
          updatedCategory.level = categoryForm.level;
          updatedCategory.status = categoryForm.status;
          updatedCategory.lastUpdateTime = new Date().toLocaleString();
          
          // 更新数组
          categoriesList.value[index] = updatedCategory;
          
          ElMessage.success('分类信息已更新');
        }
      } else {
        // 添加分类
        const newCategory: Category = {
          id: Math.max(...categoriesList.value.map(c => c.id)) + 1,
          name: categoryForm.name,
          icon: categoryForm.icon,
          iconColor: categoryForm.iconColor,
          parent: categoryForm.parent,
          level: categoryForm.level,
          skillCount: 0,
          createTime: new Date().toLocaleString(),
          status: categoryForm.status
        };
        
        categoriesList.value.unshift(newCategory);
        ElMessage.success('分类已添加');
        
        // 更新统计数据
        statistics.total++;
        statistics.totalChange++;
        if (newCategory.level === 1) {
          statistics.level1++;
          statistics.level1Change++;
        } else {
          statistics.level2++;
          statistics.level2Change++;
        }
      }
      
      categoryFormVisible.value = false;
    } else {
      ElMessage.error('表单验证失败，请检查输入');
      return false;
    }
  });
};

// 导出分类列表
const exportCategories = () => {
  ElMessage.success('开始导出分类列表，请稍候...');
  // 导出逻辑
  setTimeout(() => {
    ElMessage.success('分类数据导出成功');
  }, 1500);
};

// 搜索分类
const searchCategories = () => {
  tableLoading.value = true;
  ElMessage.success('搜索中...');
  // 搜索逻辑
  setTimeout(() => {
    tableLoading.value = false;
    ElMessage.success('搜索完成');
  }, 1000);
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
</script>

<template>
  <div class="categories-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">分类管理</div>
      <div class="header-actions">
        <el-button :icon="Download" @click="exportCategories">导出数据</el-button>
        <el-button type="primary" :icon="Plus" @click="addNewCategory">添加分类</el-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">总分类数</div>
        </template>
        <div class="stat-value">{{ statistics.total }}</div>
        <div class="stat-change change-up">
          <el-icon><ArrowUp /></el-icon>
          {{ statistics.totalChange }}较上一次
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">一级分类</div>
        </template>
        <div class="stat-value">{{ statistics.level1 }}</div>
        <div class="stat-change">
          <el-icon><Minus /></el-icon>
          无变化
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">二级分类</div>
        </template>
        <div class="stat-value">{{ statistics.level2 }}</div>
        <div class="stat-change change-up">
          <el-icon><ArrowUp /></el-icon>
          {{ statistics.level2Change }}较上一次
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="stat-title">技能最多的分类</div>
        </template>
        <div class="stat-value">{{ statistics.mostSkills }}</div>
        <div class="stat-change">
          {{ statistics.mostSkillsCount }}个技能
        </div>
      </el-card>
    </div>
    
    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="filter-group">
        <el-form :inline="true">
          <el-form-item label="分类等级:">
            <el-select v-model="filters.level" placeholder="全部" style="width: 120px;">
              <el-option label="全部" value="all"></el-option>
              <el-option label="一级分类" value="1"></el-option>
              <el-option label="二级分类" value="2"></el-option>
            </el-select>
          </el-form-item>
          
          <el-form-item label="状态">
            <el-select v-model="filters.status" placeholder="全部" style="width: 120px;">
              <el-option label="全部" value="all"></el-option>
              <el-option label="启用" value="active"></el-option>
              <el-option label="禁用" value="disabled"></el-option>
            </el-select>
          </el-form-item>
          
          <el-form-item>
            <el-button type="primary" @click="searchCategories">筛选</el-button>
            <el-button @click="filters.level = 'all'; filters.status = 'all'; filters.searchQuery = ''">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <div class="search-group">
        <el-input 
          v-model="filters.searchQuery" 
          placeholder="搜索分类名称" 
          :prefix-icon="Search"
          @keyup.enter="searchCategories"
          style="width: 250px;"
        >
          <template #append>
            <el-button @click="searchCategories">搜索</el-button>
          </template>
        </el-input>
      </div>
    </div>
    
    <!-- 分类表格 -->
    <el-table 
      :data="categoriesList" 
      border 
      stripe 
      style="width: 100%"
      class="categories-table"
    >
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column label="分类名称" min-width="200">
        <template #default="{ row }">
          <div class="category-info">
            <div class="category-icon" :style="{ backgroundColor: row.iconColor }">
              <el-icon>
                <component :is="row.icon" />
              </el-icon>
            </div>
            <div class="category-name">{{ row.name }}</div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="上级分类" width="150">
        <template #default="{ row }">
          <span v-if="row.parent">{{ row.parent }}</span>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column prop="skillCount" label="技能数量" width="100" />
      <el-table-column prop="createTime" label="创建时间" width="120" />
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag
            :type="row.status === 'active' ? 'success' : 'info'"
          >
            {{ row.status === 'active' ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <div class="category-actions">
            <el-button type="primary" text @click="viewCategoryDetail(row)">
              <el-icon><View /></el-icon>
              查看
            </el-button>
            <el-button type="warning" text @click="editCategory(row)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button type="danger" text @click="deleteCategory(row)">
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
    
    <!-- 分类详情对话框-->
    <el-dialog
      v-model="detailDialogVisible"
      title="分类详情"
      width="50%"
    >
      <div v-if="currentCategory" class="category-detail">
        <div class="category-header">
          <div class="category-detail-icon" :style="{ backgroundColor: currentCategory.iconColor }">
            <el-icon :size="40">
              <component :is="currentCategory.icon" />
            </el-icon>
          </div>
          <h2 class="category-detail-title">{{ currentCategory.name }}</h2>
        </div>
        
        <el-descriptions border direction="vertical" :column="1">
          <el-descriptions-item label="分类ID">{{ currentCategory.id }}</el-descriptions-item>
          <el-descriptions-item label="分类名称">{{ currentCategory.name }}</el-descriptions-item>
          <el-descriptions-item label="分类等级">{{ currentCategory.level === 1 ? '一级分类' : '二级分类' }}</el-descriptions-item>
          <el-descriptions-item label="上级分类">{{ currentCategory.parent || '无' }}</el-descriptions-item>
          <el-descriptions-item label="图标">
            <div class="icon-display">
              <el-icon>
                <component :is="currentCategory.icon" />
              </el-icon>
              <span>({{ currentCategory.icon }})</span>
            </div>
          </el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ currentCategory.createTime }}</el-descriptions-item>
          <el-descriptions-item v-if="currentCategory.lastUpdateTime" label="最后更新时间">
            {{ currentCategory.lastUpdateTime }}
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag
              :type="currentCategory.status === 'active' ? 'success' : 'info'"
            >
              {{ currentCategory.status === 'active' ? '启用' : '禁用' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="技能数量">{{ currentCategory.skillCount }}</el-descriptions-item>
          <el-descriptions-item v-if="currentCategory.children && currentCategory.children.length > 0" label="子分类">
            {{ currentCategory.children.join(', ') }}
          </el-descriptions-item>
        </el-descriptions>
        
        <div class="category-detail-actions">
          <el-button type="warning" @click="editCategory(currentCategory)">
            <el-icon><Edit /></el-icon>
            编辑分类
          </el-button>
          <el-button type="danger" @click="deleteCategory(currentCategory)">
            <el-icon><Delete /></el-icon>
            删除分类
          </el-button>
        </div>
      </div>
    </el-dialog>

    <!-- 添加/编辑分类对话框-->
    <el-dialog
      v-model="categoryFormVisible"
      :title="categoryFormTitle"
      width="600px"
      destroy-on-close
    >
      <el-form
        ref="categoryFormRef"
        :model="categoryForm"
        :rules="categoryFormRules"
        label-width="100px"
        label-position="right"
      >
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="categoryForm.name" placeholder="请输入分类名称" />
        </el-form-item>
        
        <el-form-item label="分类等级" prop="level">
          <el-radio-group v-model="categoryForm.level">
            <el-radio :label="1">一级分类</el-radio>
            <el-radio :label="2">二级分类</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <el-form-item label="上级分类" v-if="categoryForm.level === 2">
          <el-select v-model="categoryForm.parent" placeholder="请选择上级分类" style="width: 100%">
            <el-option
              v-for="category in categoriesList.filter(c => c.level === 1)"
              :key="category.id"
              :label="category.name"
              :value="category.name"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="分类图标" prop="icon">
          <el-select v-model="categoryForm.icon" placeholder="请选择图标" style="width: 100%">
            <el-option label="Plus" value="Plus">
              <div class="icon-option">
                <el-icon><Plus /></el-icon>
                <span>加号</span>
              </div>
            </el-option>
            <el-option label="Edit" value="Edit">
              <div class="icon-option">
                <el-icon><Edit /></el-icon>
                <span>编辑</span>
              </div>
            </el-option>
            <el-option label="View" value="View">
              <div class="icon-option">
                <el-icon><View /></el-icon>
                <span>查看</span>
              </div>
            </el-option>
            <el-option label="Delete" value="Delete">
              <div class="icon-option">
                <el-icon><Delete /></el-icon>
                <span>删除</span>
              </div>
            </el-option>
            <el-option label="Search" value="Search">
              <div class="icon-option">
                <el-icon><Search /></el-icon>
                <span>搜索</span>
              </div>
            </el-option>
            <el-option label="Download" value="Download">
              <div class="icon-option">
                <el-icon><Download /></el-icon>
                <span>下载</span>
              </div>
            </el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="图标颜色">
          <el-color-picker v-model="categoryForm.iconColor" />
        </el-form-item>
        
        <el-form-item label="状态">
          <el-radio-group v-model="categoryForm.status">
            <el-radio label="active">启用</el-radio>
            <el-radio label="inactive">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <span>
          <el-button @click="categoryFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitCategoryForm">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.categories-page {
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

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: center;
}

.filter-group .el-form--inline .el-form-item {
  margin-right: 15px;
  margin-bottom: 0;
}

.search-group {
  flex-shrink: 0;
}

.filter-group .el-form-item__label {
  font-weight: normal;
}

.categories-table {
  margin-bottom: 20px;
}

.category-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.category-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
}

.category-name {
  font-weight: 500;
}

.category-actions {
  display: flex;
  gap: 5px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
}

.pagination-info {
  color: #606266;
  font-size: 13px;
  white-space: nowrap;
}

.pagination-size-select {
  width: 100px;
}

.pagination-size-select :deep(.el-input__wrapper) {
  padding: 0 8px;
}

.pagination-jump {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: #606266;
  white-space: nowrap;
}

.pagination-jump .el-input {
  width: 35px;
  margin: 0 5px;
}

.pagination-jump :deep(.el-input__wrapper) {
  padding: 0 5px;
}

.icon-option {
  display: flex;
  align-items: center;
  gap: 10px;
}

.category-detail {
  padding: 15px;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.category-detail-icon {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.category-detail-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}

.icon-display {
  display: flex;
  align-items: center;
  gap: 10px;
}

.category-detail-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .filter-bar {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .filter-group {
    width: 100%;
    margin-bottom: 15px;
  }
  
  .search-group {
    width: 100%;
  }
  
  .search-group .el-input {
    width: 100% !important;
  }
  
  .pagination-container {
    flex-wrap: wrap;
    gap: 8px;
    justify-content: flex-end;
  }
}

@media (max-width: 576px) {
  .stat-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .pagination-container {
    justify-content: center;
  }
}
</style>
