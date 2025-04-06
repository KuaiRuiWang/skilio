<script setup lang="ts">
// 用户管理页面
import { ref, reactive, computed, onMounted } from 'vue';
import { Plus, Search, Refresh, ArrowDown, Edit, View, Delete, Warning, CircleCheck, CircleClose, Phone, Message } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';
import type { FormInstance, UploadProps, UploadUserFile } from 'element-plus';
import type { MessageBoxType } from 'element-plus/es/components/message-box/src/message-box.type'

// 定义用户类型
interface UserItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  createTime: string;
  avatar: string;
  remark?: string;
  [key: string]: any; // 添加索引签名以允许动态属性访问
}

// 定义用户表单类型
interface UserFormData {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  avatar: string;
  [key: string]: any; // 添加索引签名以允许动态属性访问
}

// 修改统计数据，移除角色和待验证相关统计
const userStats = reactive({
  totalUsers: 156,
  activeUsers: 127,
  newUsersToday: 8,
  newUsersWeek: 35
});

// 搜索和筛选中移除角色筛选
const searchQuery = ref('');
const searchType = ref('name'); // 添加搜索类型字段
const userStatus = ref('');
const dateRange = ref<string[]>([]);
const advancedFilters = ref(false);
const searchLoading = ref(false);
const tableLoading = ref(false);

// 多选相关
const multipleSelection = ref<UserItem[]>([]);
const hasSelected = computed(() => multipleSelection.value.length > 0);

// 表格ref
const userTableRef = ref<any>(null);

// 分页
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(100);

// 表格数据
const userList = reactive<UserItem[]>([
  {
    id: '10001',
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138001',
    status: 'active',
    createTime: '2023-03-15 14:30:22',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  },
  {
    id: '10002',
    name: '李四',
    email: 'lisi@example.com',
    phone: '13900139002',
    status: 'active',
    createTime: '2023-02-20 09:15:48',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  },
  {
    id: '10003',
    name: '王五',
    email: 'wangwu@example.com',
    phone: '13700137003',
    status: 'disabled',
    createTime: '2023-03-10 16:42:15',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  },
  {
    id: '10004',
    name: '赵六',
    email: 'zhaoliu@example.com',
    phone: '13600136004',
    status: 'active',
    createTime: '2023-01-05 10:22:36',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  },
  {
    id: '10005',
    name: '钱七',
    email: 'qianqi@example.com',
    phone: '13500135005',
    status: 'active',
    createTime: '2023-03-18 08:11:09',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  }
]);

// 用户表单相关，移除角色和标签字段
const userFormVisible = ref(false);
const userFormTitle = ref('添加用户');
const isEditMode = ref(false);
const userForm = reactive<UserFormData>({
  id: '',
  name: '',
  email: '',
  phone: '',
  status: 'active',
  avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
});

// 表单校验规则
const userFormRules = {
  name: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度应为2-20个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号码', trigger: 'blur' }
  ]
};

// 用户详情对话框
const userDetailVisible = ref(false);
const currentUserDetail = ref<UserItem | null>(null);

// 用户表单ref
const userFormRef = ref<FormInstance | null>(null);

// 上传头像相关
const avatarUrl = ref('');
const avatarLoading = ref(false);

const handleAvatarSuccess: UploadProps['onSuccess'] = (
  response,
  uploadFile
) => {
  avatarLoading.value = false;
  avatarUrl.value = URL.createObjectURL(uploadFile.raw!);
  userForm.avatar = avatarUrl.value;
  ElMessage.success('头像上传成功');
};

const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
  avatarLoading.value = true;
  if (rawFile.type !== 'image/jpeg' && rawFile.type !== 'image/png') {
    ElMessage.error('头像必须为JPG或PNG格式!');
    avatarLoading.value = false;
    return false;
  } else if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error('头像大小不能超过2MB!');
    avatarLoading.value = false;
    return false;
  }
  return true;
};

// 模拟上传头像操作
const simulateAvatarUpload = (file: File) => {
  avatarLoading.value = true;
  
  // 模拟上传延迟
  setTimeout(() => {
    avatarLoading.value = false;
    avatarUrl.value = URL.createObjectURL(file);
    userForm.avatar = avatarUrl.value;
    ElMessage.success('头像上传成功');
  }, 1500);
  return false; // 阻止默认上传行为
};

