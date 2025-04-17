<script setup lang="ts">
// 用户管理页面
import { ref, reactive, computed, onMounted } from 'vue';
import { Plus, Search, Refresh, ArrowDown, Edit, View, Delete, Warning, CircleCheck, CircleClose, Phone, Message, Location } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';
import type { FormInstance, UploadProps, UploadUserFile } from 'element-plus';
import type { MessageBoxType } from 'element-plus/es/components/message-box/src/message-box.type'
import { getUserList, getUserStats, getUserById, updateUser, deleteUser, batchDeleteUsers, updateUserStatus, batchUpdateUserStatus } from '../api/user';
import axios from 'axios';

// 定义用户类型
interface UserItem {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  status: string;
  createTime: string;
  avatarUrl: string;
  sex?: string;
  location?: string;
  bio?: string;
  skillcoinBalance?: number | string;
  teachCount?: number;
  learnCount?: number;
  skillCount?: number;
  [key: string]: any; // 添加索引签名以允许动态属性访问
}

// 定义用户表单类型
interface UserFormData {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  status: string;
  avatarUrl: string;
  sex?: string;
  location?: string;
  bio?: string;
  personalUrl?: string;
  [key: string]: any; // 添加索引签名以允许动态属性访问
}

// 省市数据类型
interface RegionOption {
  value: number;
  label: string;
  children?: RegionOption[];
}

// 定义省市数据
const regionOptions = ref<RegionOption[]>([]);
const regionLoading = ref(false);
const selectedRegion = ref<number[]>([]);
const cascaderProps = {
  value: 'value',
  label: 'label',
  children: 'children',
  checkStrictly: false,
  emitPath: true,
  expandTrigger: 'hover',
  lazy: false
};

// 获取所有省份并构建级联数据
const fetchRegionData = async () => {
  regionLoading.value = true;
  
  try {
    const response = await axios.get('/api/region/provinces');
    if (response.data && response.data.code === 1) {
      const data = response.data.data;
      
      // 构建省份选项
      regionOptions.value = data.region.map((id: number, index: number) => ({
        value: id,
        label: data.label[index],
        children: [] // 预留子节点
      }));
      
      console.log('省份数据加载完成:', regionOptions.value);
    } else {
      console.error('获取省份列表失败:', response.data?.msg);
    }
  } catch (error) {
    console.error('获取省份列表失败:', error);
  } finally {
    regionLoading.value = false;
  }
};

// 加载城市数据
const loadCities = async (provinceId: number) => {
  try {
    const response = await axios.get(`/api/region/cities/${provinceId}`);
    if (response.data && response.data.code === 1) {
      const data = response.data.data;
      
      // 查找当前省份节点
      const provinceNode = regionOptions.value.find(p => p.value === provinceId);
      if (provinceNode) {
        // 构建城市选项
        provinceNode.children = data.region.map((id: number, index: number) => ({
          value: id,
          label: data.label[index]
        }));
        
        // 如果是直辖市或特殊区域，可能没有下级城市，添加一个与省份同名的默认城市选项
        if (!provinceNode.children || provinceNode.children.length === 0) {
          provinceNode.children = [{
            value: -provinceId, // 使用负值避免ID冲突
            label: provinceNode.label
          }];
        }
        
        console.log('城市数据加载完成:', provinceNode.label, provinceNode.children);
      }
    } else {
      console.error('获取城市列表失败:', response.data?.msg);
    }
  } catch (error) {
    console.error('获取城市列表失败:', error);
  }
};

// 处理级联选择器数据加载
const handleRegionNodesExpand = (nodeValues: any[]) => {
  const currentNode = nodeValues[nodeValues.length - 1];
  
  // 只处理展开省份节点的情况
  if (nodeValues.length === 1) {
    // 展开省份，加载城市
    if (currentNode && (!currentNode.children || currentNode.children.length === 0)) {
      loadCities(currentNode.value);
    }
  }
};

// 处理级联选择器变化
const handleRegionChange = (valuePath: number[]) => {
  console.log('选择的区域路径:', valuePath);
  
  // 确保选择了省份后加载城市
  if (valuePath && valuePath.length === 1) {
    const provinceId = valuePath[0];
    // 查找当前省份节点
    const provinceNode = regionOptions.value.find(p => p.value === provinceId);
    
    if (provinceNode && (!provinceNode.children || provinceNode.children.length === 0)) {
      // 异步加载城市
      loadCities(provinceId);
    }
  }
  
  selectedRegion.value = valuePath;
  updateFormattedAddress(valuePath);
};

