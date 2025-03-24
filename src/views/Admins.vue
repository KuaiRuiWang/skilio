<script setup lang="ts">
// 管理员账号页面
import { ref, reactive, computed } from 'vue';
import { Plus, Search, ArrowUp, ArrowDown, Minus, Edit, Lock, Unlock, Delete, User, Message, Upload, Key, Check } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';
import type { MessageBoxData } from 'element-plus';

// 搜索和筛选
const roleFilter = ref('');
const statusFilter = ref('');
const searchQuery = ref('');

// 分页
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(8);

// 获取筛选后的管理员列表
const filteredAdminList = computed(() => {
  return adminList.filter(admin => {
    // 角色筛选
    if (roleFilter.value && admin.role !== roleFilter.value) {
      return false;
    }
    
    // 状态筛选
    if (statusFilter.value && admin.status !== statusFilter.value) {
      return false;
    }
    
    // 搜索条件筛选（姓名或邮箱）
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      return admin.name.toLowerCase().includes(query) || 
             admin.email.toLowerCase().includes(query);
    }
    
    return true;
  });
});

// 分页数据
const paginatedAdminList = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredAdminList.value.slice(start, end);
});

// 计算总数
const filteredTotal = computed(() => {
  return filteredAdminList.value.length;
});

// 表格数据
const adminList = reactive([
  {
    id: '1',
    name: '张管理',
    email: 'admin@skilio.com',
    role: 'super',
    roleName: '超级管理员',
    permissions: '全部权限',
    createTime: '2023-01-01',
    lastLogin: '2023-08-15 10:24',
    status: 'active',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg'
  },
  {
    id: '2',
    name: '李内容',
    email: 'content@skilio.com',
    role: 'content',
    roleName: '内容管理员',
    permissions: '内容管理权限',
    createTime: '2023-02-15',
    lastLogin: '2023-08-14 16:42',
    status: 'active',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg'
  },
  {
    id: '3',
    name: '王客服',
    email: 'support@skilio.com',
    role: 'support',
    roleName: '客服人员',
    permissions: '用户管理权限',
    createTime: '2023-03-05',
    lastLogin: '2023-08-10 09:15',
    status: 'inactive',
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg'
  },
  {
    id: '4',
    name: '赵统计',
    email: 'stats@skilio.com',
    role: 'readonly',
    roleName: '只读账号',
    permissions: '只读权限',
    createTime: '2023-04-10',
    lastLogin: '2023-07-28 14:30',
    status: 'locked',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg'
  },
  {
    id: '5',
    name: '钱财务',
    email: 'finance@skilio.com',
    role: 'content',
    roleName: '内容管理员',
    permissions: '内容管理权限',
    createTime: '2023-05-20',
    lastLogin: '2023-08-12 11:05',
    status: 'active',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg'
  }
]);

// 角色选项
const roleOptions = [
  { value: 'super', label: '超级管理员' },
  { value: 'content', label: '内容管理员' },
  { value: 'support', label: '客服人员' },
  { value: 'readonly', label: '只读账号' }
];

// 对话框状态
const dialogVisible = ref(false);
const dialogType = ref('add'); // add, edit
const dialogTitle = ref('添加管理员');

// 表单数据
const formRef = ref<FormInstance>();
const formData = reactive({
  id: '',
  name: '',
  email: '',
  role: 'content',
  permissions: '',
  avatar: ''
});