// 搜索用户
const searchUsers = () => {
  if (!searchQuery.value.trim()) {
    ElMessage.warning('请输入搜索内容');
    return;
  }
  
  searchLoading.value = true;
  
  // 根据不同的搜索类型执行不同的查询逻辑
  setTimeout(() => {
    searchLoading.value = false;
    
    // 实际应用中，这里需要根据searchType和searchQuery调用不同的API
    if (searchType.value === 'phone') {
      // 手机号精确查找
      ElMessage.success(`正在精确查找手机号: ${searchQuery.value}`);
    } else {
      // 用户名或邮箱模糊查询
      ElMessage.success(`正在${searchType.value === 'name' ? '用户名' : '邮箱'}模糊查询: ${searchQuery.value}`);
    }
  }, 500);
};

// 重置搜索条件
const resetSearch = () => {
  searchQuery.value = '';
  searchType.value = 'name';
  userStatus.value = '';
  dateRange.value = [];
  ElMessage.info('已重置搜索条件');
};

// 打开添加用户对话框
const openAddUserDialog = () => {
  // 重置表单
  resetUserForm();
  userFormTitle.value = '添加用户';
  isEditMode.value = false;
  userFormVisible.value = true;
};

// 打开编辑用户对话框
const openEditUserDialog = (user: UserItem) => {
  resetUserForm();
  userFormTitle.value = '编辑用户';
  isEditMode.value = true;
  // 填充表单数据
  Object.keys(userForm).forEach(key => {
    if (key in user) {
      userForm[key] = user[key];
    }
  });
  // 清空密码字段
  userForm.password = '';
  userForm.confirmPassword = '';
  
  userFormVisible.value = true;
};

// 重置用户表单
const resetUserForm = () => {
  if (userFormRef.value) {
    userFormRef.value.resetFields();
  }
  
  userForm.id = '';
  userForm.name = '';
  userForm.email = '';
  userForm.phone = '';
  userForm.status = 'active';
  userForm.avatar = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png';
};

// 添加缺少的函数定义
const formLoading = ref(false);

// 刷新用户列表
const refreshUserList = () => {
  tableLoading.value = true;
  
  // 模拟加载延迟
  setTimeout(() => {
    tableLoading.value = false;
    ElMessage.success('用户列表已刷新');
  }, 800);
};

// 处理分页大小变化
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  // 这里应该重新加载用户数据
};

// 处理当前页变化
const handleCurrentChange = (page: number) => {
  currentPage.value = page;
  // 这里应该重新加载用户数据
};

