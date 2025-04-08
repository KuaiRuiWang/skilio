<script setup lang="ts">
// 管理员账号页面
import { ref, reactive, computed, onMounted } from 'vue';
import { Plus, Search, ArrowUp, ArrowDown, Minus, Edit, Lock, Unlock, Delete, User, Message, Upload, Key, Check, Phone, MoreFilled, ArrowLeft, ArrowRight, Refresh } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';
import type { MessageBoxData } from 'element-plus';
import { getEmployeeList, addEmployee, updateEmployeeStatus, getEmployeeById, updateEmployee, resetEmployeePassword, deleteEmployee, resetEmployeePasswordDirect, getCurrentPermissionLevel } from '../api/admin';
import { useAdminStore } from '../stores/admin';

const adminStore = useAdminStore();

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
  { value: 2, label: '员工' },
  { value: 3, label: '实习员工' }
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
  sex: '其他',
  permissionLevel: 2, // 默认为员工角色
  status: 1 // 默认启用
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
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号码', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '长度应为6-20个字符', trigger: 'blur' }
  ],
  permissionLevel: [
    { required: true, message: '请选择角色', trigger: 'change' }
  ]
});

// 权限控制相关
const currentPermissionLevel = ref(0);
const permissionMap = {
  0: '超级管理员',
  1: '普通管理员',
  2: '员工',
  3: '实习员工'
};

// 检查是否有操作权限
const hasPermission = (action: string, targetAdmin: any) => {
  if (!targetAdmin) return false;
  
  // 操作自己的账号始终允许
  if (adminStore.adminInfo && adminStore.adminInfo.id === targetAdmin.id) {
    return true;
  }
  
  // 权限规则:
  // 1. 超级管理员(0)可以操作除其他超级管理员外的所有员工
  // 2. 普通管理员(1)可以操作除超级管理员外的所有员工
  // 3. 员工(2)和实习员工(3)只能操作自己的账号
  
  if (currentPermissionLevel.value === 0) {
    // 超级管理员不能操作其他超级管理员
    return targetAdmin.permissionLevel !== 0;
  } else if (currentPermissionLevel.value === 1) {
    // 普通管理员不能操作超级管理员
    return targetAdmin.permissionLevel > 0;
  } else {
    // 普通员工和实习员工不能操作其他账号
    return false;
  }
};

// 获取管理员列表
const loadEmployeeList = async () => {
  loading.value = true;
  try {
    console.log('获取管理员列表,参数:', {
      page: currentPage.value,
      pageSize: pageSize.value,
      name: searchQuery.value || undefined,
      status: statusFilter.value || undefined,
      permissionLevel: roleFilter.value || undefined
    });
    
    // 指定全部参数，确保请求正确
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value,
      name: searchQuery.value || undefined,
      status: statusFilter.value !== null ? statusFilter.value : undefined,
      permissionLevel: roleFilter.value !== null ? roleFilter.value : undefined
    };
    
    console.log('发送查询参数:', params);
    
    try {
      const response = await getEmployeeList(params);
      console.log('API返回原始数据:', response);
      
      // 正确处理响应格式
      if (response && response.data) {
        // Axios响应，需要从data中获取实际数据
        const apiData = response.data;
        console.log('处理的数据:', apiData);
        
        if (apiData && apiData.code === 1 && apiData.data) {
          console.log('成功获取到员工列表数据');
          processEmployeeList(apiData);
        } else {
          console.error('API响应格式不正确');
          ElMessage.error('获取数据失败,响应格式不正确');
          // 显示空列表
          adminList.value = [];
          total.value = 0;
        }
      } else {
        console.error('API响应为空');
        ElMessage.error('获取数据失败,响应为空');
        adminList.value = [];
        total.value = 0;
      }
    } catch (getDataError) {
      console.error('调用getEmployeeList失败，尝试直接发送请求:', getDataError);
      
      // 如果API调用失败，尝试直接发送请求
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('未找到登录令牌');
        }
        
        // 将参数转换为字符串格式
        const queryParams: Record<string, string> = {
          page: String(params.page),
          pageSize: String(params.pageSize)
        };
        
        if (params.name) queryParams.name = params.name;
        if (params.status !== undefined) queryParams.status = String(params.status);
        if (params.permissionLevel !== undefined) queryParams.permissionLevel = String(params.permissionLevel);
        
        const response = await fetch('/api/admin/employee/page?' + new URLSearchParams(queryParams), {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'token': token
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('直接请求返回数据:', data);
          
          if (data && data.code === 1 && data.data) {
            console.log('直接请求获取数据成功');
            processEmployeeList(data);
          } else {
            throw new Error('直接请求响应格式错误');
          }
        } else {
          throw new Error(`请求失败: ${response.status}`);
        }
      } catch (directError: any) {
        console.error('直接请求也失败:', directError);
        ElMessage.error('获取员工列表失败: ' + (directError.message || '未知错误'));
        
        // 使用本地静态数据或创建空列表
        adminList.value = [];
        total.value = 0;
      }
    }
  } catch (error: any) {
    console.error('获取员工列表主流程失败:', error);
    
    // 错误信息显示
    if (error.message) {
      ElMessage.error(error.message);
    } else {
      ElMessage.error('获取员工列表失败');
    }
    
    // 如果数据为空,至少显示一个空列表
    adminList.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
};