// 判断是否为直辖市
const isDirectAdministratedCity = (provinceName: string): boolean => {
  // 中国的直辖市
  const directCities = ['北京', '上海', '天津', '重庆'];
  return directCities.some(city => provinceName.includes(city));
};

// 更新格式化的地址
const updateFormattedAddress = (valuePath: number[]) => {
  if (!valuePath || valuePath.length === 0) {
    userForm.location = '';
    return;
  }
  
  // 根据值路径查找标签
  let formattedAddress = '';
  let currentOptions = regionOptions.value;
  let currentNode = null;
  
  for (let i = 0; i < valuePath.length; i++) {
    currentNode = currentOptions.find(option => option.value === valuePath[i]);
    if (currentNode) {
      // 对于直辖市，如果只有一级，则不在地址中重复显示（如"重庆 重庆"简化为"重庆"）
      if (i === 1 && isDirectAdministratedCity(formattedAddress) && 
          currentNode.label === formattedAddress) {
        // 跳过重复显示直辖市名称
      } else {
        formattedAddress += (i > 0 ? ' ' : '') + currentNode.label;
      }
      currentOptions = currentNode.children || [];
    } else {
      break;
    }
  }
  
  userForm.location = formattedAddress.trim();
  console.log('更新后的地址:', userForm.location);
};

// 解析位置字符串为级联选择器值
const parseLocationToRegionValues = async (location: string) => {
  if (!location) {
    selectedRegion.value = [];
    return;
  }
  
  // 先加载省份数据
  if (regionOptions.value.length === 0) {
    await fetchRegionData();
  }
  
  console.log('解析地址:', location);
  
  // 尝试分段解析
  const parts = location.split(' ').filter(part => part.trim());
  
  // 逐级匹配
  if (parts.length > 0 && regionOptions.value.length > 0) {
    // 匹配省份
    for (const province of regionOptions.value) {
      if (parts[0].includes(province.label) || province.label.includes(parts[0])) {
        // 先置空结果，防止闪烁
        selectedRegion.value = [];
        
        // 创建一个临时路径
        const path = [province.value];
        
        // 判断是否为直辖市
        const isDirectCity = isDirectAdministratedCity(province.label);
        
        // 需要先加载城市
        await loadCities(province.value);
        
        // 等待数据加载完成
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // 如果是直辖市且只有一部分，自动选择第一个市级选项
        if (isDirectCity && parts.length === 1) {
          if (province.children && province.children.length > 0) {
            path.push(province.children[0].value);
          }
        }
        // 如果有多个部分，尝试匹配第二部分为城市
        else if (parts.length > 1 && province.children) {
          let matched = false;
          
          for (const city of province.children) {
            // 增强匹配逻辑：包含关系双向判断
            if (parts[1].includes(city.label) || city.label.includes(parts[1])) {
              path.push(city.value);
              matched = true;
              break;
            }
          }
          
          // 直辖市但未匹配到具体城市区时，选择第一个
          if (!matched && isDirectCity && province.children.length > 0) {
            path.push(province.children[0].value);
          }
        }
        
        // 设置最终的路径
        console.log('解析结果路径:', path);
        selectedRegion.value = path;
        break;
      }
    }
  }
};

// 用户统计数据
const userStats = reactive({
  totalUsers: 0,
  activeUsers: 0,
  newUsersToday: 0,
  newUsersWeek: 0
});

// 搜索和筛选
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
const total = ref(0);

// 跳转页码输入框
const jumpPage = ref<string | number>('');

// 用于分页组件显示的页码数组
const paginationPages = computed(() => {
  const totalPages = Math.ceil(total.value / pageSize.value) || 1;
  const current = currentPage.value;
  const pages: number[] = [];
  
  // 显示当前页附近的5个页码
  const maxVisiblePages = 5;
  const halfVisible = Math.floor(maxVisiblePages / 2);
  
  let startPage = Math.max(1, current - halfVisible);
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }
  
  return pages;
});

// 处理页码跳转
const handleJumpPage = () => {
  if (!jumpPage.value) return;
  
  const page = parseInt(jumpPage.value.toString());
  if (isNaN(page)) return;
  
  const maxPage = Math.ceil(total.value / pageSize.value) || 1;
  if (page < 1 || page > maxPage) {
    ElMessage.warning(`请输入1-${maxPage}之间的页码`);
    return;
  }
  
  handleCurrentChange(page);
  jumpPage.value = '';
};

// 表格数据
const userList = ref<UserItem[]>([]);

