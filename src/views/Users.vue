<script setup lang="ts">
// 用户管理页面
import { ref, reactive, computed, onMounted } from 'vue';
import { Plus, Upload, Download, Search, Refresh, ArrowDown, Edit, View, Delete, Setting, Key, Message, Warning, CircleCheck, CircleClose, Phone } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';
import type { FormInstance, UploadProps, UploadUserFile } from 'element-plus';
import type { MessageBoxType } from 'element-plus/es/components/message-box/src/message-box.type'

// 定义用户类型
interface UserItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
  createTime: string;
  avatar: string;
  tags?: string[] | string;
  remark?: string;
  userGroup?: string;
}

// 定义用户表单类型
interface UserFormData {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  password: string;
  confirmPassword: string;
  status: string;
  avatar: string;
  tags: string[];
  remark: string;
  userGroup: string;
  [key: string]: any; // 添加索引签名以允许动态属性访问
}

// 统计数据
const userStats = reactive({
  totalUsers: 156,
  activeUsers: 127,
  newUsersToday: 8,
  newUsersWeek: 35,
  studentCount: 98,
  teacherCount: 42,
  businessCount: 16,
  pendingCount: 12
});

// 搜索和筛选
const searchQuery = ref('');
const userStatus = ref('');
const userRole = ref('');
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
    role: 'student',
    status: 'active',
    createTime: '2023-03-15 14:30:22',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  },
  {
    id: '10002',
    name: '李四',
    email: 'lisi@example.com',
    phone: '13900139002',
    role: 'teacher',
    status: 'active',
    createTime: '2023-02-20 09:15:48',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  },
  {
    id: '10003',
    name: '王五',
    email: 'wangwu@example.com',
    phone: '13700137003',
    role: 'student',
    status: 'disabled',
    createTime: '2023-03-10 16:42:15',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  },
  {
    id: '10004',
    name: '赵企业',
    email: 'business@example.com',
    phone: '13600136004',
    role: 'business',
    status: 'active',
    createTime: '2023-01-05 10:22:36',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  },
  {
    id: '10005',
    name: '钱六',
    email: 'qianliu@example.com',
    phone: '13500135005',
    role: 'student',
    status: 'pending',
    createTime: '2023-03-18 08:11:09',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  }
]);

// 用户表单相关
const userFormVisible = ref(false);
const userFormTitle = ref('添加用户');
const isEditMode = ref(false);
const userForm = reactive<UserFormData>({
  id: '',
  name: '',
  email: '',
  phone: '',
  role: 'student',
  password: '',
  confirmPassword: '',
  status: 'active',
  avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
  tags: [],
  remark: '',
  userGroup: ''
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
  ],
  role: [
    { required: true, message: '请选择用户角色', trigger: 'change' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur', when: () => !isEditMode.value },
    { min: 6, message: '密码长度不能少于6个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { 
      required: true, 
      message: '请确认密码', 
      trigger: 'blur',
      when: () => !isEditMode.value 
    },
    { 
      validator: (rule: any, value: string, callback: any) => {
        if (value !== userForm.password) {
          callback(new Error('两次输入密码不一致'));
        } else {
          callback();
        }
      }, 
      trigger: 'blur' 
    }
  ]
};

// 用户详情对话框
const userDetailVisible = ref(false);
const currentUserDetail = ref<UserItem | null>(null);
const userActivityLoading = ref(false);
const userTagsLoading = ref(false);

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

// 发送验证邮件
const sendVerificationEmail = (email: string) => {
  ElMessageBox.confirm(`确定要向 ${email} 发送验证邮件吗？`, '发送验证邮件', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    const loadingInstance = ElLoading.service({ text: '正在发送验证邮件...' });
    
    setTimeout(() => {
      loadingInstance.close();
      ElMessage.success(`验证邮件已发送到 ${email}`);
    }, 1000);
  }).catch(() => {
    ElMessage.info('已取消发送');
  });
};

// 用户标签选项
const userTagOptions = [
  { value: 'premium', label: '高级会员' },
  { value: 'new', label: '新用户' },
  { value: 'active', label: '活跃用户' },
  { value: 'vip', label: 'VIP' },
  { value: 'potential', label: '潜在客户' }
];