// 处理员工列表数据
const processEmployeeList = (res: any) => {
  // 将ID转换为字符串以防止JavaScript中的精度问题
  const processedRecords = (res.data.records || []).map((record: any) => {
    return {
      ...record,
      // 确保ID以字符串形式存储
      id: record.id ? String(record.id) : record.id,
      // 如果没有设置permissionLevel,设置默认值
      permissionLevel: record.permissionLevel !== undefined && record.permissionLevel !== null 
        ? Number(record.permissionLevel) 
        : 2 // 默认为普通员工
    };
  });
  
  adminList.value = processedRecords;
  total.value = res.data.total || 0;
  console.log('处理后的数据:', adminList.value);
};

// 操作方法
const editAdmin = async (row: any) => {
  dialogType.value = 'edit';
  dialogTitle.value = '编辑管理员';
  
  try {
    loading.value = true;
    // 打印原始ID以便调试
    console.log('原始ID类型:', typeof row.id, '值:', row.id);
    
    // 确保使用字符串ID
    const employeeId = String(row.id);
    console.log('转换后ID类型:', typeof employeeId, '值:', employeeId);
    
    // 获取最新的员工信息
    const res = await getEmployeeById(employeeId);
    console.log('获取到的员工信息:', res);
    
    if (res && res.code === 1 && res.data) {
      const employeeData = res.data;
      console.log('员工详细信息:', employeeData);
      
      // 将获取的数据填充到表单，确保ID使用字符串形式
      Object.assign(formData, {
        id: String(employeeData.id),  // 确保ID使用字符串形式
        username: employeeData.username,
        name: employeeData.name,
        email: employeeData.email || '',
        phone: employeeData.phone || '',
        sex: employeeData.sex || '其他',
        permissionLevel: employeeData.permissionLevel,
        status: employeeData.status
      });
      
      console.log('表单已填充数据:', formData);
      
      // 编辑时不默认修改密码
      formData.password = '';
      dialogVisible.value = true;
    } else {
      throw new Error('获取员工信息失败或返回数据格式错误');
    }
  } catch (error: any) {
    console.error('获取员工信息失败：', error);
    ElMessage.error(error.message || '获取员工信息失败');
    
    // 尝试直接使用表格行数据填充表单（作为备选方案）
    if (row) {
      console.log('使用表格行数据填充表单:', row);
      Object.assign(formData, {
        id: String(row.id),
        username: row.username || '',
        name: row.name || '',
        email: row.email || '',
        phone: row.phone || '',
        sex: row.sex || '其他',
        permissionLevel: row.permissionLevel || 2,
        status: row.status === undefined ? 1 : row.status
      });
      
      formData.password = '';
      dialogVisible.value = true;
    }
  } finally {
    loading.value = false;
  }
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
    .then(async () => {
      try {
        loading.value = true;
        // 打印原始ID以便调试
        console.log('锁定操作 - 原始ID类型:', typeof row.id, '值:', row.id);
        
        // 确保ID是字符串类型
        const employeeId = String(row.id);
        console.log('锁定操作 - 处理后ID类型:', typeof employeeId, '值:', employeeId);
        
        console.log('发送停用请求：ID=', employeeId, '状态=0');
        const result = await updateEmployeeStatus(employeeId, 0); // 0表示禁用
        console.log('停用结果:', result);
        
        // 直接更新本地列表中的状态，避免重新加载整个列表
        const index = adminList.value.findIndex(item => String(item.id) === employeeId);
        if (index !== -1) {
          adminList.value[index].status = 0;
          console.log('本地状态已更新为停用');
        }
        
        ElMessage.success(`已停用管理员"${row.name}"的账号`);
        
        // 刷新列表以获取最新数据
        loadEmployeeList();
      } catch (error: any) {
        console.error('停用账号失败：', error);
        ElMessage.error(error.message || '停用账号失败');
      } finally {
        loading.value = false;
      }
    })
    .catch(() => {
      ElMessage.info('已取消停用操作');
    });
};