// 用户表单相关
const userFormVisible = ref(false);
const userFormTitle = ref('编辑用户');
const isEditMode = ref(false);
const userForm = reactive<UserFormData>({
  id: '',
  name: '',
  email: '',
  phone: '',
  status: 'active',
  avatarUrl: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
  sex: '',
  location: '',
  bio: '',
  personalUrl: ''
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
const userDetailLoading = ref(false);

// 用户表单ref
const userFormRef = ref<FormInstance | null>(null);

// 获取token
const getToken = () => {
  return typeof window !== 'undefined' ? window.localStorage.getItem('token') || '' : '';
};

// 上传头像相关
const avatarUrl = ref('');
const avatarLoading = ref(false);
const uploadHeaders = computed(() => {
  return { token: getToken() };
});

// 加载状态
const formLoading = ref(false);
const statsLoading = ref(false);

// 从后端获取用户统计数据
const fetchUserStats = async () => {
  statsLoading.value = true;
  try {
    const res = await getUserStats();
    if (res && res.code === 1 && res.data) {
      userStats.totalUsers = res.data.totalUsers || 0;
      userStats.activeUsers = res.data.activeUsers || 0;
      userStats.newUsersToday = res.data.newUsersToday || 0;
      userStats.newUsersWeek = res.data.newUsersWeek || 0;
    }
  } catch (error) {
    console.error('获取用户统计数据失败:', error);
    ElMessage.error('获取用户统计数据失败');
  } finally {
    statsLoading.value = false;
  }
};

// 获取用户列表
const fetchUserList = async () => {
  tableLoading.value = true;
  
  try {
    const params: any = {
      page: currentPage.value,
      pageSize: pageSize.value
    };
    
    // 添加搜索条件
    if (searchQuery.value) {
      params[searchType.value] = searchQuery.value;
    }
    
    // 添加状态筛选
    if (userStatus.value) {
      params.status = userStatus.value;
    }
    
    // 添加日期范围
    if (dateRange.value && dateRange.value.length === 2) {
      params.beginTime = dateRange.value[0];
      params.endTime = dateRange.value[1];
    }
    
    const res = await getUserList(params);
    
    if (res && res.code === 1) {
      userList.value = res.data.records || [];
      total.value = res.data.total || 0;
    } else {
      ElMessage.error(res?.msg || '获取用户列表失败');
    }
  } catch (error) {
    console.error('获取用户列表失败:', error);
    ElMessage.error('获取用户列表失败');
  } finally {
    tableLoading.value = false;
  }
};

// 处理头像上传
const handleAvatarSuccess: UploadProps['onSuccess'] = (
  response,
  uploadFile
) => {
  avatarLoading.value = false;
  
  if (response && response.code === 1 && response.data) {
    // 如果后端返回了URL
    userForm.avatarUrl = response.data;
    avatarUrl.value = response.data;
  } else {
    // 如果只是前端预览
  avatarUrl.value = URL.createObjectURL(uploadFile.raw!);
    userForm.avatarUrl = avatarUrl.value;
  }
  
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

// 搜索用户
const searchUsers = () => {
  currentPage.value = 1; // 重置为第一页
  fetchUserList();
};

// 重置搜索条件
const resetSearch = () => {
  searchQuery.value = '';
  searchType.value = 'name';
  userStatus.value = '';
  dateRange.value = [];
  currentPage.value = 1;
  fetchUserList();
  ElMessage.info('已重置所有筛选条件');
};

// 打开编辑用户对话框
const openEditUserDialog = async (user: UserItem) => {
  console.log('准备打开编辑对话框，用户数据:', user);
  resetUserForm();
  userFormTitle.value = '编辑用户';
  isEditMode.value = true;
  
  // 填充表单数据
  Object.keys(userForm).forEach(key => {
    if (key in user) {
      console.log(`设置表单字段 ${key}:`, user[key]);
      userForm[key] = user[key];
    }
  });
  
  // 确保已加载省份数据
  if (regionOptions.value.length === 0) {
    await fetchRegionData();
  }
  
  // 如果有地理位置信息，尝试解析为级联选择器值
  if (userForm.location) {
    await parseLocationToRegionValues(userForm.location);
  } else {
    selectedRegion.value = [];
  }
  
  console.log('表单数据设置完成:', userForm);
  userFormVisible.value = true;
  console.log('对话框已显示:', userFormVisible.value);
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
  userForm.avatarUrl = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png';
  userForm.sex = '';
  userForm.location = '';
  userForm.bio = '';
  userForm.personalUrl = '';
};

// 刷新用户列表
const refreshUserList = () => {
  fetchUserList();
};

// 处理分页大小变化
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  fetchUserList();
};

// 处理当前页变化
const handleCurrentChange = (page: number) => {
  currentPage.value = page;
  fetchUserList();
};

// 删除用户
const deleteUserHandler = (id: string | number) => {
  ElMessageBox.confirm('确定要删除该用户吗？此操作不可恢复！', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await deleteUser(id);
      if (res && res.code === 1) {
      ElMessage.success('用户已删除');
        fetchUserList();
      } else {
        ElMessage.error(res?.msg || '删除用户失败');
      }
    } catch (error) {
      console.error('删除用户失败:', error);
      ElMessage.error('删除用户失败');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 提交用户表单
const submitUserForm = (formEl: FormInstance | null) => {
  if (!formEl) return;
  
  formEl.validate(async (valid) => {
    if (valid) {
      formLoading.value = true;
      
      try {
        // 构建提交的用户数据
        const userData = {
          id: userForm.id,
            name: userForm.name,
            email: userForm.email,
            phone: userForm.phone,
            status: userForm.status,
          avatarUrl: userForm.avatarUrl,
          sex: userForm.sex,
          location: userForm.location,
          bio: userForm.bio,
          personalUrl: userForm.personalUrl
        };
        
        const res = await updateUser(userData);
        
        if (res && res.code === 1) {
            ElMessage.success('更新用户成功');
          userFormVisible.value = false;
          fetchUserList();
        } else {
          ElMessage.error(res?.msg || '更新用户失败');
        }
      } catch (error) {
        console.error('更新用户失败:', error);
        ElMessage.error('更新用户失败');
      } finally {
        formLoading.value = false;
    }
    }
  });
};

// 表格选择变更处理函数
const handleSelectionChange = (selection: UserItem[]) => {
  multipleSelection.value = selection;
};

// 批量禁用用户
const batchDisableUsers = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要标记为待删除的用户');
    return;
  }
  
  ElMessageBox.confirm(`确定要将选中的${multipleSelection.value.length}个用户标记为待删除吗？`, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await batchUpdateUserStatus(multipleSelection.value.map(user => user.id), 'pending_deletion');
      if (res && res.code === 1) {
        ElMessage.success(`已成功将${multipleSelection.value.length}个用户标记为待删除`);
        fetchUserList();
        multipleSelection.value = [];
      } else {
        ElMessage.error(res?.msg || '批量标记待删除失败');
      }
    } catch (error) {
      console.error('批量标记待删除失败:', error);
      ElMessage.error('批量标记待删除失败');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 启用单个用户
const enableUser = (row: any) => {
  // 确保userId是用户ID而不是整个用户对象
  const userId = row?.id ? row.id : row;
  
  ElMessageBox.confirm('确定要激活该用户账号吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await updateUserStatus(userId, 'active');
      if (res && res.code === 1) {
        ElMessage.success('用户账号已激活');
        fetchUserList();
        userDetailVisible.value = false;
      } else {
        ElMessage.error(res?.msg || '激活用户失败');
      }
    } catch (error) {
      console.error('激活用户失败:', error);
      ElMessage.error('激活用户失败');
    }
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
  
  const userIds = multipleSelection.value.map(user => user.id);
  ElMessageBox.confirm(`确定要启用选中的 ${userIds.length} 个用户吗？`, '批量启用用户', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      tableLoading.value = true;
      const res = await batchUpdateUserStatus(userIds, 'active');
      if (res && res.code === 1) {
        ElMessage.success(`已成功启用 ${userIds.length} 个用户`);
        multipleSelection.value = [];
        fetchUserList();
      } else {
        ElMessage.error(res?.msg || '批量启用用户失败');
      }
    } catch (error) {
      console.error('批量启用用户失败:', error);
      ElMessage.error('批量启用用户失败');
    } finally {
      tableLoading.value = false;
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 批量删除用户
const batchDeleteUsersHandler = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要删除的用户');
    return;
  }
  
  ElMessageBox.confirm(`确定要删除选中的 ${multipleSelection.value.length} 个用户吗？此操作不可恢复！`, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
    const ids = multipleSelection.value.map(user => user.id);
      const res = await batchDeleteUsers(ids);
      
      if (res && res.code === 1) {
    ElMessage.success(`已删除 ${multipleSelection.value.length} 个用户`);
        fetchUserList();
    multipleSelection.value = [];
      } else {
        ElMessage.error(res?.msg || '批量删除用户失败');
      }
    } catch (error) {
      console.error('批量删除用户失败:', error);
      ElMessage.error('批量删除用户失败');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 查看用户详情
const viewUser = async (id: string | number) => {
  userDetailLoading.value = true;
    userDetailVisible.value = true;
  
  try {
    const res = await getUserById(id);
    if (res && res.code === 1 && res.data) {
      currentUserDetail.value = res.data;
    } else {
      ElMessage.error(res?.msg || '获取用户详情失败');
    }
  } catch (error) {
    console.error('获取用户详情失败:', error);
    ElMessage.error('获取用户详情失败');
  } finally {
    userDetailLoading.value = false;
  }
};

// 编辑用户
const editUser = (id: string | number) => {
  console.log('开始编辑用户，ID:', id);
  getUserById(id).then(res => {
    console.log('获取用户详情响应:', res);
    if (res && res.code === 1 && res.data) {
      console.log('获取到用户数据:', res.data);
      openEditUserDialog(res.data);
    } else {
      ElMessage.error(res?.msg || '获取用户信息失败');
    }
  }).catch(error => {
    console.error('获取用户信息失败:', error);
    ElMessage.error('获取用户信息失败');
  });
};

// 禁用用户
const disableUser = (id: any) => {
  // 确保userId是用户ID而不是整个用户对象
  const userId = id?.id ? id.id : id;
  
  ElMessageBox.confirm('确定要将该用户标记为待删除吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await updateUserStatus(userId, 'pending_deletion');
      if (res && res.code === 1) {
        ElMessage.success('用户已标记为待删除');
        fetchUserList();
      } else {
        ElMessage.error(res?.msg || '标记待删除失败');
      }
    } catch (error) {
      console.error('标记待删除失败:', error);
      ElMessage.error('标记待删除失败');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 页面加载时初始化
onMounted(() => {
  fetchUserStats();
  fetchUserList();
  fetchRegionData();
});

// 格式化进度条显示
const formatProgress = (percentage: number) => {
  return percentage === 100 ? '已完成' : `${percentage}%`;
};

// 获取成就名称
const getAchievementName = (achievementId: number | string) => {
  // 这里可以根据成就ID映射到成就名称
  // 实际上可以从后端接口获取或者在前端维护一个映射表
  const achievementMap: Record<string, string> = {
    '701': '初级用户',
    '702': '中级用户',
    '703': '高级用户',
    '704': '技能达人',
    '705': '社区贡献者',
    '706': '技能交易达人',
    '707': '分享达人',
    '708': '学习狂人'
  };
  
  return achievementMap[achievementId.toString()] || `成就${achievementId}`;
};

// 格式化日期显示
const formatDate = (dateStr: string) => {
  if (!dateStr) return '';
  
  try {
    // 首先尝试直接解析，如果失败，尝试添加时区信息
    let date = new Date(dateStr);
    
    // 检查日期是否有效
    if (isNaN(date.getTime())) {
      // 尝试添加时区信息重新解析
      // 处理只有日期没有时间的情况
      if (dateStr.length <= 10) { 
        date = new Date(dateStr + 'T00:00:00+08:00');
      } else {
        // 处理有日期有时间但没有时区的情况
        date = new Date(dateStr.replace(' ', 'T') + '+08:00');
      }
      
      // 如果仍然无效，返回原始字符串
      if (isNaN(date.getTime())) return dateStr;
    }
    
    // 格式化输出
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const oneDay = 24 * 60 * 60 * 1000;
    const oneWeek = 7 * oneDay;
    
    // 如果是今天的日期，显示为"今天 HH:MM"
    if (date.toDateString() === now.toDateString()) {
      return `今天 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    }
    
    // 如果是昨天的日期，显示为"昨天 HH:MM"
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (date.toDateString() === yesterday.toDateString()) {
      return `昨天 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    }
    
    // 如果是最近7天的日期，显示星期几
    if (diff < oneWeek && diff > 0) {
      const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      return `${weekdays[date.getDay()]} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    }
    
    // 其他情况，显示完整日期和时间
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  } catch (e) {
    console.error('日期格式化错误:', e);
    return dateStr;
  }
};
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">用户管理</h2>
      <div class="header-actions">
        <el-button :icon="Refresh" @click="refreshUserList">刷新列表</el-button>
      </div>
    </div>
    
    <!-- 用户统计卡片 -->
    <div class="stats-cards">
      <el-card shadow="hover" class="stat-card" v-loading="statsLoading">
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
      
      <el-card shadow="hover" class="stat-card" v-loading="statsLoading">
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
            <el-option label="待删除" value="pending_deletion"></el-option>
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
          <el-icon><CircleCheck /></el-icon>批量激活
        </el-button>
        <el-button size="small" type="warning" @click="batchDisableUsers">
          <el-icon><CircleClose /></el-icon>批量标记待删除
        </el-button>
        <el-button size="small" type="danger" @click="batchDeleteUsersHandler">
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
              <el-avatar :size="40" :src="scope.row.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"></el-avatar>
              <div class="user-info-details">
                <div class="user-name">{{ scope.row.name }}</div>
                <div class="user-name">{{ scope.row.username }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="联系方式" min-width="180">
          <template #default="scope">
            <div v-if="scope.row.email">
              <el-icon><Message /></el-icon> {{ scope.row.email }}
            </div>
            <div v-if="scope.row.phone">
              <el-icon><Phone /></el-icon> {{ scope.row.phone }}
            </div>
          </template>
        </el-table-column>
        
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="sex" label="性别" width="80"></el-table-column>
        <el-table-column prop="location" label="地理位置" width="120"></el-table-column>
        
        <el-table-column label="状态" width="100">
          <template #default="scope">
            <el-tag v-if="scope.row.status === 'active'" type="success">活跃</el-tag>
            <el-tag v-else-if="scope.row.status === 'pending_deletion'" type="warning">待删除</el-tag>
          </template>
        </el-table-column>
        
        <el-table-column label="注册时间" width="180" sortable>
          <template #default="scope">
            {{ formatDate(scope.row.createTime) }}
          </template>
        </el-table-column>
        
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
              
              <el-tooltip content="设为待删除" placement="top" v-if="scope.row.status === 'active'">
                <el-button 
                  type="warning" 
                  text 
                  size="small" 
                  @click="disableUser(scope.row)"
                >
                  <el-icon><Warning /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="激活账号" placement="top" v-if="scope.row.status === 'pending_deletion'">
                <el-button 
                  type="success" 
                  text 
                  size="small" 
                  @click="enableUser(scope.row)"
                >
                  <el-icon><CircleCheck /></el-icon>
                </el-button>
              </el-tooltip>
              
              <el-tooltip content="删除" placement="top">
                <el-button type="danger" text size="small" @click="deleteUserHandler(scope.row.id)">
                  <el-icon><Delete /></el-icon>
                </el-button>
              </el-tooltip>
            </div>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 自定义分页 -->
      <div class="custom-pagination">
        <div class="pagination-info">
          <span class="pagination-total">共 <span class="highlight">{{ total }}</span> 条记录</span>
          <span class="pagination-page-info">每页 
            <el-select v-model="pageSize" @change="handleSizeChange" class="page-size-select">
              <el-option v-for="size in [10, 20, 50, 100]" :key="size" :label="size" :value="size"></el-option>
            </el-select>
            条，当前第 <span class="highlight">{{ currentPage }}</span> / <span>{{ Math.ceil(total / pageSize) || 1 }}</span> 页
          </span>
        </div>
        <div class="pagination-btns">
          <el-button size="small" :disabled="currentPage <= 1" @click="currentPage > 1 && handleCurrentChange(1)">首页</el-button>
          <el-button size="small" :disabled="currentPage <= 1" @click="currentPage > 1 && handleCurrentChange(currentPage - 1)">
            <el-icon><ArrowDown style="transform: rotate(90deg)" /></el-icon>上一页
          </el-button>
          <div class="pagination-pager">
            <div v-for="page in paginationPages" :key="page">
              <el-button 
                size="small" 
                :type="page === currentPage ? 'primary' : ''" 
                @click="handleCurrentChange(page)"
              >
                {{ page }}
              </el-button>
            </div>
          </div>
          <el-button size="small" :disabled="currentPage >= Math.ceil(total / pageSize)" @click="currentPage < Math.ceil(total / pageSize) && handleCurrentChange(currentPage + 1)">
            下一页<el-icon><ArrowDown style="transform: rotate(-90deg)" /></el-icon>
          </el-button>
          <el-button size="small" :disabled="currentPage >= Math.ceil(total / pageSize)" @click="handleCurrentChange(Math.ceil(total / pageSize))">尾页</el-button>
          <div class="pagination-jumper">
            跳至
            <el-input 
              v-model="jumpPage" 
              size="small" 
              @keyup.enter="handleJumpPage" 
              class="jumper-input"
            ></el-input>
            页
          </div>
        </div>
      </div>
    </el-card>
    
    <!-- 编辑用户对话框 -->
    <el-dialog
      :model-value="userFormVisible"
      @update:model-value="userFormVisible = $event"
      :title="userFormTitle"
      width="600px"
      destroy-on-close
    >
      <el-form ref="userFormRef" :model="userForm" :rules="userFormRules" label-width="100px">
        <div class="avatar-upload">
          <el-upload
            class="avatar-uploader"
            action="/api/common/upload/image"
            :show-file-list="false"
            :before-upload="beforeAvatarUpload"
            :on-success="handleAvatarSuccess"
            :headers="uploadHeaders"
          >
            <img v-if="userForm.avatarUrl" :src="userForm.avatarUrl" class="avatar" />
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
        
        <el-form-item label="性别">
          <el-select v-model="userForm.sex" placeholder="请选择性别">
            <el-option label="男" value="男"></el-option>
            <el-option label="女" value="女"></el-option>
            <el-option label="其他" value="其他"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="地理位置">
          <div class="location-input-group">
            <el-cascader
              v-model="selectedRegion"
              :options="regionOptions"
              :props="cascaderProps"
              @change="handleRegionChange"
              @expand-change="handleRegionNodesExpand"
              placeholder="请选择省市"
              :loading="regionLoading"
              filterable
              clearable
              class="location-cascader"
            ></el-cascader>
            
            <el-input 
              v-model="userForm.location" 
              placeholder="将显示省市格式的地址" 
              class="location-detail"
              disabled
            ></el-input>
          </div>
        </el-form-item>
        
        <el-form-item label="个人简介">
          <el-input type="textarea" v-model="userForm.bio" placeholder="请输入个人简介"></el-input>
        </el-form-item>
        
        <el-form-item label="状态" prop="status">
          <el-select v-model="userForm.status" placeholder="请选择状态">
            <el-option label="活跃" value="active"></el-option>
            <el-option label="待删除" value="pending_deletion"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="userFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitUserForm(userFormRef)" :loading="formLoading">
            确认
          </el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 用户详情对话框 -->
    <el-dialog
      :model-value="userDetailVisible"
      @update:model-value="userDetailVisible = $event"
      title="用户详情"
      width="800px"
      v-loading="userDetailLoading"
    >
      <div v-if="currentUserDetail" class="user-detail">
        <!-- 用户详情头部 -->
        <div class="user-detail-header">
          <el-avatar :size="80" :src="currentUserDetail.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"></el-avatar>
          <div class="user-detail-title">
            <div class="user-name-wrapper">
              <h3>{{ currentUserDetail.name }} ({{ currentUserDetail.username }})</h3>
              <div class="user-status-tags">
                <el-tag 
                  v-if="currentUserDetail.status === 'active'" 
                  effect="plain" 
                  type="success"
                >活跃</el-tag>
                <el-tag 
                  v-else-if="currentUserDetail.status === 'pending_deletion'" 
                  effect="plain" 
                  type="warning"
                >待删除</el-tag>
              </div>
            </div>
            <div class="user-contact">
              <div class="contact-item" v-if="currentUserDetail.email">
                <el-icon><Message /></el-icon>
                <span>{{ currentUserDetail.email }}</span>
              </div>
              <div class="contact-item" v-if="currentUserDetail.phone">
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
              <el-descriptions-item label="微信开放ID">{{ currentUserDetail.openid || '未绑定' }}</el-descriptions-item>
              <el-descriptions-item label="注册时间">{{ formatDate(currentUserDetail.createTime) }}</el-descriptions-item>
              <el-descriptions-item label="最后更新时间">{{ formatDate(currentUserDetail.updateTime) }}</el-descriptions-item>
              <el-descriptions-item label="性别">{{ currentUserDetail.sex || '未设置' }}</el-descriptions-item>
              <el-descriptions-item label="地理位置">{{ currentUserDetail.location || '未设置' }}</el-descriptions-item>
              <el-descriptions-item label="最后在线时间">{{ currentUserDetail.lastOnline ? formatDate(currentUserDetail.lastOnline) : '未记录' }}</el-descriptions-item>
              <el-descriptions-item label="账号状态">
                <el-tag v-if="currentUserDetail.status === 'active'" type="success">活跃</el-tag>
                <el-tag v-else-if="currentUserDetail.status === 'pending_deletion'" type="warning">待删除</el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="简介" :span="2">{{ currentUserDetail.bio || '未设置' }}</el-descriptions-item>
              <el-descriptions-item label="个人主页" :span="2">{{ currentUserDetail.personalUrl || '未设置' }}</el-descriptions-item>
            </el-descriptions>
          </el-tab-pane>
          
          <el-tab-pane label="技能币与成就">
            <el-card class="skill-card">
              <template #header>
                <div class="skill-card-header">
                  <span>技能币余额</span>
                </div>
              </template>
              <div class="skill-balance">{{ currentUserDetail.skillcoinBalance || 0.00 }}</div>
              <div class="skill-stats">
                <div class="skill-stat-item">
                  <div class="stat-label">教授课程</div>
                  <div class="stat-value">{{ currentUserDetail.teachCount || 0 }}</div>
                </div>
                <div class="skill-stat-item">
                  <div class="stat-label">学习课程</div>
                  <div class="stat-value">{{ currentUserDetail.learnCount || 0 }}</div>
                </div>
                <div class="skill-stat-item">
                  <div class="stat-label">认证技能</div>
                  <div class="stat-value">{{ currentUserDetail.skillCount || 0 }}</div>
                </div>
              </div>
            </el-card>
            
            <div class="achievements-section" v-if="currentUserDetail.achievements && currentUserDetail.achievements.length > 0">
              <h3>已获得的成就</h3>
              <el-table :data="currentUserDetail.achievements" style="width: 100%" border>
                <el-table-column prop="achievementId" label="成就ID" width="80"></el-table-column>
                <el-table-column label="成就详情">
                  <template #default="scope">
                    <div class="achievement-info">
                      <div class="achievement-title">{{ getAchievementName(scope.row.achievementId) }}</div>
                      <div class="achievement-desc">{{ scope.row.description || '暂无描述' }}</div>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="完成状态" width="180">
                  <template #default="scope">
                    <div class="achievement-status">
                      <el-progress 
                        :percentage="scope.row.isCompleted ? 100 : Math.floor(scope.row.completionProgress * 100)" 
                        :status="scope.row.isCompleted ? 'success' : ''" 
                        :format="formatProgress"
                        :stroke-width="16"
                      ></el-progress>
                    </div>
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <el-empty v-else description="暂无成就记录"></el-empty>
          </el-tab-pane>
        </el-tabs>
        
        <div class="user-detail-actions">
          <div class="action-left">
            <el-popconfirm
              title="确定要删除该用户吗？"
              confirm-button-text="确定"
              cancel-button-text="取消"
              @confirm="deleteUserHandler(currentUserDetail.id); userDetailVisible = false"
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
            >设为待删除</el-button>
            <el-button 
              v-if="currentUserDetail.status === 'pending_deletion'" 
              type="success" 
              @click="enableUser(currentUserDetail.id)"
            >激活账号</el-button>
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

.custom-pagination {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.08);
  border: 1px solid #ebeef5;
}

.pagination-info {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #dcdfe6;
}

.pagination-total {
  font-weight: 600;
  color: #409EFF;
  font-size: 16px;
}

.highlight {
  color: #409EFF;
  font-weight: bold;
  padding: 0 3px;
}

.danger-item {
  color: #f56c6c;
}

.pagination-page-info {
  font-size: 14px;
  color: #606266;
  display: flex;
  align-items: center;
  gap: 5px;
}

.page-size-select {
  width: 70px;
  margin: 0 5px;
}

.pagination-btns {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
}

.pagination-pager {
  display: flex;
  gap: 5px;
}

.pagination-pager div {
  margin: 0 2px;
}

.jumper-input {
  width: 50px;
  margin: 0 5px;
}

.pagination-jumper {
  display: flex;
  align-items: center;
  margin-left: 15px;
}

.avatar-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.avatar-uploader {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  width: 100px;
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.avatar-uploader:hover {
  border-color: #409EFF;
}

.avatar {
  width: 100px;
  height: 100px;
  display: block;
  object-fit: cover;
}

.avatar-tip {
  font-size: 13px;
  color: #909399;
  margin-top: 5px;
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

.user-detail-actions {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.empty-data {
  padding: 30px 0;
}

/* 技能币和成就相关样式 */
.skill-card {
  margin-bottom: 20px;
}

.skill-card-header {
  font-weight: 500;
}

.skill-balance {
  font-size: 36px;
  font-weight: 600;
  color: #409EFF;
  margin: 10px 0;
}

.skill-stats {
  display: flex;
  gap: 20px;
  margin-top: 10px;
}

.skill-stat-item {
  flex: 1;
  text-align: center;
  padding: 10px;
  border-radius: 4px;
  background-color: #f5f7fa;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 5px;
}

.achievements-section {
  margin-top: 20px;
}

.achievements-section h3 {
  margin-bottom: 15px;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.location-input-group {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.location-cascader {
  width: 100%;
}

.location-detail {
  width: 100%;
  margin-top: 5px;
}

.location-detail .el-input__inner {
  background-color: #f5f7fa;
}

.achievement-status {
  width: 100%;
}

.achievement-reward {
  text-align: center;
}

.reward-value {
  color: #67c23a;
  font-weight: 600;
}

.reward-pending {
  color: #909399;
  font-size: 13px;
}

.achievement-info {
  padding: 8px 0;
}

.achievement-title {
  font-weight: 600;
  font-size: 14px;
  color: #303133;
  margin-bottom: 5px;
}

.achievement-desc {
  font-size: 12px;
  color: #909399;
  line-height: 1.4;
}

.achievement-status {
  padding: 5px 0;
}

.achievement-reward {
  text-align: center;
}
</style> 