// 用户组选项
const userGroupOptions = [
  { value: 'regular', label: '普通用户组' },
  { value: 'premium', label: '高级用户组' },
  { value: 'enterprise', label: '企业用户组' },
  { value: 'education', label: '教育机构用户组' }
];

// 搜索用户
const searchUsers = () => {
  ElMessage.success('正在搜索用户...');
  // 实际应用中，这里需要调用API进行搜索
};

// 重置搜索条件
const resetSearch = () => {
  searchQuery.value = '';
  userStatus.value = '';
  userRole.value = '';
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
  userForm.role = 'student';
  userForm.password = '';
  userForm.confirmPassword = '';
  userForm.status = 'active';
  userForm.avatar = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png';
  userForm.tags = [];
  userForm.remark = '';
  userForm.userGroup = '';
};

// 提交用户表单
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
            role: userForm.role,
            status: userForm.status,
            createTime: new Date().toLocaleString(),
            avatar: userForm.avatar,
            tags: userForm.tags,
            remark: userForm.remark,
            userGroup: userForm.userGroup
          };
          
          userList.push(newUser);
          ElMessage.success('添加用户成功');
        } else {
          // 编辑用户
          const index = userList.findIndex(user => user.id === userForm.id);
          if (index !== -1) {
            // 更新用户信息
            Object.keys(userForm).forEach(key => {
              if (key !== 'password' && key !== 'confirmPassword') {
                // 使用类型断言来避免索引签名问题
                (userList[index] as any)[key] = userForm[key];
              }
            });
            
            ElMessage.success('更新用户成功');
          }
        }
        
        formLoading.value = false;
        userFormVisible.value = false;
      }, 1000);
    } else {
      return false;
    }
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

// 重置密码
const resetPassword = (id: string) => {
  ElMessageBox.prompt('请输入新密码', '重置密码', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'password',
    inputValidator: (value) => {
      return value.length >= 6 || '密码长度不能少于6个字符';
    }
  }).then(({ value }) => {
    ElMessage.success(`用户 ID: ${id} 的密码已重置`);
  }).catch(() => {
    ElMessage.info('已取消重置密码');
  });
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
      const updatedUser = { ...userList[index], status: 'disabled' };
      userList[index] = updatedUser;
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
      const updatedUser = { ...userList[index], status: 'active' };
      userList[index] = updatedUser;
      ElMessage.success('用户账号已启用');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 删除用户
const deleteUser = (id: string) => {
  ElMessageBox.confirm(
    '此操作将永久删除该用户，是否继续？', 
    '警告', 
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning' as MessageBoxType
    }
  ).then(() => {
    const index = userList.findIndex(user => user.id === id);
    if (index !== -1) {
      userList.splice(index, 1);
      ElMessage.success('用户已删除');
    }
  }).catch(() => {
    ElMessage.info('已取消删除');
  });
};

// 导入用户
const importUsers = () => {
  ElMessage.info('导入用户功能尚未实现');
};

// 导出用户
const exportUsers = () => {
  ElMessage.success('正在导出用户数据，请稍候...');
  // 模拟导出延迟
  setTimeout(() => {
    ElMessage.success('用户数据导出成功');
  }, 1500);
};

// 处理页码变化
const handlePageChange = (page: number) => {
  currentPage.value = page;
  // 这里应该请求对应页码的数据
  ElMessage.info(`加载第 ${page} 页数据`);
};

// 处理每页显示数量变化
const handleSizeChange = () => {
  // 处理页面大小变化，重新加载数据
  if (searchLoading.value) return;
  searchLoading.value = true;
  
  // 模拟API请求延迟
  setTimeout(() => {
    searchLoading.value = false;
  }, 500);
};

// 批量操作方法
const handleSelectionChange = (selection: UserItem[]) => {
  multipleSelection.value = selection;
};

