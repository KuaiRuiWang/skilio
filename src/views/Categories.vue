<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { Search, Plus, Download, View, Edit, Delete } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { 
  getCategoryList, 
  getCategoryById, 
  addCategory, 
  updateCategory, 
  deleteCategory 
} from '../api/category';

// 分类接口
interface Category {
  id: string;
  name: string;
  skillCount: number;
  createTime: string;
  updateTime?: string;
  status: number;
}

// 过滤条件
const filters = reactive({
  status: 'all',
  searchQuery: ''
});

// 分页数据
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0,
  pageSizes: [10, 20, 50, 100]
});

// 表格加载状态
const tableLoading = ref(false);

// 分类列表数据
const categoriesList = ref<Category[]>([]);

// 分类表单对话框状态
const categoryFormVisible = ref(false);
const categoryFormTitle = ref('添加分类');
const isEditMode = ref(false);
const categoryFormRef = ref(null);

// 分类表单数据
const categoryForm = reactive({
  id: '' as string,
  categoryName: '',
  status: 1
});

// 分类表单验证规则
const categoryFormRules = {
  categoryName: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { min: 2, max: 20, message: '长度应为2-20个字符', trigger: 'blur' }
  ]
};

// 当前查看的分类详情
const currentCategory = ref<Category | null>(null);
const detailDialogVisible = ref(false);

// 页码跳转
const jumpPage = ref<number | string>('');

// 加载分类列表数据
const loadCategories = async () => {
  tableLoading.value = true;
  try {
    const response = await getCategoryList({
      page: pagination.currentPage,
      pageSize: pagination.pageSize,
      name: filters.searchQuery || undefined,
      status: filters.status === 'all' ? undefined : filters.status === 'active' ? 1 : 0
    });
    
    categoriesList.value = response.data.records.map((item: any) => ({
      id: String(item.id),
      name: item.name,
      skillCount: item.skillCount,
      status: item.status,
      createTime: formatDateTime(item.createTime),
      updateTime: item.updateTime ? formatDateTime(item.updateTime) : undefined
    }));
    
    pagination.total = response.data.total;
  } catch (error) {
    ElMessage.error('加载分类列表失败');
    console.error('加载分类列表失败:', error);
  } finally {
    tableLoading.value = false;
  }
};

// 格式化日期时间
const formatDateTime = (dateTime: string) => {
  if (!dateTime) return '';
  
  const date = new Date(dateTime);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).replace(/\//g, '-');
};

// 查看分类详情
const viewCategoryDetail = async (category: Category) => {
  try {
    const response = await getCategoryById(category.id);
    currentCategory.value = {
      ...response.data,
      id: String(response.data.id),
      name: response.data.name,
      createTime: formatDateTime(response.data.createTime),
      updateTime: response.data.updateTime ? formatDateTime(response.data.updateTime) : undefined
    };
    detailDialogVisible.value = true;
  } catch (error) {
    ElMessage.error('获取分类详情失败');
    console.error('获取分类详情失败:', error);
  }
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

  // 填充表单数据 - 确保ID是字符串类型，避免精度丢失
  categoryForm.id = category.id ? String(category.id) : '';
  categoryForm.categoryName = category.name;
  categoryForm.status = category.status;
  
  categoryFormVisible.value = true;
};