// 表单验证规则
const formRules = reactive<FormRules>({
  name: [
    { required: true, message: '请输入管理员姓名', trigger: 'blur' },
    { min: 2, max: 20, message: '长度应为2-20个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入管理员邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  role: [
    { required: true, message: '请选择管理员角色', trigger: 'change' }
  ],
  permissions: [
    { required: true, message: '请输入权限描述', trigger: 'blur' }
  ]
});

// 操作方法
const editAdmin = (id: string) => {
  const admin = adminList.find(item => item.id === id);
  if (admin) {
    dialogType.value = 'edit';
    dialogTitle.value = '编辑管理员';
    Object.assign(formData, {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      permissions: admin.permissions,
      avatar: admin.avatar
    });
    dialogVisible.value = true;
  }
};

const lockAdmin = (id: string) => {
  ElMessageBox.confirm(
    '确定要锁定该管理员账号吗？锁定后，该账号将无法登录系统，直到被解锁。',
    '锁定确认',
    {
      confirmButtonText: '确定锁定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(() => {
      const admin = adminList.find(item => item.id === id);
      if (admin) {
        admin.status = 'locked';
        ElMessage.success(`已锁定管理员"${admin.name}"的账号`);
      }
    })
    .catch(() => {
      ElMessage.info('已取消锁定操作');
    });
};

const unlockAdmin = (id: string) => {
  const admin = adminList.find(item => item.id === id);
  if (admin) {
    admin.status = 'active';
    ElMessage.success(`已解锁管理员"${admin.name}"的账号`);
  }
};

const deleteAdmin = (id: string) => {
  ElMessageBox.confirm(
    '确定要删除该管理员账号吗？此操作不可逆，删除后数据将无法恢复。',
    '删除确认',
    {
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(() => {
      const index = adminList.findIndex(item => item.id === id);
      if (index !== -1) {
        const name = adminList[index].name;
        adminList.splice(index, 1);
        total.value--;
        ElMessage.success(`已删除管理员"${name}"的账号`);
      }
    })
    .catch(() => {
      ElMessage.info('已取消删除操作');
    });
};

// 添加管理员
const addAdmin = () => {
  dialogType.value = 'add';
  dialogTitle.value = '添加管理员';
  Object.assign(formData, {
    id: '',
    name: '',
    email: '',
    role: 'content',
    permissions: '',
    avatar: ''
  });
  dialogVisible.value = true;
};

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return;
  
  await formRef.value.validate((valid, fields) => {
    if (valid) {
      loadingState.value = true;
      
      // 模拟API调用延迟
      setTimeout(() => {
        if (dialogType.value === 'add') {
          // 添加管理员
          const newAdmin = {
            id: (adminList.length + 1).toString(),
            name: formData.name,
            email: formData.email,
            role: formData.role,
            roleName: roleOptions.find(item => item.value === formData.role)?.label || '',
            permissions: formData.permissions,
            createTime: new Date().toISOString().split('T')[0],
            lastLogin: '-',
            status: 'inactive',
            avatar: formData.avatar || 'https://randomuser.me/api/portraits/men/5.jpg'
          };
          adminList.push(newAdmin);
          total.value++;
          ElMessage.success(`已成功添加管理员"${formData.name}"`);
        } else {
          // 编辑管理员
          const admin = adminList.find(item => item.id === formData.id);
          if (admin) {
            admin.name = formData.name;
            admin.email = formData.email;
            admin.role = formData.role;
            admin.roleName = roleOptions.find(item => item.value === formData.role)?.label || '';
            admin.permissions = formData.permissions;
            if (formData.avatar) {
              admin.avatar = formData.avatar;
            }
            ElMessage.success(`已成功更新管理员"${formData.name}"的信息`);
          }
        }
        
        loadingState.value = false;
        dialogVisible.value = false;
      }, 1000);
    } else {
      // 滚动到第一个错误的表单项
      if (fields) {
        const firstErrorField = Object.keys(fields)[0];
        const errorElement = document.querySelector(`.el-form-item[prop="${firstErrorField}"]`);
        if (errorElement) {
          errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      
      ElMessage.error('请完善表单信息，确保所有必填项已填写');
    }
  });
};

// 取消表单
const cancelForm = () => {
  if (loadingState.value) {
    ElMessage.warning('操作处理中，请稍候...');
    return;
  }
  
  ElMessageBox.confirm(
    '确定要取消编辑吗？未保存的更改将会丢失。',
    '取消确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '继续编辑',
      type: 'warning'
    }
  )
    .then(() => {
      dialogVisible.value = false;
      ElMessage.info('已取消编辑');
    })
    .catch(() => {
      // 继续编辑
    });
};

// 初始化页面
const initPage = () => {
  // 实际应用中，这里会从后端获取数据
  // 模拟数据已在上方定义
};

// 重置筛选条件
const resetFilters = () => {
  roleFilter.value = '';
  statusFilter.value = '';
  searchQuery.value = '';
};

// 搜索管理员
const searchAdmins = () => {
  currentPage.value = 1; // 重置到第一页
  ElMessage.success('搜索完成');
};

// 分页变化
const handlePageChange = (page: number) => {
  currentPage.value = page;
};

// 每页条数变化
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  currentPage.value = 1; // 重置到第一页
};

// 操作状态
const loadingState = ref(false);
const uploadLoading = ref(false);

// 重置密码
const resetPassword = (id: string) => {
  const admin = adminList.find(item => item.id === id);
  if (!admin) return;
  
  ElMessageBox.confirm(
    `确定要重置管理员"${admin.name}"的密码吗？系统将生成随机密码并发送至其邮箱。`,
    '密码重置确认',
    {
      confirmButtonText: '确定重置',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(() => {
      loadingState.value = true;
      
      // 模拟API调用
      setTimeout(() => {
        loadingState.value = false;
        // 生成随机密码
        const newPassword = Math.random().toString(36).slice(-8);
        ElMessage({
          type: 'success',
          message: `已成功重置密码并发送至"${admin.email}"，临时密码为：${newPassword}`,
          duration: 5000
        });
      }, 1000);
    })
    .catch(() => {
      ElMessage.info('已取消密码重置操作');
    });
};

// 模拟上传头像
const handleAvatarUpload = (file: File) => {
  uploadLoading.value = true;
  
  // 检查文件类型
  const isImage = file.type.startsWith('image/');
  if (!isImage) {
    ElMessage.error('只能上传图片文件！');
    uploadLoading.value = false;
    return false;
  }
  
  // 检查文件大小 (限制2MB)
  const isLt2M = file.size / 1024 / 1024 < 2;
  if (!isLt2M) {
    ElMessage.error('上传图片大小不能超过2MB!');
    uploadLoading.value = false;
    return false;
  }
  
  // 模拟上传过程
  setTimeout(() => {
    // 预览头像
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      formData.avatar = reader.result as string;
      uploadLoading.value = false;
      ElMessage.success('头像上传成功！');
    };
  }, 1000);
  
  return false; // 阻止自动上传
};

// 激活管理员账号
const activateAdmin = (id: string) => {
  const admin = adminList.find(item => item.id === id);
  if (admin) {
    admin.status = 'active';
    ElMessage.success(`已成功激活管理员"${admin.name}"的账号`);
  }
};

initPage();
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">管理员账号</h2>
      <div class="header-actions">
        <el-button type="primary" :icon="Plus" @click="addAdmin">添加管理员</el-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <el-card class="stat-card" shadow="hover">
        <div class="stat-title">总管理员数</div>
        <div class="stat-value">{{ total }}</div>
        <div class="stat-change change-up">
          <el-icon><ArrowUp /></el-icon>
          2位 较上月
        </div>
      </el-card>
      
      <el-card class="stat-card" shadow="hover">
        <div class="stat-title">超级管理员</div>
        <div class="stat-value">2</div>
        <div class="stat-change">
          <el-icon><Minus /></el-icon>
          无变化
        </div>
      </el-card>
      
      <el-card class="stat-card" shadow="hover">
        <div class="stat-title">本月活跃管理员</div>
        <div class="stat-value">6</div>
        <div class="stat-change change-up">
          <el-icon><ArrowUp /></el-icon>
          1位 较上月
        </div>
      </el-card>
      
      <el-card class="stat-card" shadow="hover">
        <div class="stat-title">锁定账号</div>
        <div class="stat-value">1</div>
        <div class="stat-change">
          <el-icon><Minus /></el-icon>
          无变化
        </div>
      </el-card>
    </div>
    
    <!-- 筛选栏 -->
    <el-card class="filter-card" shadow="hover">
      <div class="filter-container">
        <div class="filter-item">
          <el-select v-model="roleFilter" placeholder="角色" clearable @change="searchAdmins">
            <el-option label="全部角色" value=""></el-option>
            <el-option v-for="item in roleOptions" :key="item.value" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </div>
        
        <div class="filter-item">
          <el-select v-model="statusFilter" placeholder="状态" clearable @change="searchAdmins">
            <el-option label="全部状态" value=""></el-option>
            <el-option label="已启用" value="active"></el-option>
            <el-option label="未激活" value="inactive"></el-option>
            <el-option label="已锁定" value="locked"></el-option>
          </el-select>
        </div>
        
        <div class="filter-item flex-grow">
          <el-input 
            placeholder="搜索管理员姓名或邮箱" 
            v-model="searchQuery" 
            :prefix-icon="Search"
            clearable
            @keyup.enter="searchAdmins"
          >
            <template #append>
              <el-button @click="searchAdmins">搜索</el-button>
            </template>
          </el-input>
        </div>
        
        <div class="filter-actions">
          <el-button type="default" @click="resetFilters">重置</el-button>
        </div>
      </div>
    </el-card>
    
    <!-- 管理员列表 -->
    <el-card class="table-card" shadow="hover" v-if="filteredTotal > 0">
      <el-table 
        :data="paginatedAdminList" 
        style="width: 100%" 
        border 
        stripe
        highlight-current-row
        :header-cell-style="{backgroundColor: '#f5f7fa'}"
        v-loading="loadingState"
        element-loading-text="加载中..."
      >
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        
        <el-table-column label="管理员信息" min-width="220">
          <template #default="scope">
            <div class="admin-info-cell">
              <el-avatar :size="40" :src="scope.row.avatar"></el-avatar>
              <div class="admin-info-details">
                <div class="admin-name">{{ scope.row.name }}</div>
                <div class="admin-email">{{ scope.row.email }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="角色" width="150">
          <template #default="scope">
            <el-tag 
              :type="
                scope.row.role === 'super' ? 'danger' :
                scope.row.role === 'content' ? 'success' :
                scope.row.role === 'support' ? 'warning' : 'info'
              "
              effect="dark"
              size="large"
              style="width: 100px; text-align: center"
            >
              {{ scope.row.roleName }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column prop="permissions" label="权限" width="150"></el-table-column>
        <el-table-column prop="createTime" label="添加时间" width="120"></el-table-column>
        <el-table-column prop="lastLogin" label="最后登录" width="160"></el-table-column>
        
        <el-table-column label="状态" width="120">
          <template #default="scope">
            <el-tag 
              :type="
                scope.row.status === 'active' ? 'success' :
                scope.row.status === 'inactive' ? 'info' : 'danger'
              "
              effect="light"
              style="width: 80px; text-align: center"
            >
              {{ 
                scope.row.status === 'active' ? '已启用' :
                scope.row.status === 'inactive' ? '未激活' : '已锁定'
              }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="240" fixed="right">
          <template #default="scope">
            <div class="action-buttons">
              <el-tooltip content="编辑" placement="top">
                <el-button type="primary" circle @click="editAdmin(scope.row.id)">
                  <el-icon><Edit /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="重置密码" placement="top">
                <el-button type="info" circle @click="resetPassword(scope.row.id)">
                  <el-icon><Key /></el-icon>
                </el-button>
              </el-tooltip>
              
              <!-- 激活按钮（仅对未激活账号显示） -->
              <el-tooltip 
                v-if="scope.row.status === 'inactive'" 
                content="激活账号" 
                placement="top"
              >
                <el-button 
                  type="success" 
                  circle
                  @click="activateAdmin(scope.row.id)"
                >
                  <el-icon><Check /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip 
                v-if="scope.row.status === 'active'" 
                content="锁定" 
                placement="top"
              >
                <el-button 
                  type="warning" 
                  circle
                  @click="lockAdmin(scope.row.id)"
                >
                  <el-icon><Lock /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip 
                v-if="scope.row.status === 'locked'" 
                content="解锁" 
                placement="top"
              >
                <el-button 
                  type="success" 
                  circle
                  @click="unlockAdmin(scope.row.id)"
                >
                  <el-icon><Unlock /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="删除" placement="top">
                <el-button 
                  type="danger" 
                  circle
                  @click="deleteAdmin(scope.row.id)"
                >
                  <el-icon><Delete /></el-icon>
                </el-button>
              </el-tooltip>
            </div>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container">
        <span class="pagination-info">共 {{ filteredTotal }} 条</span>
        <el-pagination
          background
          layout="sizes, prev, pager, next, jumper"
          :total="filteredTotal"
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[5, 10, 20, 50]"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        ></el-pagination>
      </div>
    </el-card>
    
    <!-- 无数据提示 -->
    <el-card class="empty-card" shadow="hover" v-else>
      <el-empty 
        description="未找到符合条件的管理员" 
        :image-size="200"
      >
        <template #description>
          <p>{{ searchQuery || roleFilter || statusFilter ? '未找到符合筛选条件的管理员' : '暂无管理员数据' }}</p>
        </template>
        <div class="empty-actions">
          <el-button type="primary" @click="addAdmin" v-if="!searchQuery && !roleFilter && !statusFilter">
            <el-icon><Plus /></el-icon>添加管理员
          </el-button>
          <el-button @click="resetFilters" v-if="searchQuery || roleFilter || statusFilter">
            重置筛选条件
          </el-button>
        </div>
      </el-empty>
    </el-card>
    
    <!-- 添加/编辑管理员对话框 -->
    <el-dialog 
      v-model="dialogVisible" 
      :title="dialogTitle" 
      width="500px" 
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      destroy-on-close
    >
      <el-form 
        ref="formRef" 
        :model="formData" 
        :rules="formRules" 
        label-width="80px"
        label-position="top"
      >
        <div class="avatar-container">
          <el-avatar :size="80" :src="formData.avatar || 'https://randomuser.me/api/portraits/men/5.jpg'"></el-avatar>
          <el-upload
            class="avatar-uploader"
            action="#"
            :show-file-list="false"
            :auto-upload="false"
            :on-change="handleAvatarUpload"
          >
            <el-button 
              size="small" 
              type="primary"
              :loading="uploadLoading"
              :icon="Upload"
            >
              {{ uploadLoading ? '上传中...' : '更换头像' }}
            </el-button>
            <div class="upload-tip" v-if="dialogType === 'edit'">建议上传正方形图片，大小不超过2MB</div>
          </el-upload>
        </div>
        
        <el-form-item label="姓名" prop="name">
          <el-input v-model="formData.name" placeholder="请输入管理员姓名" prefix-icon="User"></el-input>
        </el-form-item>
        
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" placeholder="请输入管理员邮箱" prefix-icon="Message"></el-input>
        </el-form-item>
        
        <el-form-item label="角色" prop="role">
          <el-select v-model="formData.role" placeholder="请选择管理员角色" style="width: 100%">
            <el-option 
              v-for="item in roleOptions" 
              :key="item.value" 
              :label="item.label" 
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="权限描述" prop="permissions">
          <el-input 
            v-model="formData.permissions" 
            type="textarea" 
            placeholder="请描述管理员权限范围"
            :rows="3"
          ></el-input>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelForm">取 消</el-button>
          <el-button type="primary" @click="submitForm" :loading="loadingState">
            {{ dialogType === 'add' ? '添 加' : '保 存' }}
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.page-container {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-title {
  font-size: 22px;
  font-weight: 600;
  margin: 0;
  color: #303133;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

@media (max-width: 1200px) {
  .stat-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stat-cards {
    grid-template-columns: 1fr;
  }
}

.stat-card {
  padding: 20px;
  transition: all 0.3s;
  border-radius: 8px;
}

.stat-title {
  font-size: 14px;
  color: #606266;
  margin-bottom: 12px;
}

.stat-value {
  font-size: 30px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #303133;
}

.stat-change {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #909399;
  gap: 4px;
}

.change-up {
  color: #67c23a;
}

.change-down {
  color: #f56c6c;
}

.filter-card {
  margin-bottom: 20px;
  border-radius: 8px;
}

.filter-container {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: center;
}

.filter-item {
  min-width: 150px;
}

.filter-item.flex-grow {
  flex-grow: 1;
  max-width: 400px;
}

.filter-actions {
  display: flex;
  gap: 10px;
}

.table-card {
  margin-bottom: 20px;
  border-radius: 8px;
}

.admin-info-cell {
  display: flex;
  align-items: center;
  padding: 8px 0;
}

.admin-info-details {
  margin-left: 12px;
}

.admin-name {
  font-weight: 500;
  font-size: 15px;
  color: #303133;
  margin-bottom: 4px;
}

.admin-email {
  font-size: 13px;
  color: #909399;
}

.action-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.pagination-info {
  margin-right: 15px;
  color: #606266;
  font-size: 14px;
}

.avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  gap: 10px;
}

.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
  text-align: center;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
}

/* 确保模态框内容有足够的内边距 */
:deep(.el-dialog__body) {
  padding: 20px 30px;
}

/* 确保表单标签与输入控件有足够的间距 */
:deep(.el-form-item__label) {
  padding-bottom: 8px;
  font-weight: 500;
}

.empty-card {
  text-align: center;
  padding: 40px 0;
}

.empty-actions {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style> 