const unlockAdmin = async (row: any) => {
  try {
    loading.value = true;
    // 打印原始ID以便调试
    console.log('解锁操作 - 原始ID类型:', typeof row.id, '值:', row.id);
    
    // 确保ID是字符串类型
    const employeeId = String(row.id);
    console.log('解锁操作 - 处理后ID类型:', typeof employeeId, '值:', employeeId);
    
    console.log('发送启用请求：ID=', employeeId, '状态=1');
    const result = await updateEmployeeStatus(employeeId, 1); // 1表示启用
    console.log('启用结果:', result);
    
    // 直接更新本地列表中的状态，避免重新加载整个列表
    const index = adminList.value.findIndex(item => String(item.id) === employeeId);
    if (index !== -1) {
      adminList.value[index].status = 1;
      console.log('本地状态已更新为启用');
    }
    
    ElMessage.success(`已启用管理员"${row.name}"的账号`);
    
    // 刷新列表以获取最新数据
    loadEmployeeList();
  } catch (error: any) {
    console.error('启用账号失败：', error);
    ElMessage.error(error.message || '启用账号失败');
  } finally {
    loading.value = false;
  }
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
    .then(async () => {
      try {
        loading.value = true;
        // 打印原始ID以便调试
        console.log('删除操作 - 原始ID类型:', typeof row.id, '值:', row.id);
        
        // 确保ID是字符串类型
        const employeeId = String(row.id);
        console.log('删除操作 - 处理后ID类型:', typeof employeeId, '值:', employeeId);
        
        // 调用删除API
        await deleteEmployee(employeeId);
        ElMessage.success(`已删除管理员"${row.name}"的账号`);
        loadEmployeeList(); // 刷新列表
      } catch (error: any) {
        console.error('删除账号失败：', error);
        ElMessage.error(error.message || '删除账号失败');
      } finally {
        loading.value = false;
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
    username: '',
    name: '',
    email: '',
    phone: '',
    password: '',
    sex: '其他',
    permissionLevel: 2,
    status: 1
  });
  dialogVisible.value = true;
};

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return;
  
  await formRef.value.validate(async (valid, fields) => {
    if (valid) {
      // 添加日志输出
      console.log('提交的表单数据：', {
        id: formData.id,
        idType: typeof formData.id,
        username: formData.username,
        name: formData.name,
        password: formData.password,
        phone: formData.phone,
        email: formData.email,
        sex: formData.sex,
        permissionLevel: formData.permissionLevel,
        status: formData.status
      });
      
      const loadingInstance = ElLoading.service({
        lock: true,
        text: '处理中...',
        background: 'rgba(0, 0, 0, 0.7)'
      });
      
      try {
        if (dialogType.value === 'add') {
          // 添加管理员
          const employeeData = {
            username: formData.username,
            name: formData.name,
            password: formData.password,
            phone: formData.phone || undefined,
            email: formData.email || undefined,
            sex: formData.sex || '其他',
            permissionLevel: Number(formData.permissionLevel), // 确保是数字类型
            status: 1 // 默认启用
          };
          
          console.log('发送到后端的数据：', employeeData);
          
          await addEmployee(employeeData);
          ElMessage.success(`已成功添加管理员"${formData.name}"`);
        } else {
          // 编辑管理员
          // 确保ID是正确的格式，使用字符串ID
          const idValue = String(formData.id);
          console.log('处理后的ID类型:', typeof idValue, '值:', idValue);
          
          const updateData: any = {
            id: idValue,
            name: formData.name,
            phone: formData.phone || undefined,
            email: formData.email || undefined,
            sex: formData.sex,
            permissionLevel: Number(formData.permissionLevel),
            status: Number(formData.status)
          };
          
          // 如果输入了密码，则更新密码
          if (formData.password) {
            updateData.password = formData.password;
          }
          
          console.log('发送更新请求：', updateData);
          await updateEmployee(updateData);
          ElMessage.success(`已成功更新管理员"${formData.name}"的信息`);
        }
        
        dialogVisible.value = false;
        loadEmployeeList(); // 刷新列表
      } catch (error: any) {
        console.error('提交表单时出错：', error);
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
  loadEmployeeList();
};

// 搜索管理员
const searchAdmins = () => {
  currentPage.value = 1; // 重置到第一页
  loadEmployeeList();
};

// 分页变化
const handlePageChange = (page: number) => {
  currentPage.value = page;
  loadEmployeeList();
};

// 每页条数变化
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  currentPage.value = 1; // 重置到第一页
  loadEmployeeList();
};

// 重置密码
const resetPassword = async (row: any) => {
  ElMessageBox.confirm(
    `确定要重置管理员"${row.name}"的密码吗？`,
    '密码重置确认',
    {
      confirmButtonText: '确定重置',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(async () => {
      try {
        loading.value = true;
        // 打印原始ID以便调试
        console.log('重置密码 - 原始ID类型:', typeof row.id, '值:', row.id);
        
        // 确保ID是字符串类型
        const employeeId = String(row.id);
        console.log('重置密码 - 处理后ID类型:', typeof employeeId, '值:', employeeId);
        
        // 生成随机密码：8位字母数字组合
        const randomPassword = Math.random().toString(36).slice(-8);
        
        // 调用API重置密码（使用专用接口）
        await resetEmployeePasswordDirect(employeeId, randomPassword);
        
        // 显示新密码给管理员
        ElMessageBox.alert(
          `新密码已生成：<span style="color: #F56C6C; font-weight: bold;">${randomPassword}</span><br><br>请妥善保管此密码，并尽快通知用户修改。`,
          '密码重置成功',
          {
            dangerouslyUseHTMLString: true,
            confirmButtonText: '复制并关闭',
            callback: () => {
              // 尝试复制到剪贴板
              try {
                navigator.clipboard.writeText(randomPassword);
                ElMessage.success('密码已复制到剪贴板');
              } catch (e) {
                ElMessage.info('请手动复制密码');
              }
            }
          }
        );
      } catch (error: any) {
        console.error('重置密码失败：', error);
        ElMessage.error(error.message || '重置密码失败');
      } finally {
        loading.value = false;
      }
    })
    .catch(() => {
      ElMessage.info('已取消密码重置操作');
    });
};

// 获取权限级别名称
const getRoleName = (permissionLevel: number) => {
  const role = roleOptions.find(option => option.value === permissionLevel);
  return role ? role.label : '未知角色';
};

// 获取状态名称
const getStatusName = (status: number) => {
  const statusObj = statusOptions.find(item => item.value === status);
  return statusObj ? statusObj.label : '未知';
};

// 获取角色标签类型
const getRoleTagType = (level: number) => {
  switch(level) {
    case 0: return 'danger';    // 超级管理员
    case 1: return 'warning';   // 普通管理员
    case 2: return 'info';      // 员工
    case 3: return 'success';   // 实习员工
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
  
  // 去除多余空格
  const cleanName = name.trim();
  if (!cleanName) return "?";
  
  // 中文名取第一个字
  if (/[\u4e00-\u9fa5]/.test(cleanName)) {
    return cleanName.charAt(0);
  } 
  
  // 英文名取首字母
  const parts = cleanName.split(/\s+/);
  if (parts.length === 0) return "?";
  
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  } else {
    // 取第一部分和最后部分的首字母
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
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

// 角色选择改变时的处理函数
const handleRoleChange = (value: number) => {
  console.log('角色选择改变：', value);
  formData.permissionLevel = value;
};

// 在组件挂载时获取当前用户权限
onMounted(async () => {
  try {
    console.log('开始获取用户权限和员工列表...');
    
    // 尝试获取权限级别的四种方式
    let gotPermission = false;
    
    // 1. 从localStorage获取
    try {
      const adminInfoStr = localStorage.getItem('adminInfo');
      if (adminInfoStr) {
        const adminInfo = JSON.parse(adminInfoStr);
        if (adminInfo && adminInfo.permissionLevel !== undefined && adminInfo.permissionLevel !== null) {
          currentPermissionLevel.value = Number(adminInfo.permissionLevel);
          console.log('从localStorage获取到权限级别:', currentPermissionLevel.value);
          gotPermission = true;
        }
      }
    } catch (localStorageError) {
      console.error('从localStorage获取权限级别失败:', localStorageError);
    }
    
    // 2. 如果localStorage没有,从store获取
    if (!gotPermission) {
      if (adminStore.adminInfo && adminStore.adminInfo.permissionLevel !== undefined && adminStore.adminInfo.permissionLevel !== null) {
        currentPermissionLevel.value = Number(adminStore.adminInfo.permissionLevel);
        console.log('从store获取到权限级别:', currentPermissionLevel.value);
        gotPermission = true;
      }
    }
    
    // 3. 如果前两种方式都失败,尝试从API获取
    if (!gotPermission) {
      try {
        console.log('尝试从API获取权限级别...');
        const response = await getCurrentPermissionLevel();
        console.log('API响应结果:', response);
        if (response && response.code === 1 && response.data !== null && response.data !== undefined) {
          currentPermissionLevel.value = Number(response.data);
          console.log('从API获取到权限级别:', currentPermissionLevel.value);
          
          // 同时更新存储
          if (adminStore.adminInfo && adminStore.adminInfo.token) {
            const updatedInfo = { 
              ...adminStore.adminInfo, 
              permissionLevel: currentPermissionLevel.value 
            };
            adminStore.setAdminInfo(updatedInfo);
            console.log('更新store中的权限级别');
          }
          
          gotPermission = true;
        } else {
          console.warn('API返回无效权限级别');
        }
      } catch (apiError) {
        console.error('从API获取权限级别失败:', apiError);
      }
    }
    
    // 4. 尝试从获取自身的员工信息
    if (!gotPermission) {
      try {
        console.log('尝试通过获取自身信息来确定权限级别...');
        // 从adminStore获取自己的ID
        const selfId = adminStore.adminInfo?.id;
        if (selfId) {
          const selfInfo = await getEmployeeById(selfId);
          console.log('获取到的自身信息:', selfInfo);
          if (selfInfo && selfInfo.data && selfInfo.data.data && 
              selfInfo.data.data.permissionLevel !== undefined && 
              selfInfo.data.data.permissionLevel !== null) {
            currentPermissionLevel.value = Number(selfInfo.data.data.permissionLevel);
            console.log('从自身信息获取到权限级别:', currentPermissionLevel.value);
            
            // 同时更新存储
            if (adminStore.adminInfo && adminStore.adminInfo.token) {
              const updatedInfo = { 
                ...adminStore.adminInfo, 
                permissionLevel: currentPermissionLevel.value 
              };
              adminStore.setAdminInfo(updatedInfo);
              console.log('更新store中的权限级别');
            }
            
            gotPermission = true;
          }
        }
      } catch (selfInfoError) {
        console.error('获取自身信息失败:', selfInfoError);
      }
    }
    
    // 如果所有方法都失败,设置默认权限级别为0(超级管理员)
    // 这样在获取权限失败的情况下,默认授予超级管理员权限
    // 至少保证超级管理员可以登录使用系统
    if (!gotPermission || currentPermissionLevel.value === undefined || currentPermissionLevel.value === null) {
      console.warn('无法获取权限级别,默认设置为超级管理员(0)');
      currentPermissionLevel.value = 0;
      
      // 更新存储中的权限级别
      if (adminStore.adminInfo && adminStore.adminInfo.token) {
        const updatedInfo = { 
          ...adminStore.adminInfo, 
          permissionLevel: 0 
        };
        adminStore.setAdminInfo(updatedInfo);
        console.log('更新store中的权限级别为默认值0');
      }
    }
    
    // 确保权限级别是数字类型
    currentPermissionLevel.value = Number(currentPermissionLevel.value);
    console.log('最终确定的权限级别:', currentPermissionLevel.value);
    
    // 设置每页默认显示5条记录
    pageSize.value = 5;
    
    // 无论权限如何,都尝试加载员工列表
    await loadEmployeeList();
  } catch (error) {
    console.error('初始化页面时发生错误:', error);
    ElMessage.error('初始化页面失败,请刷新页面重试');
    
    // 确保权限级别至少有一个默认值
    if (currentPermissionLevel.value === undefined || currentPermissionLevel.value === null) {
      currentPermissionLevel.value = 0; // 默认为超级管理员
    }
  }
});
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">管理员账户</h2>
      <div class="header-actions">
        <el-button 
          type="primary" 
          :icon="Plus" 
          @click="addAdmin" 
          :disabled="currentPermissionLevel > 1"
          class="add-button"
        >添加管理员</el-button>
        <el-button :icon="Refresh" @click="loadEmployeeList">刷新列表</el-button>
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
                <el-button
                  type="info"
                  size="small"
                  :disabled="!hasPermission('edit', scope.row)"
                  @click="editAdmin(scope.row)"
                >
                  <el-icon><Edit /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip :content="scope.row.status === 1 ? '停用' : '启用'" placement="top">
                <el-button
                  :type="scope.row.status === 1 ? 'warning' : 'success'" 
                  size="small"
                  :disabled="!hasPermission('lock', scope.row)"
                  @click="scope.row.status === 1 ? lockAdmin(scope.row) : unlockAdmin(scope.row)"
                >
                  <el-icon v-if="scope.row.status === 1"><Lock /></el-icon>
                  <el-icon v-else><Unlock /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="重置密码" placement="top">
                <el-button
                  type="success"
                  size="small"
                  :disabled="!hasPermission('reset', scope.row)"
                  @click="resetPassword(scope.row)"
                >
                  <el-icon><Key /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="删除" placement="top">
                <el-button
                  type="danger"
                  size="small"
                  :disabled="!hasPermission('delete', scope.row)"
                  @click="deleteAdmin(scope.row)"
                >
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
          
          <el-button type="primary" size="small" @click="currentPage = 1; loadEmployeeList()">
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
          <el-select 
            v-model="formData.permissionLevel" 
            placeholder="选择角色"
            @change="handleRoleChange"
          >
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