// 删除分类
const deleteCategoryById = (category: Category) => {
  // 确保ID是字符串类型
  const categoryId = String(category.id);
  
  ElMessageBox.confirm(
    `确定要删除分类 "${category.name}" 吗？此操作不可恢复，关联的技能将失去分类。`,
    '删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(async () => {
    try {
      await deleteCategory(categoryId);
      ElMessage.success(`分类 "${category.name}" 已删除`);
      loadCategories(); // 重新加载数据
    } catch (error: any) {
      ElMessage.error(error.message || '删除分类失败');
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
  
  categoryForm.id = '';
  categoryForm.categoryName = '';
  categoryForm.status = 1;
};

// 提交分类表单
const submitCategoryForm = async () => {
  if (!categoryFormRef.value) return;
  
  await (categoryFormRef.value as any).validate(async (valid: boolean) => {
    if (valid) {
      try {
        if (isEditMode.value) {
          // 编辑分类
          await updateCategory({
            id: categoryForm.id,
            categoryName: categoryForm.categoryName,
            status: categoryForm.status
          });
          ElMessage.success('分类已更新');
        } else {
          // 添加分类
          await addCategory({
            categoryName: categoryForm.categoryName,
            status: categoryForm.status
          });
          ElMessage.success('分类已添加');
        }
        categoryFormVisible.value = false;
        loadCategories(); // 重新加载数据
      } catch (error) {
        console.error('提交分类表单失败:', error);
        ElMessage.error('操作失败，请稍后重试');
      }
    } else {
      console.log('表单验证失败');
      return false;
    }
  });
};

// 导出分类列表
const exportCategories = () => {
  ElMessage.warning('导出功能暂未实现');
};

// 搜索分类
const searchCategories = () => {
  pagination.currentPage = 1; // 重置页码
  loadCategories();
};

// 页码变化
const handlePageChange = (page: number) => {
  pagination.currentPage = page;
  loadCategories();
};

// 处理每页条数变化
const handleSizeChange = (size: number) => {
  pagination.pageSize = size;
  pagination.currentPage = 1;
  loadCategories();
};

// 跳转到指定页码
const jumpToPage = () => {
  if (!jumpPage.value) return;
  
  const pageNum = Number(jumpPage.value);
  if (isNaN(pageNum)) {
    ElMessage.warning('请输入有效的页码');
    return;
  }
  
  const maxPage = Math.ceil(pagination.total / pagination.pageSize) || 1;
  if (pageNum < 1 || pageNum > maxPage) {
    ElMessage.warning(`页码应在 1 至 ${maxPage} 之间`);
    return;
  }
  
  pagination.currentPage = pageNum;
  loadCategories();
  jumpPage.value = '';
};

// 组件挂载时加载数据
onMounted(() => {
  loadCategories();
});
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
    
    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="filter-group">
        <el-form :inline="true">
          <el-form-item label="状态">
            <el-select v-model="filters.status" placeholder="全部" style="width: 120px;">
              <el-option label="全部" value="all"></el-option>
              <el-option label="启用" value="active"></el-option>
              <el-option label="禁用" value="inactive"></el-option>
            </el-select>
          </el-form-item>
          
          <el-form-item>
            <el-button type="primary" @click="searchCategories">筛选</el-button>
            <el-button @click="filters.status = 'all'; filters.searchQuery = ''; searchCategories()">重置</el-button>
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
    <div class="table-container">
      <el-table 
        :data="categoriesList" 
        border 
        stripe 
        :fit="true"
        style="width: 100%"
        class="categories-table"
        v-loading="tableLoading"
      >
        <el-table-column prop="id" label="ID" width="8%" align="center" />
        <el-table-column prop="name" label="分类名称" width="20%" align="center" />
        <el-table-column prop="skillCount" label="技能数量" width="12%" align="center" />
        <el-table-column prop="createTime" label="创建时间" width="20%" align="center" />
        <el-table-column prop="updateTime" label="最后修改时间" width="20%" align="center" />
        <el-table-column label="操作" width="20%" align="center">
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
              <el-button type="danger" text @click="deleteCategoryById(row)">
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- 分页 -->
    <div class="custom-pagination-container">
      <div class="pagination-info-box">
        <span>共 {{ pagination.total }} 条数据，每页</span>
        <el-select v-model="pagination.pageSize" @change="handleSizeChange" size="small">
          <el-option
            v-for="item in pagination.pageSizes"
            :key="item"
            :label="`${item}条`"
            :value="item"
          />
        </el-select>
      </div>
      
      <div class="pagination-button-box">
        <el-button 
          size="small" 
          @click="pagination.currentPage > 1 && handlePageChange(pagination.currentPage - 1)"
          :disabled="pagination.currentPage <= 1"
        >上一页</el-button>
        
        <span class="pagination-current">{{ pagination.currentPage }} / {{ Math.ceil(pagination.total / pagination.pageSize) || 1 }}</span>
        
        <el-button 
          size="small" 
          @click="pagination.currentPage < Math.ceil(pagination.total / pagination.pageSize) && handlePageChange(pagination.currentPage + 1)"
          :disabled="pagination.currentPage >= Math.ceil(pagination.total / pagination.pageSize)"
        >下一页</el-button>
        
        <div class="pagination-jump-box">
          <span>前往</span>
          <el-input
            v-model="jumpPage"
            size="small"
            @keyup.enter="jumpToPage"
          />
          <span>页</span>
          <el-button size="small" @click="jumpToPage">跳转</el-button>
        </div>
      </div>
    </div>
    
    <!-- 分类详情对话框-->
    <el-dialog
      v-model="detailDialogVisible"
      title="分类详情"
      width="50%"
    >
      <div v-if="currentCategory" class="category-detail">
        <h2 class="category-detail-title">{{ currentCategory.name }}</h2>
        
        <el-descriptions border direction="vertical" :column="1">
          <el-descriptions-item label="分类ID">{{ currentCategory.id }}</el-descriptions-item>
          <el-descriptions-item label="分类名称">{{ currentCategory.name }}</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ currentCategory.createTime }}</el-descriptions-item>
          <el-descriptions-item v-if="currentCategory.updateTime" label="最后更新时间">
            {{ currentCategory.updateTime }}
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag
              :type="currentCategory.status === 1 ? 'success' : 'info'"
            >
              {{ currentCategory.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="技能数量">{{ currentCategory.skillCount }}</el-descriptions-item>
        </el-descriptions>
        
        <div class="category-detail-actions">
          <el-button type="warning" @click="editCategory(currentCategory); detailDialogVisible = false">
            <el-icon><Edit /></el-icon>
            编辑分类
          </el-button>
          <el-button type="danger" @click="deleteCategoryById(currentCategory); detailDialogVisible = false">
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
        <el-form-item label="分类名称" prop="categoryName">
          <el-input v-model="categoryForm.categoryName" placeholder="请输入分类名称" />
        </el-form-item>
        
        <el-form-item label="状态">
          <el-switch
            v-model="categoryForm.status"
            :active-value="1"
            :inactive-value="0"
            active-text="启用"
            inactive-text="禁用"
          ></el-switch>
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
  padding: 0;
  margin: 0 !important;
  width: 100%;
  box-sizing: border-box;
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

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  background-color: #f5f7fa;
  padding: 10px;
  border-radius: 4px;
  flex-wrap: wrap;
  width: 100%;
  box-sizing: border-box;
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

.table-container {
  margin-bottom: 20px;
  width: 100%;
  overflow-x: hidden;
  padding: 0;
  position: relative;
  box-sizing: border-box;
}

.categories-table {
  width: 100% !important;
  table-layout: fixed !important;
  border-spacing: 0 !important;
  box-sizing: border-box !important;
}

.category-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: nowrap;
  gap: 10px;
  height: 100%;
}

.category-actions .el-button {
  padding: 8px 12px;
  margin: 0;
  font-size: 14px;
  height: 36px;
}

.category-actions .el-button .el-icon {
  font-size: 14px;
  margin-right: 4px;
}

:deep(.el-table) {
  box-sizing: border-box;
  margin: 0 !important;
  padding: 0 !important;
  width: 100% !important;
  table-layout: fixed !important;
  border-collapse: collapse !important;
}

:deep(.el-table__inner-wrapper),
:deep(.el-scrollbar__wrap),
:deep(.el-scrollbar),
:deep(.el-table__body),
:deep(.el-table__header),
:deep(.el-table__header-wrapper),
:deep(.el-table__body-wrapper),
:deep(.el-table__footer-wrapper) {
  width: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  box-sizing: border-box !important;
}

:deep(.el-table__cell) {
  padding: 10px !important;
  text-align: center !important;
  height: 60px !important;
  line-height: 40px !important;
}

:deep(.el-table .cell) {
  padding-left: 5px !important;
  padding-right: 5px !important;
  white-space: nowrap !important;
  line-height: 1.5 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  height: 100% !important;
}

.custom-pagination-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 15px;
  padding: 10px;
  box-sizing: border-box;
  width: 100%;
  background-color: #f5f7fa;
  border-radius: 4px;
}

.pagination-info-box {
  display: flex;
  align-items: center;
  color: #606266;
  font-size: 13px;
  gap: 5px;
}

.pagination-info-box .el-select {
  width: 80px;
  margin: 0 5px;
}

.pagination-button-box {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pagination-current {
  margin: 0 10px;
  color: #606266;
  font-size: 13px;
  font-weight: bold;
}

.pagination-jump-box {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-left: 15px;
}

.pagination-jump-box .el-input {
  width: 50px;
  margin: 0 5px;
}

.pagination-jump-box .el-input :deep(.el-input__wrapper) {
  padding: 0 8px;
}

.category-detail {
  padding: 0 10px;
}

.category-detail-title {
  font-size: 18px;
  color: #303133;
  margin-bottom: 20px;
  text-align: center;
}

.category-detail-actions {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  gap: 20px;
}
</style>
