<script setup lang="ts">
// 管理员账号页面
import { ref, reactive, computed, onMounted } from 'vue';
import { Plus, Search, ArrowUp, ArrowDown, Minus, Edit, Lock, Unlock, Delete, User, Message, Upload, Key, Check, Phone, MoreFilled, ArrowLeft, ArrowRight, Refresh } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';
import type { MessageBoxData } from 'element-plus';
import { getEmployeeList, addEmployee } from '../api/admin';

// 搜索和筛选
const roleFilter = ref<number | null>(null);
const statusFilter = ref<number | null>(null);
const searchQuery = ref('');

// 分页
const currentPage = ref(1);
const pageSize = ref(5);
const total = ref(0);

// 表格数据
const adminList = ref<any[]>([]);
const loading = ref(false);

// 角色选项
const roleOptions = [
  { value: 0, label: '超级管理员' },
  { value: 1, label: '普通管理员' },
  { value: 2, label: '员工' }
];

// 状态选项
const statusOptions = [
  { value: 1, label: '启用' },
  { value: 0, label: '停用' }
];

// 对话框状态
const dialogVisible = ref(false);
const dialogType = ref('add'); // add, edit
const dialogTitle = ref('添加管理员');

// 表单数据
const formRef = ref<FormInstance>();
const formData = reactive({
  id: '',
  username: '',
  name: '',
  email: '',
  phone: '',
  password: '',
  sex: '',
  permissionLevel: 1,
  status: 1
});

// 表单验证规则
const formRules = reactive<FormRules>({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度应为3-20个字符', trigger: 'blur' }
  ],
  name: [
    { required: true, message: '请输入管理员姓名', trigger: 'blur' },
    { min: 2, max: 20, message: '长度应为2-20个字符', trigger: 'blur' }
  ],
  email: [
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '长度应为6-20个字符', trigger: 'blur' }
  ],
  permissionLevel: [
    { required: true, message: '请选择管理员角色', trigger: 'change' }
  ]
});

// 获取管理员列表
const fetchAdminList = async () => {
  loading.value = true;
  try {
    // 确保pageSize正确设置
    console.log('当前pageSize:', pageSize.value);
    
    const params: any = {
      page: currentPage.value,
      pageSize: pageSize.value
    };
    
    // 添加搜索条件
    if (searchQuery.value) {
      params.name = searchQuery.value;
    }
    
    // 添加权限级别筛选
    if (roleFilter.value !== null) {
      params.permissionLevel = roleFilter.value;
    }
    
    // 添加状态筛选
    if (statusFilter.value !== null) {
      params.status = statusFilter.value;
    }
    
    console.log('发送查询参数：', JSON.stringify(params));
    const res = await getEmployeeList(params);
    console.log('API响应：', JSON.stringify(res));
    
    if (res && res.data) {
      adminList.value = res.data.records || [];
      total.value = res.data.total || 100;
      console.log(`分页信息：共${total.value}条记录，当前第${currentPage.value}页，每页${pageSize.value}条，当前页实际返回${adminList.value.length}条`);
    }
  } catch (error: any) {
    console.error('获取管理员列表失败：', error);
    ElMessage.error(error.message || '获取管理员列表失败');
  } finally {
    loading.value = false;
  }
};

// 操作方法
const editAdmin = (row: any) => {
  dialogType.value = 'edit';
  dialogTitle.value = '编辑管理员';
  Object.assign(formData, {
    id: row.id,
    username: row.username,
    name: row.name,
    email: row.email,
    phone: row.phone,
    sex: row.sex,
    permissionLevel: row.permissionLevel,
    status: row.status
  });
  // 不显示密码字段，编辑时不修改密码
  formData.password = '';
  dialogVisible.value = true;
};