// 批量启用
const batchEnableUsers = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请至少选择一个用户');
    return;
  }
  
  ElMessageBox.confirm(
    `确定要启用选中的 ${multipleSelection.value.length} 个用户吗？`, 
    '提示', 
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning' as MessageBoxType
    }
  ).then(() => {
    // 模拟API调用
    setTimeout(() => {
      multipleSelection.value.forEach(user => {
        const index = userList.findIndex(u => u.id === user.id);
        if (index !== -1) {
          userList[index].status = 'active';
        }
      });
      ElMessage.success('批量启用成功');
      multipleSelection.value = [];
      if (userTableRef.value) {
        userTableRef.value.clearSelection();
      }
    }, 500);
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 批量禁用
const batchDisableUsers = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要禁用的用户');
    return;
  }
  
  ElMessageBox.confirm(`确定要禁用 ${multipleSelection.value.length} 个用户账号吗？`, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    // 模拟操作
    const loadingInstance = ElLoading.service({ target: '.table-card', text: '正在禁用用户...' });
    
    setTimeout(() => {
      multipleSelection.value.forEach(user => {
        const index = userList.findIndex(u => u.id === user.id);
        if (index !== -1 && userList[index].status !== 'disabled') {
          userList[index] = { ...userList[index], status: 'disabled' };
        }
      });
      
      loadingInstance.close();
      ElMessage.success(`成功禁用 ${multipleSelection.value.length} 个用户`);
      userTableRef.value?.clearSelection();
    }, 800);
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 批量删除
const batchDeleteUsers = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要删除的用户');
    return;
  }
  
  ElMessageBox.confirm(`此操作将永久删除 ${multipleSelection.value.length} 个用户，是否继续？`, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'danger'
  }).then(() => {
    // 模拟操作
    const loadingInstance = ElLoading.service({ target: '.table-card', text: '正在删除用户...' });
    
    setTimeout(() => {
      const ids = multipleSelection.value.map(user => user.id);
      
      // 从列表中移除选中的用户
      ids.forEach(id => {
        const index = userList.findIndex(user => user.id === id);
        if (index !== -1) {
          userList.splice(index, 1);
        }
      });
      
      loadingInstance.close();
      ElMessage.success(`成功删除 ${multipleSelection.value.length} 个用户`);
      userTableRef.value?.clearSelection();
      multipleSelection.value = [];
    }, 800);
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 批量设置用户标签
const batchAddTags = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要操作的用户');
    return;
  }
  
  ElMessageBox.prompt('请输入要添加的标签名称', '添加标签', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPlaceholder: '标签名称，多个标签用逗号分隔'
  }).then(({ value }) => {
    if (!value.trim()) {
      ElMessage.warning('标签名称不能为空');
      return;
    }
    
    const tags = value.split(',').map(tag => tag.trim()).filter(tag => tag);
    
    if (tags.length > 0) {
      ElMessage.success(`已添加标签 "${tags.join(', ')}" 到 ${multipleSelection.value.length} 个用户`);
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 发送站内信
const sendMessage = (id: string) => {
  ElMessageBox.prompt('请输入要发送的消息内容', '发送站内信', {
    confirmButtonText: '发送',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '输入消息内容...'
  }).then(({ value }) => {
    if (!value.trim()) {
      ElMessage.warning('消息内容不能为空');
      return;
    }
    
    ElMessage.success('站内信发送成功');
  }).catch(() => {
    ElMessage.info('已取消发送');
  });
};

// 批量发送站内信
const batchSendMessage = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要发送消息的用户');
    return;
  }
  
  ElMessageBox.prompt(`请输入要向 ${multipleSelection.value.length} 个用户发送的消息内容`, '批量发送站内信', {
    confirmButtonText: '发送',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '输入消息内容...'
  }).then(({ value }) => {
    if (!value.trim()) {
      ElMessage.warning('消息内容不能为空');
      return;
    }
    
    // 模拟发送中
    const loadingInstance = ElLoading.service({ text: '正在发送...' });
    
    setTimeout(() => {
      loadingInstance.close();
      ElMessage.success(`消息已成功发送给 ${multipleSelection.value.length} 个用户`);
    }, 1000);
  }).catch(() => {
    ElMessage.info('已取消发送');
  });
};

// 批量发送验证邮件
const batchSendVerificationEmails = () => {
  ElMessageBox.confirm('确定要向所有待验证用户发送验证邮件吗？', '批量发送验证邮件', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    const loadingInstance = ElLoading.service({ text: '正在发送验证邮件...' });
    
    setTimeout(() => {
      loadingInstance.close();
      ElMessage.success(`验证邮件已发送到 ${userStats.pendingCount} 个待验证用户`);
    }, 1000);
  }).catch(() => {
    ElMessage.info('已取消发送');
  });
};