// 修复ElMessageBox调用，确保使用正确的API格式
const deleteUser = (id: string) => {
  ElMessageBox.confirm('确定要删除该用户吗？此操作不可恢复！', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = userList.findIndex(user => user.id === id);
    if (index !== -1) {
      userList.splice(index, 1);
      ElMessage.success('用户已删除');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 修复表单验证回调函数
const submitUserForm = (formEl: FormInstance | null) => {
  if (!formEl) return;
  
  formEl.validate((valid) => {
    if (valid) {
      formLoading.value = true;
      
      // 模拟API调用
      setTimeout(() => {
        if (userFormTitle.value === '添加用户') {
          // 添加用户
          const newUser: UserItem = {
            id: `1000${userList.length + 1}`,
            name: userForm.name,
            email: userForm.email,
            phone: userForm.phone,
            status: userForm.status,
            createTime: new Date().toLocaleString(),
            avatar: userForm.avatar,
            remark: ''
          };
          
          userList.push(newUser);
          ElMessage.success('添加用户成功');
        } else {
          // 编辑用户
          const index = userList.findIndex(user => user.id === userForm.id);
          if (index !== -1) {
            // 更新用户信息时，只拷贝存在于UserItem接口定义中的字段
            userList[index] = {
              ...userList[index],
              name: userForm.name,
              email: userForm.email,
              phone: userForm.phone,
              status: userForm.status,
              avatar: userForm.avatar
            };
            
            ElMessage.success('更新用户成功');
          }
        }
        
        formLoading.value = false;
        userFormVisible.value = false;
      }, 1000);
    }
    return undefined; // 确保返回类型兼容
  });
};

// 添加表格选择变更处理函数
const handleSelectionChange = (selection: UserItem[]) => {
  multipleSelection.value = selection;
};

// 批量禁用用户
const batchDisableUsers = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要禁用的用户');
    return;
  }
  
  ElMessageBox.confirm(`确定要禁用选中的 ${multipleSelection.value.length} 个用户吗？`, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    multipleSelection.value.forEach(user => {
      const index = userList.findIndex(item => item.id === user.id);
      if (index !== -1) {
        userList[index].status = 'disabled';
      }
    });
    ElMessage.success(`已禁用 ${multipleSelection.value.length} 个用户`);
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 批量启用用户
const batchEnableUsers = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要启用的用户');
    return;
  }
  
  ElMessageBox.confirm(`确定要启用选中的 ${multipleSelection.value.length} 个用户吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    multipleSelection.value.forEach(user => {
      const index = userList.findIndex(item => item.id === user.id);
      if (index !== -1) {
        userList[index].status = 'active';
      }
    });
    ElMessage.success(`已启用 ${multipleSelection.value.length} 个用户`);
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 批量删除用户
const batchDeleteUsers = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要删除的用户');
    return;
  }
  
  ElMessageBox.confirm(`确定要删除选中的 ${multipleSelection.value.length} 个用户吗？此操作不可恢复！`, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const ids = multipleSelection.value.map(user => user.id);
    for (let i = userList.length - 1; i >= 0; i--) {
      if (ids.includes(userList[i].id)) {
        userList.splice(i, 1);
      }
    }
    ElMessage.success(`已删除 ${multipleSelection.value.length} 个用户`);
    multipleSelection.value = [];
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 查看用户详情
const viewUser = (id: string) => {
  const user = userList.find(u => u.id === id);
  if (user) {
    currentUserDetail.value = { ...user };
    userDetailVisible.value = true;
  }
};

// 编辑用户
const editUser = (id: string) => {
  const user = userList.find(u => u.id === id);
  if (user) {
    openEditUserDialog(user);
  }
};

// 禁用用户
const disableUser = (id: string) => {
  ElMessageBox.confirm('确定要禁用该用户账号吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = userList.findIndex(user => user.id === id);
    if (index !== -1) {
      userList[index] = { ...userList[index], status: 'disabled' };
      ElMessage.success('用户账号已禁用');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 启用用户
const enableUser = (id: string) => {
  ElMessageBox.confirm('确定要启用该用户账号吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    const index = userList.findIndex(user => user.id === id);
    if (index !== -1) {
      userList[index] = { ...userList[index], status: 'active' };
      ElMessage.success('用户账号已启用');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 页面加载时初始化
onMounted(() => {
  // 模拟加载数据
  tableLoading.value = true;
  
  setTimeout(() => {
    tableLoading.value = false;
  }, 500);
});
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">用户管理</h2>
      <div class="header-actions">
        <el-button type="primary" :icon="Plus" @click="openAddUserDialog">添加用户</el-button>
        <el-button :icon="Refresh" @click="refreshUserList">刷新列表</el-button>
      </div>
    </div>
    
    <!-- 用户统计卡片 -->
    <div class="stats-cards">
      <el-card shadow="hover" class="stat-card">
        <template #header>
          <div class="stat-card-header">
            <span>用户总数</span>
          </div>
        </template>
        <div class="stat-value">{{ userStats.totalUsers }}</div>
        <div class="stat-detail">
          <span>活跃用户：<span class="stat-highlight">{{ userStats.activeUsers }}</span></span>
        </div>
      </el-card>
      
      <el-card shadow="hover" class="stat-card">
        <template #header>
          <div class="stat-card-header">
            <span>今日新增</span>
          </div>
        </template>
        <div class="stat-value">{{ userStats.newUsersToday }}</div>
        <div class="stat-detail">
          <span>本周新增：<span class="stat-highlight">{{ userStats.newUsersWeek }}</span></span>
        </div>
      </el-card>
    </div>
    
    <!-- 筛选栏 -->
    <el-card class="filter-card">
      <div class="filter-container">
        <div class="filter-item search-item">
          <el-input 
            placeholder="输入搜索内容" 
            v-model="searchQuery" 
            clearable
            @keyup.enter="searchUsers"
          >
            <template #prepend>
              <el-select v-model="searchType" style="width: 115px;">
                <el-option label="用户名" value="name"></el-option>
                <el-option label="邮箱" value="email"></el-option>
                <el-option label="手机号" value="phone"></el-option>
              </el-select>
            </template>
            <template #append>
              <el-button :icon="Search" @click="searchUsers">搜索</el-button>
            </template>
          </el-input>
        </div>
        
        <div class="filter-item">
          <el-select v-model="userStatus" placeholder="用户状态" clearable>
            <el-option label="全部" value=""></el-option>
            <el-option label="活跃" value="active"></el-option>
            <el-option label="禁用" value="disabled"></el-option>
          </el-select>
        </div>
        
        <div class="filter-item date-range-item">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="注册开始日期"
            end-placeholder="注册结束日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
          ></el-date-picker>
        </div>
        
        <div class="filter-actions">
          <el-button type="primary" :icon="Search" @click="searchUsers" :loading="searchLoading">搜索</el-button>
          <el-button :icon="Refresh" @click="resetSearch">重置</el-button>
        </div>
      </div>
    </el-card>
    
    <!-- 批量操作栏 -->
    <div class="batch-actions" v-if="hasSelected">
      <span class="selected-count">已选择 {{ multipleSelection.length }} 项</span>
      <div class="action-buttons">
        <el-button size="small" type="success" @click="batchEnableUsers">
          <el-icon><CircleCheck /></el-icon>批量启用
        </el-button>
        <el-button size="small" type="warning" @click="batchDisableUsers">
          <el-icon><CircleClose /></el-icon>批量禁用
        </el-button>
        <el-button size="small" type="danger" @click="batchDeleteUsers">
          <el-icon><Delete /></el-icon>批量删除
        </el-button>
      </div>
    </div>
    
    <!-- 用户列表 -->
    <el-card class="table-card">
      <el-table 
        ref="userTableRef"
        :data="userList" 
        style="width: 100%" 
        v-loading="tableLoading"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"></el-table-column>
        
        <el-table-column label="用户" min-width="160">
          <template #default="scope">
            <div class="user-info-cell">
              <el-avatar :size="40" :src="scope.row.avatar"></el-avatar>
              <div class="user-info-details">
                <div class="user-name">{{ scope.row.name }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column prop="email" label="邮箱" min-width="180"></el-table-column>
        
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="phone" label="手机号" width="120"></el-table-column>
        
        <el-table-column label="状态" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.status === 'active'" type="success">活跃</el-tag>
            <el-tag v-else-if="scope.row.status === 'disabled'" type="danger">禁用</el-tag>
          </template>
        </el-table-column>
        
        <el-table-column prop="createTime" label="注册时间" width="180" sortable></el-table-column>
        
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <div class="table-actions">
              <el-tooltip content="查看详情" placement="top">
                <el-button type="primary" text size="small" @click="viewUser(scope.row.id)">
                  <el-icon><View /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="编辑" placement="top">
                <el-button type="primary" text size="small" @click="editUser(scope.row.id)">
                  <el-icon><Edit /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="禁用账号" placement="top" v-if="scope.row.status === 'active'">
                <el-button 
                  type="warning" 
                  text 
                  size="small" 
                  @click="disableUser(scope.row.id)"
                >
                  <el-icon><Warning /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="启用账号" placement="top" v-if="scope.row.status === 'disabled'">
                <el-button 
                  type="success" 
                  text 
                  size="small" 
                  @click="enableUser(scope.row.id)"
                >
                  <el-icon><CircleCheck /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="删除" placement="top">
                <el-button type="danger" text size="small" @click="deleteUser(scope.row.id)">
                  <el-icon><Delete /></el-icon>
                </el-button>
              </el-tooltip>
            </div>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:currentPage="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          background
        ></el-pagination>
      </div>
    </el-card>
    
    <!-- 添加/编辑用户对话框 -->
    <el-dialog
      v-model="userFormVisible"
      :title="userFormTitle"
      width="600px"
      destroy-on-close
    >
      <el-form ref="userFormRef" :model="userForm" :rules="userFormRules" label-width="100px">
        <div class="avatar-upload">
          <el-upload
            class="avatar-uploader"
            action="#"
            :show-file-list="false"
            :before-upload="beforeAvatarUpload"
            :http-request="simulateAvatarUpload"
          >
            <img v-if="userForm.avatar" :src="userForm.avatar" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
          <p class="avatar-tip">点击上传头像</p>
        </div>
        
        <el-form-item label="姓名" prop="name">
          <el-input v-model="userForm.name" placeholder="请输入用户姓名"></el-input>
        </el-form-item>
        
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="userForm.email" placeholder="请输入邮箱地址"></el-input>
        </el-form-item>
        
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="userForm.phone" placeholder="请输入手机号码"></el-input>
        </el-form-item>
        
        <el-form-item label="状态" prop="status">
          <el-select v-model="userForm.status" placeholder="请选择状态">
            <el-option label="活跃" value="active"></el-option>
            <el-option label="禁用" value="disabled"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="userFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitUserForm(userFormRef)">
            确认
          </el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 用户详情对话框 -->
    <el-dialog
      v-model="userDetailVisible"
      title="用户详情"
      width="800px"
    >
      <div v-if="currentUserDetail" class="user-detail">
        <!-- 用户详情头部 -->
        <div class="user-detail-header">
          <el-avatar :size="80" :src="currentUserDetail.avatar"></el-avatar>
          <div class="user-detail-title">
            <div class="user-name-wrapper">
              <h3>{{ currentUserDetail.name }}</h3>
              <div class="user-status-tags">
                <el-tag 
                  v-if="currentUserDetail.status === 'active'" 
                  effect="plain" 
                  type="success"
                >活跃</el-tag>
                <el-tag 
                  v-else-if="currentUserDetail.status === 'disabled'" 
                  effect="plain" 
                  type="danger"
                >禁用</el-tag>
              </div>
            </div>
            <div class="user-contact">
              <div class="contact-item">
                <el-icon><Message /></el-icon>
                <span>{{ currentUserDetail.email }}</span>
              </div>
              <div class="contact-item">
                <el-icon><Phone /></el-icon>
                <span>{{ currentUserDetail.phone }}</span>
              </div>
            </div>
          </div>
          <div class="user-quick-actions">
            <el-button type="primary" @click="editUser(currentUserDetail.id)">编辑信息</el-button>
          </div>
        </div>
        
        <el-divider />
        
        <!-- 用户详情选项卡 -->
        <el-tabs>
          <el-tab-pane label="基本信息">
            <el-descriptions :column="2" border>
              <el-descriptions-item label="用户ID">{{ currentUserDetail.id }}</el-descriptions-item>
              <el-descriptions-item label="注册时间">{{ currentUserDetail.createTime }}</el-descriptions-item>
              <el-descriptions-item label="邮箱">{{ currentUserDetail.email }}</el-descriptions-item>
              <el-descriptions-item label="手机号">{{ currentUserDetail.phone }}</el-descriptions-item>
              <el-descriptions-item label="账号状态">
                <el-tag v-if="currentUserDetail.status === 'active'" type="success">活跃</el-tag>
                <el-tag v-else-if="currentUserDetail.status === 'disabled'" type="danger">禁用</el-tag>
              </el-descriptions-item>
            </el-descriptions>
          </el-tab-pane>
        </el-tabs>
        
        <div class="user-detail-actions">
          <div class="action-left">
            <el-popconfirm
              title="确定要删除该用户吗？"
              confirm-button-text="确定"
              cancel-button-text="取消"
              @confirm="deleteUser(currentUserDetail.id); userDetailVisible = false"
            >
              <template #reference>
                <el-button type="danger" plain>删除用户</el-button>
              </template>
            </el-popconfirm>
          </div>
          
          <div class="action-right">
            <el-button 
              v-if="currentUserDetail.status === 'active'" 
              type="warning" 
              @click="disableUser(currentUserDetail.id)"
            >禁用账号</el-button>
            <el-button 
              v-if="currentUserDetail.status === 'disabled'" 
              type="success" 
              @click="enableUser(currentUserDetail.id)"
            >启用账号</el-button>
            <el-button @click="userDetailVisible = false">关闭</el-button>
          </div>
        </div>
      </div>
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
  font-size: 24px;
  font-weight: 600;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 10px;
}

/* 统计卡片样式 */
.stats-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: 1fr;
  }
}

.stat-card {
  transition: all 0.3s;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.stat-card-header {
  font-size: 14px;
  color: #606266;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-value {
  font-size: 28px;
  font-weight: 600;
  margin: 10px 0;
  color: #303133;
}

.stat-detail {
  font-size: 14px;
  color: #909399;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-highlight {
  color: #409EFF;
  font-weight: 500;
}

/* 筛选栏样式 */
.filter-card {
  margin-bottom: 20px;
}

.filter-container {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: center;
}

.filter-item {
  min-width: 180px;
}

.search-item {
  min-width: 380px;
  flex-grow: 1;
}

.date-range-item {
  min-width: 320px;
}

.filter-actions {
  display: flex;
  gap: 10px;
}

/* 调整下拉框的样式 */
:deep(.el-select .el-input) {
  width: 115px;
}

/* 批量操作栏样式 */
.batch-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #ecf5ff;
  padding: 10px 15px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.selected-count {
  font-weight: 500;
  color: #409EFF;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.table-card {
  margin-bottom: 20px;
}

.user-info-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-info-details {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-weight: 500;
}

.user-email {
  font-size: 12px;
  color: #999;
}

.table-actions {
  display: flex;
  align-items: center;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.danger-item {
  color: #f56c6c;
}

.reset-password-tip {
  font-size: 13px;
  color: #909399;
}

.avatar-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.avatar-actions {
  margin-top: 10px;
}

.user-detail-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.user-detail-title {
  flex: 1;
}

.user-name-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.user-name-wrapper h3 {
  margin: 0;
  font-size: 20px;
}

.user-status-tags {
  display: flex;
  gap: 5px;
}

.user-contact {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #606266;
}

.user-quick-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  align-items: center;
}

.user-detail-actions {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.empty-data {
  padding: 30px 0;
}
</style> 