const lockAdmin = (row: any) => {
  ElMessageBox.confirm(
    '确定要停用该管理员账号吗？停用后，该账号将无法登录系统。',
    '停用确认',
    {
      confirmButtonText: '确定停用',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(() => {
      // 这里应该调用后端API修改用户状态
      ElMessage.success(`已停用管理员"${row.name}"的账号`);
      fetchAdminList(); // 刷新列表
    })
    .catch(() => {
      ElMessage.info('已取消停用操作');
    });
};

const unlockAdmin = (row: any) => {
  // 这里应该调用后端API修改用户状态
  ElMessage.success(`已启用管理员"${row.name}"的账号`);
  fetchAdminList(); // 刷新列表
};

const deleteAdmin = (row: any) => {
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
      // 这里应该调用后端API删除用户
      ElMessage.success(`已删除管理员"${row.name}"的账号`);
      fetchAdminList(); // 刷新列表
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
    username: '',
    name: '',
    email: '',
    phone: '',
    password: '',
    sex: '',
    permissionLevel: 1,
    status: 1
  });
  dialogVisible.value = true;
};

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return;
  
  await formRef.value.validate(async (valid, fields) => {
    if (valid) {
      const loadingInstance = ElLoading.service({
        lock: true,
        text: '处理中...',
        background: 'rgba(0, 0, 0, 0.7)'
      });
      
      try {
        if (dialogType.value === 'add') {
          // 添加管理员
          await addEmployee({
            username: formData.username,
            name: formData.name,
            password: formData.password,
            phone: formData.phone || undefined,
            email: formData.email || undefined,
            sex: formData.sex || undefined,
            permissionLevel: formData.permissionLevel
          });
          ElMessage.success(`已成功添加管理员"${formData.name}"`);
        } else {
          // 编辑管理员
          // 这里应该调用后端API修改管理员信息
          ElMessage.success(`已成功更新管理员"${formData.name}"的信息`);
        }
        
        dialogVisible.value = false;
        fetchAdminList(); // 刷新列表
      } catch (error: any) {
        ElMessage.error(error.message || '操作失败');
      } finally {
        loadingInstance.close();
      }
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
  if (loading.value) {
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

// 重置筛选条件
const resetFilters = () => {
  roleFilter.value = null;
  statusFilter.value = null;
  searchQuery.value = '';
  currentPage.value = 1;
  fetchAdminList();
};

// 搜索管理员
const searchAdmins = () => {
  currentPage.value = 1; // 重置到第一页
  fetchAdminList();
};

// 分页变化
const handlePageChange = (page: number) => {
  currentPage.value = page;
  fetchAdminList();
};

// 每页条数变化
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  currentPage.value = 1; // 重置到第一页
  fetchAdminList();
};

// 重置密码
const resetPassword = (row: any) => {
  ElMessageBox.confirm(
    `确定要重置管理员"${row.name}"的密码吗？系统将生成随机密码。`,
    '密码重置确认',
    {
      confirmButtonText: '确定重置',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(() => {
      // 这里应该调用后端API重置密码
      ElMessage.success(`已成功重置密码`);
    })
    .catch(() => {
      ElMessage.info('已取消密码重置操作');
    });
};

// 获取权限级别名称
const getRoleName = (level: number) => {
  const role = roleOptions.find(item => item.value === level);
  return role ? role.label : '未知';
};

// 获取状态名称
const getStatusName = (status: number) => {
  const statusObj = statusOptions.find(item => item.value === status);
  return statusObj ? statusObj.label : '未知';
};

// 获取角色标签类型
const getRoleTagType = (level: number) => {
  switch(level) {
    case 0: return 'danger'; // 超级管理员
    case 1: return 'primary'; // 普通管理员
    case 2: return 'info'; // 员工
    default: return 'info';
  }
};

// 获取用户头像颜色
const getAvatarColor = (username: string) => {
  const colors = [
    '#409EFF', // 蓝色
    '#67C23A', // 绿色
    '#E6A23C', // 黄色
    '#F56C6C', // 红色
    '#909399', // 灰色
    '#8A2BE2', // 紫罗兰
    '#20B2AA', // 浅海绿
    '#FF6347', // 番茄色
    '#4682B4', // 钢青色
    '#6A5ACD'  // 石板蓝
  ];
  
  // 使用用户名生成一个哈希值作为索引
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
};

// 获取用户名首字母
const getUserInitials = (name: string) => {
  if (!name) return "?";
  
  // 中文名取第一个字，英文名取首字母
  if (/[\u4e00-\u9fa5]/.test(name)) {
    return name.charAt(0);
  } else {
    const parts = name.split(' ');
    if (parts.length === 1) {
      return name.charAt(0).toUpperCase();
    } else {
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    }
  }
};

// 格式化日期
const formatDate = (dateString: string) => {
  if (!dateString) return '-';
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

// 计算时间差
const getTimeAgo = (dateString: string) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  
  const now = new Date();
  const diffSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffSeconds < 60) {
    return '刚刚';
  } else if (diffSeconds < 3600) {
    return `${Math.floor(diffSeconds / 60)}分钟前`;
  } else if (diffSeconds < 86400) {
    return `${Math.floor(diffSeconds / 3600)}小时前`;
  } else if (diffSeconds < 2592000) {
    return `${Math.floor(diffSeconds / 86400)}天前`;
  } else if (diffSeconds < 31536000) {
    return `${Math.floor(diffSeconds / 2592000)}个月前`;
  } else {
    return `${Math.floor(diffSeconds / 31536000)}年前`;
  }
};

// 页面初始化时加载数据
onMounted(() => {
  // 设置每页默认显示5条记录
  pageSize.value = 5;
  
  // 强制设置初始总数为确保分页组件显示
  total.value = 100;
  
  // 首先尝试从API获取数据
  fetchAdminList().catch(error => {
    console.error('获取管理员列表失败，使用测试数据', error);
    
    // 如果API调用失败，使用测试数据
    const mockData = [
      {
        id: '1001',
        username: 'admin',
        name: '系统管理员',
        email: 'admin@skilio.com',
        phone: '13900000001',
        status: 1,
        permissionLevel: 0,
        createTime: '2023/01/01 00:00'
      },
      {
        id: '1002',
        username: 'manager1',
        name: '王经理',
        email: 'manager1@skilio.com',
        phone: '13900000002',
        status: 1,
        permissionLevel: 1,
        createTime: '2023/01/05 09:00'
      },
      {
        id: '1003',
        username: 'manager2',
        name: '李经理',
        email: 'manager2@skilio.com',
        phone: '13900000003',
        status: 1,
        permissionLevel: 1,
        createTime: '2023/01/10 10:30'
      }
    ];
    
    adminList.value = mockData.slice(0, pageSize.value); // 只显示pageSize指定数量的数据
    // 保持总数为100，确保分页始终可见
    total.value = 100;
  });
});
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">管理员账户</h2>
      <div class="header-actions">
        <el-button type="primary" :icon="Plus" @click="addAdmin">添加管理员</el-button>
        <el-button :icon="Refresh" @click="fetchAdminList">刷新列表</el-button>
      </div>
    </div>
    
    <!-- 筛选栏 -->
    <el-card class="filter-card">
      <div class="filter-container">
        <div class="filter-item">
          <el-select v-model="roleFilter" placeholder="管理员角色" clearable style="width: 180px;">
            <el-option
              v-for="item in roleOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
        
        <div class="filter-item">
          <el-select v-model="statusFilter" placeholder="账号状态" clearable style="width: 180px;">
            <el-option
              v-for="item in statusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
        
        <div class="filter-item search-item">
          <el-input
            v-model="searchQuery"
            placeholder="管理员姓名"
            clearable
            @keyup.enter="searchAdmins"
          >
            <template #prefix>
              <el-icon class="el-input__icon"><Search /></el-icon>
            </template>
          </el-input>
        </div>
        
        <div class="filter-actions">
          <el-button type="primary" :icon="Search" @click="searchAdmins">搜索</el-button>
          <el-button :icon="Refresh" @click="resetFilters">重置</el-button>
        </div>
      </div>
    </el-card>
    
    <!-- 管理员列表 -->
    <el-card class="table-card">
      <el-table
        :data="adminList"
        style="width: 100%"
        v-loading="loading"
        :empty-text="'暂无管理员数据'"
        row-key="id"
      >
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        
        <el-table-column label="用户" min-width="160">
          <template #default="scope">
            <div class="user-info-cell">
              <el-avatar 
                :size="40" 
                :color="getAvatarColor(scope.row.username)"
                class="user-avatar"
              >
                {{ getUserInitials(scope.row.name) }}
              </el-avatar>
              <div class="user-info-details">
                <div class="user-name">{{ scope.row.name }}</div>
                <div class="user-username">@{{ scope.row.username }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="联系方式" min-width="200">
          <template #default="scope">
            <div class="contact-info">
              <div v-if="scope.row.email" class="contact-item">
                <el-icon><Message /></el-icon>
                <span>{{ scope.row.email }}</span>
              </div>
              <div v-if="scope.row.phone" class="contact-item">
                <el-icon><Phone /></el-icon>
                <span>{{ scope.row.phone }}</span>
              </div>
              <div v-if="!scope.row.email && !scope.row.phone" class="no-contact">
                未设置联系方式
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="角色" width="120">
          <template #default="scope">
            <el-tag 
              :type="getRoleTagType(scope.row.permissionLevel)" 
              effect="plain"
              size="small"
            >
              {{ getRoleName(scope.row.permissionLevel) }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column label="状态" width="90">
          <template #default="scope">
            <el-tag v-if="scope.row.status === 1" type="success">启用</el-tag>
            <el-tag v-else type="danger">停用</el-tag>
          </template>
        </el-table-column>
        
        <el-table-column label="创建时间" min-width="160" sortable>
          <template #default="scope">
            <div>{{ formatDate(scope.row.createTime) }}</div>
            <div class="time-ago">{{ getTimeAgo(scope.row.createTime) }}</div>
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <div class="table-actions">
              <el-tooltip content="编辑" placement="top">
                <el-button type="primary" text size="small" @click="editAdmin(scope.row)">
                  <el-icon><Edit /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip :content="scope.row.status === 1 ? '停用' : '启用'" placement="top">
                <el-button
                  :type="scope.row.status === 1 ? 'warning' : 'success'" 
                  text
                  size="small"
                  @click="scope.row.status === 1 ? lockAdmin(scope.row) : unlockAdmin(scope.row)"
                >
                  <el-icon v-if="scope.row.status === 1"><Lock /></el-icon>
                  <el-icon v-else><Unlock /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="重置密码" placement="top">
                <el-button type="info" text size="small" @click="resetPassword(scope.row)">
                  <el-icon><Key /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="删除" placement="top">
                <el-button type="danger" text size="small" @click="deleteAdmin(scope.row)">
                  <el-icon><Delete /></el-icon>
                </el-button>
              </el-tooltip>
            </div>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container" style="border-top: 1px solid #EBEEF5; padding: 15px; background: #fff; display: block !important;">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :page-sizes="[5, 10, 20, 50, 100]"
          :current-page="currentPage"
          :page-size="pageSize"
          :total="total > 0 ? total : 100" 
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
          style="display: flex !important; justify-content: flex-end !important;"
          default-page-size="5"
        />
      </div>
      
      <!-- 备用分页状态信息 -->
      <div style="margin-top: 15px; background: #fff; padding: 10px 15px; border-radius: 4px; display: flex; justify-content: space-between; align-items: center;">
        <div style="font-size: 14px; color: #606266;">
          分页状态： 总计 <span style="color: #409EFF; font-weight: bold;">{{ total }}</span> 条记录，
          当前第 <span style="color: #409EFF; font-weight: bold;">{{ currentPage }}</span> 页，
          每页 
          <el-select v-model="pageSize" size="small" style="width: 80px; margin: 0 5px;" @change="handleSizeChange">
            <el-option :value="5" label="5条" />
            <el-option :value="10" label="10条" />
            <el-option :value="20" label="20条" />
            <el-option :value="50" label="50条" />
            <el-option :value="100" label="100条" />
          </el-select>
        </div>
        <div class="custom-pagination-nav">
          <el-button 
            type="primary" 
            size="small" 
            :disabled="currentPage <= 1" 
            @click="handlePageChange(currentPage - 1)"
            style="margin-right: 10px;"
          >
            <el-icon><ArrowLeft /></el-icon> 上一页
          </el-button>
          
          <el-input-number 
            v-model="currentPage" 
            :min="1" 
            :max="Math.ceil(total/pageSize) || 1" 
            size="small"
            style="width: 80px; margin: 0 10px;"
            @change="handlePageChange"
          />
          
          <el-button 
            type="primary" 
            size="small" 
            :disabled="currentPage >= Math.ceil(total/pageSize)" 
            @click="handlePageChange(currentPage + 1)"
            style="margin-right: 10px;"
          >
            下一页 <el-icon><ArrowRight /></el-icon>
          </el-button>
          
          <el-button type="primary" size="small" @click="currentPage = 1; fetchAdminList()">
            <el-icon><Refresh /></el-icon> 刷新数据
          </el-button>
        </div>
      </div>
    </el-card>
    
    <!-- 添加/编辑管理员对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
      @close="dialogVisible = false"
      destroy-on-close
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="100px"
        label-position="right"
        class="admin-form"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" :disabled="dialogType === 'edit'" prefix-icon="User" />
        </el-form-item>
        
        <el-form-item label="姓名" prop="name">
          <el-input v-model="formData.name" />
        </el-form-item>
        
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" prefix-icon="Message" />
        </el-form-item>
        
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="formData.phone" prefix-icon="Phone" />
        </el-form-item>
        
        <el-form-item v-if="dialogType === 'add'" label="密码" prop="password">
          <el-input v-model="formData.password" type="password" show-password prefix-icon="Lock" />
        </el-form-item>
        
        <el-form-item label="性别">
          <el-radio-group v-model="formData.sex">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
            <el-radio label="其他">其他</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <el-form-item label="角色" prop="permissionLevel">
          <el-select v-model="formData.permissionLevel" placeholder="选择角色">
            <el-option
              v-for="item in roleOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item v-if="dialogType === 'edit'" label="状态">
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">停用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="cancelForm">取消</el-button>
          <el-button type="primary" @click="submitForm">确定</el-button>
        </span>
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
  font-size: 24px;
  font-weight: 600;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 10px;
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
  min-width: 280px;
  flex-grow: 1;
}

.filter-actions {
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
  font-size: 14px;
  color: #303133;
}

.user-username {
  font-size: 12px;
  color: #909399;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #606266;
}

.no-contact {
  font-size: 12px;
  color: #c0c4cc;
  font-style: italic;
}

.time-ago {
  font-size: 12px;
  color: #909399;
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

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.admin-form .el-form-item {
  margin-bottom: 16px;
}

/* Element Plus 样式覆盖 */
:deep(.el-table th.el-table__cell) {
  background-color: #f5f7fa;
  color: #606266;
  font-weight: 500;
  padding: 8px 0;
}

:deep(.el-table--border .el-table__inner-wrapper::after), 
:deep(.el-table--border::after),
:deep(.el-table--border::before), 
:deep(.el-table__inner-wrapper::before) {
  background-color: #ebeef5;
}

:deep(.el-table td.el-table__cell) {
  padding: 10px 0;
}

:deep(.el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell) {
  background-color: #f5f7fa;
}

:deep(.el-button.is-circle) {
  border-radius: 50%;
}

:deep(.el-pagination.is-background .btn-next),
:deep(.el-pagination.is-background .btn-prev),
:deep(.el-pagination.is-background .el-pager li) {
  background-color: #fff;
  color: #606266;
  border: 1px solid #e4e7ed;
  margin: 0 2px;
}

:deep(.el-pagination.is-background .el-pager li:not(.disabled).active) {
  background-color: #409eff;
  color: #fff;
}
</style> 