// 高级搜索
const performAdvancedSearch = () => {
  searchLoading.value = true;
  ElMessage.success('正在执行高级搜索...');
  
  // 模拟搜索延迟
  setTimeout(() => {
    searchLoading.value = false;
    ElMessage.success('搜索完成');
  }, 800);
};

// 获取用户活跃度数据
const getUserActivity = (userId: string) => {
  userActivityLoading.value = true;
  
  // 模拟请求延迟
  setTimeout(() => {
    userActivityLoading.value = false;
  }, 1000);
};

// 获取用户标签
const getUserTags = (userId: string) => {
  userTagsLoading.value = true;
  
  // 模拟请求延迟
  setTimeout(() => {
    userTagsLoading.value = false;
  }, 800);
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
        <el-button :icon="Upload" @click="importUsers">导入</el-button>
        <el-button :icon="Download" @click="exportUsers">导出</el-button>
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
          <span class="stat-highlight">活跃: {{ userStats.activeUsers }}</span>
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
          <span class="stat-highlight">本周: {{ userStats.newUsersWeek }}</span>
        </div>
      </el-card>
      
      <el-card shadow="hover" class="stat-card">
        <template #header>
          <div class="stat-card-header">
            <span>用户类型</span>
          </div>
        </template>
        <div class="stat-chart">
          <div class="stat-item">
            <div class="stat-label">学生</div>
            <div class="stat-bar">
              <div class="stat-bar-inner student" :style="{ width: `${(userStats.studentCount / userStats.totalUsers * 100)}%` }"></div>
            </div>
            <div class="stat-count">{{ userStats.studentCount }}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">教师</div>
            <div class="stat-bar">
              <div class="stat-bar-inner teacher" :style="{ width: `${(userStats.teacherCount / userStats.totalUsers * 100)}%` }"></div>
            </div>
            <div class="stat-count">{{ userStats.teacherCount }}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">企业</div>
            <div class="stat-bar">
              <div class="stat-bar-inner business" :style="{ width: `${(userStats.businessCount / userStats.totalUsers * 100)}%` }"></div>
            </div>
            <div class="stat-count">{{ userStats.businessCount }}</div>
          </div>
        </div>
      </el-card>
      
      <el-card shadow="hover" class="stat-card">
        <template #header>
          <div class="stat-card-header">
            <span>待验证用户</span>
          </div>
        </template>
        <div class="stat-value">{{ userStats.pendingCount }}</div>
        <div class="stat-detail">
          <el-button size="small" type="primary" @click="batchSendVerificationEmails">发送验证邮件</el-button>
        </div>
      </el-card>
    </div>
    
    <!-- 筛选栏 -->
    <el-card class="filter-card">
      <div class="filter-container">
        <div class="filter-item search-item">
          <el-input 
            placeholder="搜索用户名/邮箱/手机号" 
            v-model="searchQuery" 
            :prefix-icon="Search"
            clearable
            @keyup.enter="searchUsers"
          >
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
            <el-option label="待验证" value="pending"></el-option>
          </el-select>
        </div>
        
        <div class="filter-item">
          <el-select v-model="userRole" placeholder="用户角色" clearable>
            <el-option label="全部" value=""></el-option>
            <el-option label="学生" value="student"></el-option>
            <el-option label="教师" value="teacher"></el-option>
            <el-option label="企业" value="business"></el-option>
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
          <div class="filter-section">
            <el-button @click="advancedFilters = !advancedFilters">
              高级筛选
              <el-icon><ArrowDown /></el-icon>
            </el-button>
          </div>
        </div>
      </div>
      
      <!-- 高级筛选区域 -->
      <div v-if="advancedFilters" class="advanced-filters">
        <el-divider>高级筛选</el-divider>
        <div class="advanced-filter-row">
          <div class="filter-item">
            <el-select
              v-model="userForm.tags"
              multiple
              collapse-tags
              placeholder="用户标签"
              style="width: 220px"
            >
              <el-option
                v-for="item in userTagOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
          
          <div class="filter-item">
            <el-select
              v-model="userForm.userGroup"
              placeholder="用户组"
              clearable
              style="width: 220px"
            >
              <el-option
                v-for="item in userGroupOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
          
          <div class="filter-item">
            <el-select 
              placeholder="最近登录" 
              clearable
              style="width: 220px"
            >
              <el-option label="今天" value="today"></el-option>
              <el-option label="本周" value="week"></el-option>
              <el-option label="本月" value="month"></el-option>
              <el-option label="从未登录" value="never"></el-option>
            </el-select>
          </div>
          
          <div class="filter-actions">
            <el-button type="primary" @click="performAdvancedSearch">应用筛选</el-button>
          </div>
        </div>
      </div>
    </el-card>
    
    <!-- 批量操作栏 -->
    <div class="batch-actions" v-if="hasSelected">
      <span class="selected-count">已选择 {{ multipleSelection.length }} 项</span>
      <div class="action-buttons">
        <el-button size="small" type="info" @click="batchAddTags">
          <el-icon><Setting /></el-icon>添加标签
        </el-button>
        <el-button size="small" type="success" @click="batchEnableUsers">
          <el-icon><CircleCheck /></el-icon>批量启用
        </el-button>
        <el-button size="small" type="warning" @click="batchDisableUsers">
          <el-icon><CircleClose /></el-icon>批量禁用
        </el-button>
        <el-button size="small" type="primary" @click="batchSendMessage">
          <el-icon><Message /></el-icon>发送消息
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
        
        <el-table-column label="用户" min-width="220">
          <template #default="scope">
            <div class="user-info-cell">
              <el-avatar :size="40" :src="scope.row.avatar"></el-avatar>
              <div class="user-info-details">
                <div class="user-name">{{ scope.row.name }}</div>
                <div class="user-email">{{ scope.row.email }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="phone" label="手机号" width="120"></el-table-column>
        
        <el-table-column label="角色" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.role === 'student'" type="success">学生</el-tag>
            <el-tag v-else-if="scope.row.role === 'teacher'" type="primary">教师</el-tag>
            <el-tag v-else-if="scope.row.role === 'business'" type="warning">企业</el-tag>
          </template>
        </el-table-column>
        
        <el-table-column label="状态" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.status === 'active'" type="success">活跃</el-tag>
            <el-tag v-else-if="scope.row.status === 'disabled'" type="danger">禁用</el-tag>
            <el-tag v-else-if="scope.row.status === 'pending'" type="info">待验证</el-tag>
          </template>
        </el-table-column>
        
        <el-table-column prop="createTime" label="注册时间" width="180" sortable></el-table-column>
        
        <el-table-column label="标签" width="200">
          <template #default="scope">
            <div class="user-tags">
              <el-tag size="small" type="info" v-if="scope.row.tags">
                {{ scope.row.tags }}
              </el-tag>
              <el-button link size="small" type="primary" @click="batchAddTags([scope.row])">
                添加标签
              </el-button>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <div class="table-actions">
              <el-button type="primary" text size="small" @click="viewUser(scope.row.id)">
                <el-icon><View /></el-icon>
              </el-button>
              <el-button type="primary" text size="small" @click="editUser(scope.row.id)">
                <el-icon><Edit /></el-icon>
              </el-button>
              <el-button type="primary" text size="small" @click="sendMessage(scope.row.id)">
                <el-icon><Message /></el-icon>
              </el-button>
              <el-dropdown trigger="click">
                <el-button type="primary" text size="small">
                  <el-icon><ArrowDown /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="resetPassword(scope.row.id)">
                      <el-icon><Key /></el-icon> 重置密码
                    </el-dropdown-item>
                    <el-dropdown-item 
                      v-if="scope.row.status === 'active'" 
                      @click="disableUser(scope.row.id)"
                    >
                      <el-icon><CircleClose /></el-icon> 禁用账号
                    </el-dropdown-item>
                    <el-dropdown-item 
                      v-if="scope.row.status === 'disabled'" 
                      @click="enableUser(scope.row.id)"
                    >
                      <el-icon><CircleCheck /></el-icon> 启用账号
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="scope.row.status === 'pending'"
                      @click="sendVerificationEmail(scope.row.email)"
                    >
                      <el-icon><Message /></el-icon> 发送验证邮件
                    </el-dropdown-item>
                    <el-dropdown-item 
                      divided 
                      class="danger-item" 
                      @click="deleteUser(scope.row.id)"
                    >
                      <el-icon><Delete /></el-icon> 删除账号
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          @current-change="handlePageChange"
          @size-change="handleSizeChange"
        ></el-pagination>
      </div>
    </el-card>
    
    <!-- 添加/编辑用户对话框 -->
    <el-dialog
      v-model="userFormVisible"
      :title="userFormTitle"
      width="550px"
      destroy-on-close
    >
      <el-form
        ref="userFormRef"
        :model="userForm"
        :rules="userFormRules"
        label-width="120px"
        label-position="right"
      >
        <el-form-item label="头像">
          <div class="avatar-upload">
            <el-avatar :size="80" :src="userForm.avatar"></el-avatar>
            <div class="avatar-actions">
              <el-upload
                class="avatar-uploader"
                action="#"
                :show-file-list="false"
                :before-upload="simulateAvatarUpload"
              >
                <el-button :loading="avatarLoading" size="small" type="primary">上传头像</el-button>
              </el-upload>
            </div>
          </div>
        </el-form-item>
        
        <el-form-item label="用户名" prop="name">
          <el-input v-model="userForm.name" placeholder="请输入用户名" />
        </el-form-item>
        
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="userForm.email" placeholder="请输入邮箱地址" />
        </el-form-item>
        
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="userForm.phone" placeholder="请输入手机号" />
        </el-form-item>
        
        <el-form-item label="用户角色" prop="role">
          <el-select v-model="userForm.role" placeholder="请选择用户角色" style="width: 100%">
            <el-option label="学生" value="student"></el-option>
            <el-option label="教师" value="teacher"></el-option>
            <el-option label="企业" value="business"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="状态" prop="status">
          <el-select v-model="userForm.status" placeholder="请选择用户状态" style="width: 100%">
            <el-option label="活跃" value="active"></el-option>
            <el-option label="禁用" value="disabled"></el-option>
            <el-option label="待验证" value="pending"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="用户组">
          <el-select v-model="userForm.userGroup" placeholder="请选择用户组" style="width: 100%">
            <el-option
              v-for="item in userGroupOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="用户标签">
          <el-select
            v-model="userForm.tags"
            multiple
            collapse-tags
            placeholder="请选择用户标签"
            style="width: 100%"
          >
            <el-option
              v-for="item in userTagOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item v-if="!isEditMode" label="密码" prop="password">
          <el-input
            v-model="userForm.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>
        
        <el-form-item v-if="!isEditMode" label="确认密码" prop="confirmPassword">
          <el-input
            v-model="userForm.confirmPassword"
            type="password"
            placeholder="请再次输入密码"
            show-password
          />
        </el-form-item>
        
        <el-form-item v-if="isEditMode" label="重置密码">
          <div class="reset-password-tip">如需重置密码，请使用用户列表中的"重置密码"功能</div>
        </el-form-item>
        
        <el-form-item label="备注">
          <el-input
            v-model="userForm.remark"
            type="textarea"
            placeholder="添加用户备注信息"
            :rows="3"
          />
        </el-form-item>
      </el-form>
      
      <template #footer>
        <span>
          <el-button @click="userFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitUserForm(userFormRef)">确定</el-button>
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
                <el-tag v-if="currentUserDetail.role === 'student'" type="success">学生</el-tag>
                <el-tag v-else-if="currentUserDetail.role === 'teacher'" type="primary">教师</el-tag>
                <el-tag v-else-if="currentUserDetail.role === 'business'" type="warning">企业</el-tag>
                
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
                <el-tag 
                  v-else-if="currentUserDetail.status === 'pending'" 
                  effect="plain" 
                  type="info"
                >待验证</el-tag>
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
            <el-button @click="sendMessage(currentUserDetail.id)">发送消息</el-button>
          </div>
        </div>
        
        <el-divider />
        
        <!-- 用户详情选项卡 -->
        <el-tabs>
          <el-tab-pane label="基本信息">
            <el-descriptions :column="2" border>
              <el-descriptions-item label="用户ID">{{ currentUserDetail.id }}</el-descriptions-item>
              <el-descriptions-item label="注册时间">{{ currentUserDetail.createTime }}</el-descriptions-item>
              <el-descriptions-item label="用户角色">
                <span v-if="currentUserDetail.role === 'student'">学生</span>
                <span v-else-if="currentUserDetail.role === 'teacher'">教师</span>
                <span v-else-if="currentUserDetail.role === 'business'">企业</span>
              </el-descriptions-item>
              <el-descriptions-item label="账号状态">
                <el-tag v-if="currentUserDetail.status === 'active'" type="success">活跃</el-tag>
                <el-tag v-else-if="currentUserDetail.status === 'disabled'" type="danger">禁用</el-tag>
                <el-tag v-else-if="currentUserDetail.status === 'pending'" type="info">待验证</el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="邮箱">{{ currentUserDetail.email }}</el-descriptions-item>
              <el-descriptions-item label="手机号">{{ currentUserDetail.phone }}</el-descriptions-item>
              <el-descriptions-item label="用户标签" :span="2">
                <div class="tag-list">
                  <el-tag v-if="currentUserDetail.tags" size="small" style="margin-right: 5px">
                    {{ currentUserDetail.tags }}
                  </el-tag>
                  <el-button link type="primary" size="small" @click="batchAddTags([currentUserDetail])">
                    添加标签
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item label="备注" :span="2">
                {{ currentUserDetail.remark || '暂无备注' }}
              </el-descriptions-item>
            </el-descriptions>
          </el-tab-pane>
          
          <el-tab-pane label="活跃度统计">
            <div v-loading="userActivityLoading" class="user-activity">
              <div class="activity-header">
                <h4>活跃度统计</h4>
                <el-button size="small" @click="getUserActivity(currentUserDetail.id)">刷新数据</el-button>
              </div>
              
              <div class="activity-stats">
                <div class="activity-stat-item">
                  <div class="activity-stat-value">32</div>
                  <div class="activity-stat-label">访问次数</div>
                </div>
                <div class="activity-stat-item">
                  <div class="activity-stat-value">12</div>
                  <div class="activity-stat-label">课程数量</div>
                </div>
                <div class="activity-stat-item">
                  <div class="activity-stat-value">8</div>
                  <div class="activity-stat-label">最近登录天数</div>
                </div>
                <div class="activity-stat-item">
                  <div class="activity-stat-value">85%</div>
                  <div class="activity-stat-label">资料完善度</div>
                </div>
              </div>
              
              <div class="activity-chart">
                <h5>近30天登录情况</h5>
                <div class="login-chart">
                  <div class="chart-placeholder">
                    [此处显示登录图表]
                  </div>
                </div>
              </div>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="订单记录">
            <div class="empty-data">
              <el-empty description="暂无订单记录"></el-empty>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="沟通记录">
            <div class="empty-data">
              <el-empty description="暂无沟通记录"></el-empty>
            </div>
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
            <el-button 
              v-if="currentUserDetail.status === 'pending'" 
              type="primary" 
              @click="sendVerificationEmail(currentUserDetail.email)"
            >发送验证邮件</el-button>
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
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

@media (max-width: 1200px) {
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }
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

.stat-chart {
  padding-top: 10px;
}

.stat-item {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.stat-label {
  width: 40px;
  font-size: 12px;
}

.stat-bar {
  flex: 1;
  height: 6px;
  background-color: #f0f2f5;
  border-radius: 3px;
  margin: 0 10px;
  overflow: hidden;
}

.stat-bar-inner {
  height: 100%;
  border-radius: 3px;
}

.stat-bar-inner.student {
  background-color: #67C23A;
}

.stat-bar-inner.teacher {
  background-color: #409EFF;
}

.stat-bar-inner.business {
  background-color: #E6A23C;
}

.stat-count {
  font-size: 12px;
  min-width: 30px;
  text-align: right;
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
  min-width: 300px;
  flex-grow: 1;
}

.date-range-item {
  min-width: 320px;
}

.filter-actions {
  display: flex;
  gap: 10px;
}

.advanced-filters {
  margin-top: 15px;
}

.advanced-filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 10px;
  align-items: center;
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

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.activity-header h4 {
  margin: 0;
  font-size: 16px;
}

.activity-stats {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
}

.activity-stat-item {
  flex: 1;
  text-align: center;
  padding: 15px;
  background-color: #f5f7fa;
  border-radius: 4px;
  margin: 0 5px;
}

.activity-stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #409EFF;
  margin-bottom: 5px;
}

.activity-stat-label {
  font-size: 12px;
  color: #606266;
}

.activity-chart {
  margin-top: 20px;
}

.activity-chart h5 {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 15px;
}

.login-chart {
  height: 200px;
  background-color: #f5f7fa;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-placeholder {
  color: #909399;
  font-style: italic;
}

.empty-data {
  padding: 30px 0;
}
</style> 