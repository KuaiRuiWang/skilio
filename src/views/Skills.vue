<script setup lang="ts">
// 技能管理页面
import { ref, reactive, computed, onMounted } from 'vue';
import { 
  Plus, 
  Search, 
  Refresh, 
  Upload, 
  Download,
  Edit,
  Delete,
  View,
  More,
  List,
  Menu,
  ArrowDown,
  Star,
  ChatLineRound,
  Filter,
  Setting,
  Connection,
  Bell,
  Document,
  CircleCheck,
  CircleClose,
  Location,
  Promotion,
  DataAnalysis
} from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';
import { 
  getSkillList, 
  getSkillDetail, 
  addSkill, 
  updateSkill, 
  deleteSkill, 
  auditSkill, 
  batchOperateSkill, 
  getSkillStats, 
  getCategories,
  type SkillCourseDTO,
  type SkillCourseVO,
  type SkillCoursePageQueryDTO,
  type CategoryOption,
  type SkillBatchOperationDTO
} from '../api/skill';

// 搜索和筛选
const searchQuery = ref('');
const skillType = ref('');
const categoryId = ref('');
const skillStatus = ref('');
const viewMode = ref('grid');
const advancedFilters = ref(false);
const dateRange = ref([]);
const priceRange = ref([0, 1000]);
const minRating = ref(0);
const hasTag = ref('');

// 页面控制
const currentPage = ref(1);
const pageSize = ref(8);
const total = ref(0);
const pageSizes = [8, 16, 24, 32]; // 添加页面大小选项
const searchLoading = ref(false);
const tableLoading = ref(false);

// 多选相关
const multipleSelection = ref<SkillCourseVO[]>([]);
const hasSelected = computed(() => multipleSelection.value.length > 0);
const skillTableRef = ref<any>(null);

// 统计数据
const skillStats = reactive({
  totalSkills: 0,
  activeSkills: 0,
  pendingSkills: 0,
  teachSkills: 0,
  learnSkills: 0,
  topCategories: [],
  avgRating: 0,
  newSkillsToday: 0
});

// 技能标签
const availableTags = reactive([
  { name: '热门', color: '#ff4500' },
  { name: '推荐', color: '#1989fa' },
  { name: '新手友好', color: '#67c23a' },
  { name: '高级', color: '#8e44ad' },
  { name: '畅销', color: '#e6a23c' },
  { name: '促销', color: '#f56c6c' }
]);

// 技能表单对话框
const skillFormVisible = ref(false);
const skillFormTitle = ref('添加技能');
const isEditMode = ref(false);
const skillFormRef = ref(null);
const formLoading = ref(false);

// 技能详情对话框
const skillDetailVisible = ref(false);
const currentSkillDetail = ref<any>(null);
const activeTabName = ref('info');
const commentLoading = ref(false);
const relatedSkillsLoading = ref(false);

// 评论列表对话框
const commentsDialogVisible = ref(false);
const currentSkillComments = ref<any[]>([]);
const commentPage = ref(1);
const commentPageSize = ref(5);
const commentTotal = ref(0);

// 审核对话框
const auditDialogVisible = ref(false);
const auditDialogType = ref<'approve' | 'reject'>('approve'); // approve 或 reject
const auditId = ref<number>(0);
const auditComment = ref('');

// 批量分类选择对话框
const batchCategoryDialogVisible = ref(false);
const selectedCategory = ref('');

// 批量添加标签对话框
const batchTagDialogVisible = ref(false);
const selectedTags = ref([]);

// 价格调整对话框
const priceAdjustDialogVisible = ref(false);
const priceAdjustMode = ref<'fixed' | 'percentage'>('fixed'); // fixed 或 percentage
const priceAdjustValue = ref(0);

// 数据统计对话框
const statsDialogVisible = ref(false);

// 分类列表相关类型
interface LocalCategoryOption {
  label: string;
  value: string; // 更改为字符串类型
}

// 分类列表
const categoryOptions = ref<LocalCategoryOption[]>([]);

// 技能列表数据
const skillList = ref<SkillCourseVO[]>([]);

// 技能表单数据
const skillForm = reactive({
  id: undefined as number | string | undefined,
  title: '',
  cover: 'https://via.placeholder.com/300x180',
  type: 'teach' as 'teach' | 'learn',
  categoryId: undefined as string | number | undefined, // 兼容类型
  price: 0,
  description: '',
  status: 'pending' as 'pending' | 'approved' | 'rejected',
  tags: [] as string[],
  videoUrl: '',
  difficulty: 'beginner',
  prerequisite: '',
  objectives: '',
  targetAudience: '',
  version: '1.0',
  location: '',
  isOnline: true
});

// 技能表单验证规则
const skillFormRules = {
  title: [
    { required: true, message: '请输入技能标题', trigger: 'blur' },
    { min: 2, max: 50, message: '标题长度应为2-50个字符', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择技能分类', trigger: 'change' }
  ],
  type: [
    { required: true, message: '请选择技能类型', trigger: 'change' }
  ],
  price: [
    { required: true, message: '请输入价格', trigger: 'blur' },
    { type: 'number', message: '价格必须为数字', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入技能描述', trigger: 'blur' },
    { min: 10, max: 500, message: '描述长度应为10-500个字符', trigger: 'blur' }
  ],
  cover: [
    { 
      validator: (rule: any, value: string, callback: Function) => {
        if (value === 'https://via.placeholder.com/300x180') {
          callback(new Error('请上传技能封面图片'));
        } else {
          callback();
        }
      }, 
      trigger: 'change' 
    }
  ]
};

// 处理方法
const loadSkillList = async () => {
  try {
    tableLoading.value = true;
    
    // 构建查询参数
    const queryParams: SkillCoursePageQueryDTO = {
      page: currentPage.value,
      pageSize: pageSize.value,
      searchQuery: searchQuery.value,
      skillType: skillType.value,
      categoryId: categoryId.value ? String(categoryId.value) : undefined, // 确保转换为字符串
      skillStatus: skillStatus.value,
      startDate: dateRange.value && dateRange.value.length > 0 ? dateRange.value[0] : undefined,
      endDate: dateRange.value && dateRange.value.length > 0 ? dateRange.value[1] : undefined,
      minPrice: priceRange.value[0],
      maxPrice: priceRange.value[1]
    };
    
    console.log('发送查询参数:', JSON.stringify(queryParams));
    
    const res = await getSkillList(queryParams);
    console.log('技能列表API响应:', JSON.stringify(res));
    
    // 同时支持code=200和code=1的返回值
    if (res.code === 200 || res.code === 1) {
      console.log('响应数据结构:', Object.keys(res.data));
      console.log('records数据类型:', Array.isArray(res.data.records) ? 'Array' : typeof res.data.records);
      console.log('records数据内容:', JSON.stringify(res.data.records));
      
      skillList.value = res.data.records;
      total.value = res.data.total;
    } else {
      ElMessage.error(res.msg || '查询失败');
    }
  } catch (error) {
    console.error('加载技能列表失败', error);
    ElMessage.error('加载数据失败，请稍后重试');
  } finally {
    tableLoading.value = false;
  }
};

// 查看技能详情
const viewSkill = async (id: number | string) => {
  try {
    // 确保ID是字符串，避免精度问题
    const idStr = String(id);
    console.log(`查看技能详情，ID: ${idStr}`);
    
    const res = await getSkillDetail(idStr);
    if (res.code === 200 || res.code === 1) {
      currentSkillDetail.value = res.data;
    skillDetailVisible.value = true;
    } else {
      ElMessage.error(res.msg || '获取详情失败');
    }
  } catch (error) {
    console.error('获取技能详情失败', error);
    ElMessage.error('获取详情失败，请稍后重试');
  }
};

// 重置技能表单
const resetSkillForm = () => {
  if (skillFormRef.value) {
    (skillFormRef.value as any).resetFields();
  }
  
  skillForm.id = undefined;
  skillForm.title = '';
  skillForm.cover = 'https://via.placeholder.com/300x180';
  skillForm.type = 'teach';
  skillForm.categoryId = undefined; // 使用undefined而不是null
  skillForm.price = 0;
  skillForm.description = '';
  skillForm.status = 'pending';
  skillForm.tags = [];
};

// 打开新增技能对话框
const openAddSkillDialog = () => {
  resetSkillForm();
  skillFormTitle.value = '添加技能';
  isEditMode.value = false;
  skillFormVisible.value = true;
};

// 打开编辑技能对话框
const openEditSkillDialog = async (id: number | string) => {
  try {
  resetSkillForm();
  skillFormTitle.value = '编辑技能';
  isEditMode.value = true;
    
    // 确保ID是字符串，避免精度问题
    const idStr = String(id);
    console.log(`开始获取技能详情: ID=${idStr}`);
    
    const res = await getSkillDetail(idStr);
    console.log('技能详情响应:', res);
    
    if (res.code === 200 || res.code === 1) {
      const skillData = res.data;
      console.log('获取到的技能数据:', skillData);

  // 填充表单数据
      skillForm.id = skillData.id ? String(skillData.id) : undefined;
      skillForm.title = skillData.title || skillData.course_name || '';
      skillForm.cover = skillData.cover || skillData.image_url || 'https://via.placeholder.com/300x180';
      // 处理type类型转换
      if (typeof skillData.type === 'number') {
        skillForm.type = skillData.type === 0 ? 'learn' : 'teach';
      } else {
        skillForm.type = skillData.type as 'teach' | 'learn';
      }
      
      // 确保分类ID作为字符串保存，避免精度丢失
      if (skillData.categoryId) {
        skillForm.categoryId = String(skillData.categoryId);
      } else if (skillData.category_id) {
        skillForm.categoryId = String(skillData.category_id);
      } else {
        skillForm.categoryId = undefined; // 使用undefined而不是null
      }
      
      console.log('设置的分类ID:', skillForm.categoryId, typeof skillForm.categoryId);
      
      // 检查分类ID是否存在于当前分类选项中
      const categoryExists = categoryOptions.value.some(option => String(option.value) === String(skillForm.categoryId));
      if (!categoryExists && skillForm.categoryId !== undefined) {
        console.warn(`分类ID ${skillForm.categoryId} 在当前选项中不存在`);
      }
      
      skillForm.price = skillData.price || Number(skillData.skillcoin_price) || 0;
      skillForm.description = skillData.description || '';
      // 处理status类型转换
      if (typeof skillData.status === 'number') {
        skillForm.status = skillData.status === 0 ? 'pending' : (skillData.status === 1 ? 'approved' : 'rejected');
      } else {
        skillForm.status = skillData.status as 'pending' | 'approved' | 'rejected';
      }
      
      console.log('填充表单后的数据:', skillForm);
  skillFormVisible.value = true;
    } else {
      ElMessage.error(res.msg || '获取技能信息失败');
    }
  } catch (error) {
    console.error('获取技能信息失败', error);
    ElMessage.error('获取技能信息失败，请稍后重试');
  }
};

// 删除技能
const deleteSkillHandler = (id: number | string) => {
  const idStr = String(id);
  ElMessageBox.confirm('此操作将永久删除该技能，是否继续？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await deleteSkill(idStr);
      if (res.code === 200 || res.code === 1) {
        ElMessage.success('删除成功');
        loadSkillList(); // 重新加载数据
      } else {
        ElMessage.error(res.msg || '删除失败');
      }
    } catch (error) {
      console.error('删除技能失败', error);
      ElMessage.error('删除失败，请稍后重试');
    }
  }).catch(() => {
    ElMessage.info('已取消删除');
  });
};

// 打开审核对话框
const openAuditDialog = (id: number, type: 'approve' | 'reject') => {
  auditId.value = id;
  auditDialogType.value = type;
  auditComment.value = '';
  auditDialogVisible.value = true;
};

// 提交审核
const submitAudit = async () => {
  try {
    const idStr = String(auditId.value);
    const status = auditDialogType.value === 'approve' ? 'approved' : 'rejected';
    const rejectReason = auditDialogType.value === 'reject' ? auditComment.value : '';
    
    if (auditDialogType.value === 'reject' && !rejectReason) {
      ElMessage.warning('请输入拒绝理由');
      return;
    }
    
    console.log(`提交审核：ID=${idStr}, status=${status}, reason=${rejectReason}`);
    
    const loadingInstance = ElLoading.service({
      text: '处理中...',
      background: 'rgba(0, 0, 0, 0.7)'
    });
    
    try {
      // 直接使用审核API
      const res = await auditSkill(idStr, status, rejectReason);
      console.log('审核API响应:', res);
      
      if (res.code === 200 || res.code === 1) {
        ElMessage.success(`技能审核${status === 'approved' ? '通过' : '拒绝'}成功`);
  auditDialogVisible.value = false;
        loadSkillList(); // 重新加载数据
      } else {
        ElMessage.error(res.msg || '审核失败');
      }
    } finally {
      loadingInstance.close();
    }
  } catch (error) {
    console.error('审核提交异常:', error);
    ElMessage.error('审核操作失败，请稍后重试');
  }
};

// 处理表格多选
const handleSelectionChange = (selection: SkillCourseVO[]) => {
  multipleSelection.value = selection;
};

// 批量操作相关方法
const batchApproveSkills = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请至少选择一个技能');
    return;
  }
  
  ElMessageBox.confirm(`确定要批量通过这 ${multipleSelection.value.length} 个技能的审核吗？`, '批量审核', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
    const loadingInstance = ElLoading.service({ target: '.table-card', text: '正在处理...' });
    
      const ids = multipleSelection.value.map(item => String(item.id)); // 确保id为字符串类型
      const res = await batchOperateSkill({
        ids: ids,
        operationType: 'approve'
      });
      
      loadingInstance.close();
      
      if (res.code === 200 || res.code === 1) {
      ElMessage.success(`成功审核通过 ${multipleSelection.value.length} 个技能`);
        loadSkillList(); // 重新加载数据
      if (skillTableRef.value) {
        skillTableRef.value.clearSelection();
      }
      } else {
        ElMessage.error(res.msg || '批量操作失败');
      }
    } catch (error) {
      console.error('批量审核通过失败', error);
      ElMessage.error('批量操作失败，请稍后重试');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 批量拒绝
const batchRejectSkills = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请至少选择一个技能');
    return;
  }
  
  ElMessageBox.confirm(`确定要批量拒绝这 ${multipleSelection.value.length} 个技能的审核吗？`, '批量拒绝', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessageBox.prompt('请输入拒绝理由', '批量拒绝', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputType: 'textarea',
      inputPlaceholder: '请输入拒绝理由'
    }).then(async ({ value }) => {
      try {
      const loadingInstance = ElLoading.service({ target: '.table-card', text: '正在处理...' });
      
        const ids = multipleSelection.value.map(item => String(item.id)); // 确保id为字符串类型
        const res = await batchOperateSkill({
          ids: ids,
          operationType: 'reject',
          rejectReason: value
        });
        
        loadingInstance.close();
        
        if (res.code === 200 || res.code === 1) {
        ElMessage.success(`成功拒绝 ${multipleSelection.value.length} 个技能`);
          loadSkillList(); // 重新加载数据
        if (skillTableRef.value) {
          skillTableRef.value.clearSelection();
        }
        } else {
          ElMessage.error(res.msg || '批量操作失败');
        }
      } catch (error) {
        console.error('批量拒绝失败', error);
        ElMessage.error('批量操作失败，请稍后重试');
      }
    }).catch(() => {
      ElMessage.info('已取消操作');
    });
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 批量删除
const batchDeleteSkills = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请至少选择一个技能');
    return;
  }
  
  ElMessageBox.confirm(`此操作将永久删除选中的 ${multipleSelection.value.length} 个技能，是否继续？`, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
    const loadingInstance = ElLoading.service({ target: '.table-card', text: '正在删除...' });
    
      const ids = multipleSelection.value.map(item => String(item.id)); // 确保id为字符串类型
      const res = await batchOperateSkill({
        ids: ids,
        operationType: 'delete'
      });
      
      loadingInstance.close();
      
      if (res.code === 200 || res.code === 1) {
      ElMessage.success(`成功删除 ${multipleSelection.value.length} 个技能`);
        loadSkillList(); // 重新加载数据
      if (skillTableRef.value) {
        skillTableRef.value.clearSelection();
      }
      } else {
        ElMessage.error(res.msg || '批量删除失败');
      }
    } catch (error) {
      console.error('批量删除失败', error);
      ElMessage.error('批量操作失败，请稍后重试');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 批量设置分类
const openBatchCategoryDialog = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请至少选择一个技能');
    return;
  }
  
  selectedCategory.value = '';
  batchCategoryDialogVisible.value = true;
};

// 提交批量分类
const submitBatchCategory = async () => {
  if (!selectedCategory.value) {
    ElMessage.warning('请选择分类');
    return;
  }
  
  try {
  const loadingInstance = ElLoading.service({ text: '正在处理...' });
  
    const ids = multipleSelection.value.map(item => String(item.id)); // 确保id为字符串类型
    const batchData: SkillBatchOperationDTO = {
      ids: ids,
      operationType: 'category',
      categoryId: String(selectedCategory.value)
    };
    
    const res = await batchOperateSkill(batchData);
    
    loadingInstance.close();
    
    if (res.code === 200 || res.code === 1) {
    ElMessage.success(`成功更新 ${multipleSelection.value.length} 个技能的分类`);
      loadSkillList(); // 重新加载数据
      batchCategoryDialogVisible.value = false;
    } else {
      ElMessage.error(res.msg || '批量设置分类失败');
    }
  } catch (error) {
    console.error('批量设置分类失败', error);
    ElMessage.error('批量操作失败，请稍后重试');
  }
};

// 批量添加标签 (标签功能需要后端支持)
const openBatchTagDialog = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请至少选择一个技能');
    return;
  }
  
  selectedTags.value = [];
  batchTagDialogVisible.value = true;
};

// 提交批量标签
const submitBatchTags = () => {
  if (selectedTags.value.length === 0) {
    ElMessage.warning('请至少选择一个标签');
    return;
  }
  
  // TODO: 实现标签API
  
    ElMessage.success(`成功为 ${multipleSelection.value.length} 个技能添加标签`);
  batchTagDialogVisible.value = false;
};

// 批量价格调整
const openPriceAdjustDialog = () => {
  if (multipleSelection.value.length === 0) {
    ElMessage.warning('请至少选择一个技能');
    return;
  }
  
  priceAdjustMode.value = 'fixed';
  priceAdjustValue.value = 0;
  priceAdjustDialogVisible.value = true;
};

// 提交价格调整
const submitPriceAdjust = async () => {
  if (priceAdjustValue.value === 0) {
    ElMessage.warning('请输入调整值');
    return;
  }
  
  try {
  const loadingInstance = ElLoading.service({ text: '正在处理...' });
  
    const ids = multipleSelection.value.map(item => String(item.id)); // 确保id为字符串类型
    const batchData: SkillBatchOperationDTO = {
      ids: ids,
      operationType: 'price',
      priceAdjustMode: priceAdjustMode.value,
      priceAdjustValue: priceAdjustValue.value
    };
    
    const res = await batchOperateSkill(batchData);
    
    loadingInstance.close();
    
    if (res.code === 200 || res.code === 1) {
    ElMessage.success(`成功调整 ${multipleSelection.value.length} 个技能的价格`);
      loadSkillList(); // 重新加载数据
      priceAdjustDialogVisible.value = false;
    } else {
      ElMessage.error(res.msg || '批量调整价格失败');
    }
  } catch (error) {
    console.error('批量调整价格失败', error);
    ElMessage.error('批量操作失败，请稍后重试');
  }
};

// 打开统计对话框
const openStatsDialog = async () => {
  try {
    const res = await getSkillStats();
    if (res.code === 200 || res.code === 1) {
      Object.assign(skillStats, res.data);
  statsDialogVisible.value = true;
    } else {
      ElMessage.error(res.msg || '获取统计数据失败');
    }
  } catch (error) {
    console.error('获取统计数据失败', error);
    ElMessage.error('获取统计数据失败，请稍后重试');
  }
};

// 查看技能评论
const viewSkillComments = (id: number) => {
  const skill = skillList.value.find(item => item.id === id);
  if (!skill) return;
  
  commentLoading.value = true;
  commentsDialogVisible.value = true;
  
  // 模拟加载评论数据
  setTimeout(() => {
    // 随机生成一些评论数据
    const comments = [];
    const commentCount = Math.floor(Math.random() * 10) + 5;
    
    for (let i = 0; i < commentCount; i++) {
      comments.push({
        id: `comment-${i + 1}`,
        userName: `用户${i + 1}`,
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        content: `这是对技能"${skill.title}"的评论内容，包含了用户的体验和建议。`,
        rating: Math.floor(Math.random() * 5) + 1,
        createdAt: '2023-03-20 14:30:22',
        replyCount: Math.floor(Math.random() * 3),
        likes: Math.floor(Math.random() * 10)
      });
    }
    
    currentSkillComments.value = comments;
    commentTotal.value = commentCount;
    commentLoading.value = false;
  }, 800);
};

// 获取相关技能
const getRelatedSkills = (id: number) => {
  relatedSkillsLoading.value = true;
  
  // 模拟加载相关技能
  setTimeout(() => {
    relatedSkillsLoading.value = false;
  }, 800);
};

// 编辑技能
const editSkill = (id: number | string) => {
  openEditSkillDialog(id);
};

// 审核通过技能
const approveSkill = (id: number | string) => {
  const idStr = String(id);
  console.log(`通过技能，ID: ${idStr}`);
  ElMessageBox.confirm('确认要通过此技能的审核吗？', '审核确认', {
    confirmButtonText: '确认通过',
    cancelButtonText: '取消',
    type: 'success'
  }).then(async () => {
    try {
      const loadingInstance = ElLoading.service({
        text: '审核处理中...',
        background: 'rgba(0, 0, 0, 0.7)'
      });
      
      try {
        // 直接使用审核API
        const res = await auditSkill(idStr, 'approved');
        if (res.code === 200 || res.code === 1) {
          ElMessage.success('技能审核已通过');
          loadSkillList(); // 重新加载数据
          
          // 关闭相关对话框
          skillDetailVisible.value = false;
        } else {
          ElMessage.error(res.msg || '审核失败');
        }
      } finally {
        loadingInstance.close();
      }
    } catch (error) {
      console.error('审核通过操作失败:', error);
      ElMessage.error('操作失败，请稍后重试');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 拒绝技能
const rejectSkill = (id: number | string) => {
  const idStr = String(id);
  console.log(`打开拒绝确认对话框，ID: ${idStr}`);
  
  ElMessageBox.prompt('请输入拒绝理由', '拒绝技能', {
    confirmButtonText: '确认拒绝',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入拒绝理由(必填)',
    type: 'warning',
    inputValidator: (value) => {
      return !!value.trim() || '拒绝理由不能为空';
    },
    inputErrorMessage: '拒绝理由不能为空'
  }).then(async ({ value: rejectReason }) => {
    try {
      const loadingInstance = ElLoading.service({
        text: '审核处理中...',
        background: 'rgba(0, 0, 0, 0.7)'
      });
      
      try {
        // 直接使用审核API
        const res = await auditSkill(idStr, 'rejected', rejectReason);
        if (res.code === 200 || res.code === 1) {
          ElMessage.success('技能已拒绝审核');
          loadSkillList(); // 重新加载数据
          
          // 关闭相关对话框
          skillDetailVisible.value = false;
        } else {
          ElMessage.error(res.msg || '审核拒绝失败');
        }
      } finally {
        loadingInstance.close();
      }
    } catch (error) {
      console.error('审核拒绝操作失败:', error);
      ElMessage.error('操作失败，请稍后重试');
    }
  }).catch(() => {
    ElMessage.info('已取消操作');
  });
};

// 搜索技能
const searchSkills = () => {
  currentPage.value = 1;
  loadSkillList();
};

// 重置搜索条件
const resetSearch = () => {
  searchQuery.value = '';
  skillType.value = '';
  skillStatus.value = '';
  categoryId.value = '';
  dateRange.value = [];
  priceRange.value = [0, 1000];
  currentPage.value = 1;
  loadSkillList();
};

// 切换页面大小
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  loadSkillList();
};

// 页面变化处理
const handleCurrentChange = (page: number) => {
  currentPage.value = page;
  loadSkillList();
};

// 提交技能表单
const submitSkillForm = async () => {
  if (!skillFormRef.value) return;
  
  try {
    console.log('验证表单...');
    await (skillFormRef.value as any).validate(async (valid: boolean) => {
    if (valid) {
        formLoading.value = true;
        console.log('表单验证通过');
        
        // 验证封面图片是否是有效的URL（不是placeholder）
        if (skillForm.cover === 'https://via.placeholder.com/300x180') {
          ElMessage.warning('请上传技能封面图片');
          formLoading.value = false;
          return;
        }
        
        // 构建提交数据
        const submitData: SkillCourseDTO = {
          id: skillForm.id ? String(skillForm.id) : undefined, // 确保ID是字符串
          title: skillForm.title,
          cover: skillForm.cover,
          type: skillForm.type,
          categoryId: skillForm.categoryId ? String(skillForm.categoryId) : undefined, // 确保分类ID是字符串
          price: skillForm.price,
          description: skillForm.description,
          status: skillForm.status
        };
        
        console.log('提交数据:', submitData);
        
        if (isEditMode.value) {
          // 编辑技能
          if (!submitData.id) {
            ElMessage.error('技能ID不能为空');
            formLoading.value = false;
            return;
          }
          
          // 获取当前状态和原来的状态
          const currentStatus = submitData.status;
          let needStatusUpdate = false;
          
          // 如果状态改为已通过或已拒绝，需单独处理状态
          if (typeof currentStatus === 'string' && (currentStatus === 'approved' || currentStatus === 'rejected')) {
            needStatusUpdate = true;
          }
          
          // 先更新技能基本信息
          console.log(`调用updateSkill API: ID=${submitData.id}`);
          const updateRes = await updateSkill(submitData);
          console.log('updateSkill API响应:', updateRes);
          
          if (updateRes.code === 200 || updateRes.code === 1) {
            // 如果需要，再单独更新状态
            if (needStatusUpdate) {
              console.log(`调用auditSkill API: ID=${submitData.id}, status=${currentStatus}`);
              const auditRes = await auditSkill(submitData.id, currentStatus as 'approved' | 'rejected');
              console.log('auditSkill API响应:', auditRes);
              
              if (auditRes.code !== 200 && auditRes.code !== 1) {
                ElMessage.warning(`技能信息已更新，但状态更新失败: ${auditRes.msg || '未知错误'}`);
              }
            }
            
            ElMessage.success('技能信息已更新');
      skillFormVisible.value = false;
            loadSkillList(); // 重新加载数据
    } else {
            ElMessage.error(updateRes.msg || '更新失败');
          }
        } else {
          // 添加技能
          console.log('调用addSkill API');
          const res = await addSkill(submitData);
          console.log('addSkill API响应:', res);
          
          if (res.code === 200 || res.code === 1) {
            ElMessage.success('技能已添加，等待审核');
            skillFormVisible.value = false;
            loadSkillList(); // 重新加载数据
          } else {
            ElMessage.error(res.msg || '添加失败');
          }
        }
      } else {
        console.log('表单验证失败');
      ElMessage.error('表单验证失败，请检查输入');
      return false;
    }
  });
  } catch (error) {
    console.error('提交技能表单失败', error);
    ElMessage.error('操作失败，请稍后重试');
  } finally {
    formLoading.value = false;
  }
};

// 处理文件上传前验证
const beforeAvatarUpload = (file: File) => {
  const isJPG = file.type === 'image/jpeg';
  const isPNG = file.type === 'image/png';
  const isLt2M = file.size / 1024 / 1024 < 2;

  if (!isJPG && !isPNG) {
    ElMessage.error('封面图片只能是 JPG 或 PNG 格式!');
    return false;
  }
  
  if (!isLt2M) {
    ElMessage.error('封面图片大小不能超过 2MB!');
    return false;
  }
  
  return isJPG || isPNG && isLt2M;
};

// 处理文件上传
const handleFileUpload = async (options: any) => {
  try {
    const { file } = options;
    const formData = new FormData();
    formData.append('file', file);
    
    const token = localStorage.getItem('token');
    if (!token) {
      ElMessage.error('未登录或token已过期');
      return;
    }
    
    // 显示上传进度
    const loadingInstance = ElLoading.service({
      text: '封面上传中...',
      background: 'rgba(0, 0, 0, 0.7)'
    });
    
    try {
      // 调用后端的图片上传接口
      const response = await fetch('/api/common/upload/image', {
        method: 'POST',
        headers: {
          'token': token
        },
        body: formData
      });
      
      if (!response.ok) {
        throw new Error(`上传失败: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('图片上传响应:', result);
      
      if (result.code === 1 || result.code === 200) {
        // 更新表单的封面图URL
        skillForm.cover = result.data;
    ElMessage.success('封面上传成功');
      } else {
        throw new Error(result.msg || '上传失败');
      }
    } catch (error: any) {
      console.error('上传图片失败:', error);
      ElMessage.error(`上传失败: ${error.message}`);
    } finally {
      loadingInstance.close();
    }
  } catch (error: any) {
    console.error('处理文件上传过程中出错:', error);
    ElMessage.error('上传过程中出错');
  }
};

// 加载分类选项
const loadCategories = async () => {
  try {
    console.log('开始加载分类选项...');
    const res = await getCategories();
    console.log('分类数据API响应:', res);
    
    if (res.code === 200 || res.code === 1) {
      if (Array.isArray(res.data)) {
        console.log('分类数据是数组，长度:', res.data.length);
        categoryOptions.value = res.data.map((category: CategoryOption) => {
          console.log('处理分类:', category);
          
          // 确保id是字符串类型，避免JSON传输中的精度丢失
          const categoryId = String(category.id);
          
          return {
            label: category.name || category.category_name || '未命名分类',
            value: categoryId
          };
        });
        console.log('处理后的分类选项:', categoryOptions.value);
      } else {
        console.error('分类数据不是数组:', res.data);
        ElMessage.warning('分类数据格式异常');
      }
    } else {
      console.error('获取分类失败:', res.msg);
      ElMessage.warning('获取分类选项失败: ' + res.msg);
    }
  } catch (error) {
    console.error('加载分类选项失败', error);
    ElMessage.warning('无法加载分类选项，请刷新页面重试');
  }
};

// 预览图片
const previewImage = () => {
  if (skillForm.cover) {
    const h = ElMessageBox.alert(
      `<div style="text-align: center;"><img src="${skillForm.cover}" style="max-width: 100%; max-height: 400px;" /></div>`,
      '封面预览',
      {
        dangerouslyUseHTMLString: true,
        confirmButtonText: '关闭',
        center: true,
        callback: () => {
          ElMessage({
            type: 'info',
            message: '预览已关闭'
          });
        }
      }
    );
  }
};

// 移除封面图片
const removeCover = () => {
  ElMessageBox.confirm('确定要移除当前封面图片吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    skillForm.cover = 'https://via.placeholder.com/300x180';
    ElMessage.success('封面图片已移除');
  }).catch(() => {
    ElMessage.info('已取消移除操作');
  });
};

// 页面加载时初始化
onMounted(async () => {
  try {
    // 检查登录状态
    const token = localStorage.getItem('token');
    console.log('当前token:', token);
    
    if (!token) {
      ElMessage.error('您尚未登录或登录已过期，请重新登录');
      // 可以在这里添加跳转到登录页面的逻辑
      return;
    }
    
    console.log('开始加载数据...');
    
    // 加载分类选项
    await loadCategories();
    console.log('分类选项加载完成');
    
    // 加载技能列表
    await loadSkillList();
    console.log('技能列表加载完成');
  } catch (error) {
    console.error('初始化失败:', error);
    ElMessage.error('页面初始化失败，请尝试刷新页面');
  }
});

// 通过updateSkill接口更新技能状态
const updateSkillStatus = async (id: number | string, status: 'pending' | 'approved' | 'rejected', rejectReason?: string) => {
  try {
    if (!id) {
      ElMessage.error('技能ID不能为空');
      return false;
    }
    
    // 确保ID是字符串，以避免JavaScript的数值精度问题
    const idStr = String(id);
    
    console.log(`准备更新技能状态：ID=${idStr}, status=${status}`);
    
    const loadingInstance = ElLoading.service({
      text: '处理中...',
      background: 'rgba(0, 0, 0, 0.7)'
    });
    
    try {
      if (status === 'approved' || status === 'rejected') {
        // 直接使用审核API处理通过或拒绝
        console.log(`调用auditSkill API: ID=${idStr}, status=${status}, rejectReason=${rejectReason || ''}`);
        const res = await auditSkill(idStr, status, rejectReason);
        console.log('审核API响应:', res);
        
        if (res.code === 200 || res.code === 1) {
          ElMessage.success(`技能状态已更新为${status === 'approved' ? '已通过' : '已拒绝'}`);
          
          // 刷新列表
          loadSkillList();
          
          // 关闭相关对话框
          skillFormVisible.value = false;
          skillDetailVisible.value = false;
          auditDialogVisible.value = false;
          
          return true;
        } else {
          console.error('审核失败:', res.msg);
          ElMessage.error(res.msg || '审核失败');
          return false;
        }
      } else {
        // 对于待审核状态，仍然使用更新API
        // 首先获取技能详情
        const detailRes = await getSkillDetail(idStr);
        console.log('获取到的技能详情:', detailRes);
        
        if (!detailRes || !detailRes.data) {
          console.error('获取技能详情失败，无法找到ID为', idStr, '的技能');
          ElMessage.error('获取技能信息失败，该技能可能不存在');
          return false;
        }
        
        if (detailRes.code !== 200 && detailRes.code !== 1) {
          ElMessage.error(detailRes.msg || '获取技能信息失败');
          return false;
        }
        
        const skillData = detailRes.data;
        
        // 构建更新数据
        const updateData: SkillCourseDTO = {
          id: skillData.id,
          title: skillData.title || skillData.course_name || '',
          cover: skillData.cover || skillData.image_url || '',
          type: skillData.type,
          categoryId: skillData.categoryId || skillData.category_id,
          price: skillData.price || Number(skillData.skillcoin_price) || 0,
          description: skillData.description || '',
          status: 0 // 待审核状态为0
        };
        
        console.log('提交的更新数据:', updateData);
        
        // 调用更新接口
        const updateRes = await updateSkill(updateData);
        console.log('更新接口响应:', updateRes);
        
        if (updateRes.code === 200 || updateRes.code === 1) {
          ElMessage.success('技能状态已更新为待审核');
          
          // 刷新列表
          loadSkillList();
          
          // 关闭相关对话框
          skillFormVisible.value = false;
          skillDetailVisible.value = false;
          auditDialogVisible.value = false;
          
          return true;
        } else {
          console.error('更新失败:', updateRes.msg);
          ElMessage.error(updateRes.msg || '更新状态失败');
          return false;
        }
      }
    } catch (error) {
      console.error('更新状态时出错:', error);
      ElMessage.error('更新状态失败，请稍后重试');
      return false;
    } finally {
      loadingInstance.close();
    }
  } catch (error) {
    console.error('更新状态异常:', error);
    ElMessage.error('更新状态失败，请稍后重试');
    return false;
  }
};

// 格式化显示字段名称
const formatFieldName = (key: string | number) => {
  const keyStr = String(key);
  const nameMap: Record<string, string> = {
    id: '技能ID',
    title: '技能名称',
    course_name: '技能名称',
    cover: '封面链接',
    image_url: '封面链接',
    type: '技能类型',
    category: '分类名称',
    categoryId: '分类ID',
    category_id: '分类ID',
    creatorId: '创建者ID',
    user_id: '创建者ID',
    creator: '创建者',
    creatorAvatar: '创建者头像',
    avatar_url: '创建者头像',
    status: '状态',
    price: '价格',
    skillcoin_price: '价格',
    createTime: '创建时间',
    create_time_str: '创建时间',
    description: '描述',
    viewCount: '浏览量',
    view_count: '浏览量',
    rating: '评分',
    reviewCount: '评论数',
    review_count: '评论数',
    rejectReason: '拒绝原因'
  };
  
  return nameMap[keyStr] || keyStr;
};

// 格式化显示字段值
const formatFieldValue = (key: string | number, value: any) => {
  if (value === null || value === undefined) return '无';
  
  const keyStr = String(key);
  
  if (keyStr === 'type') {
    if (value === 'teach' || value === 1) return '我能教';
    if (value === 'learn' || value === 0) return '想学习';
    return String(value);
  }
  
  if (keyStr === 'status') {
    if (value === 'approved' || value === 1) return '已通过';
    if (value === 'pending' || value === 0) return '待审核';
    if (value === 'rejected' || value === 2) return '已拒绝';
    return String(value);
  }
  
  if (['price', 'skillcoin_price'].includes(keyStr)) {
    return `${value}币`;
  }
  
  // 对于大数值ID(如categoryId, id等)，直接返回字符串形式，避免精度丢失
  if (['id', 'categoryId', 'category_id', 'creatorId', 'user_id'].includes(keyStr)) {
    return String(value);
  }
  
  if (keyStr.includes('time') && (typeof value === 'string')) {
    return value;
  }
  
  return String(value);
};

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(total.value / pageSize.value);
});
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <div class="page-title">技能管理</div>
      <div class="top-actions">
        <!-- 删除按钮 -->
      </div>
    </div>
    
    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="filter-left">
        <div class="filter-item">
          <div class="filter-label">技能类型:</div>
          <el-select v-model="skillType" placeholder="全部" class="filter-select">
            <el-option label="全部" value=""></el-option>
            <el-option label="我能教" value="teach"></el-option>
            <el-option label="想学习" value="learn"></el-option>
          </el-select>
        </div>
        
        <div class="filter-item">
          <div class="filter-label">审核状态:</div>
          <el-select v-model="skillStatus" placeholder="全部" class="filter-select">
            <el-option label="全部" value=""></el-option>
            <el-option label="待审核" value="pending"></el-option>
            <el-option label="已通过" value="approved"></el-option>
            <el-option label="已拒绝" value="rejected"></el-option>
          </el-select>
        </div>
        
        <div class="filter-item">
          <div class="filter-label">分类:</div>
          <el-select v-model="categoryId" placeholder="全部分类" class="filter-select">
            <el-option label="全部分类" value=""></el-option>
            <el-option 
              v-for="option in categoryOptions" 
              :key="option.value" 
              :label="option.label" 
              :value="option.value"
            ></el-option>
          </el-select>
        </div>

        <div class="filter-item">
          <el-button type="primary" @click="searchSkills" :icon="Search">搜索</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </div>
      </div>
      
      <div class="filter-right" style="flex: 1; padding-left: 20px;">
        <div class="search-box" style="max-width: none; width: 100%;">
          <el-input 
            placeholder="搜索技能名称、描述或用户" 
            v-model="searchQuery" 
            clearable
            @keyup.enter="searchSkills"
            class="search-input"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
        </div>
      </div>
    </div>
    
    <!-- 技能卡片网格 -->
    <div v-if="viewMode === 'grid'" class="skills-grid">
      <div v-for="skill in skillList" :key="skill.id" class="skill-card">
        <div class="skill-image">
          <img :src="skill.cover" :alt="skill.title">
          <div class="skill-type" :class="{ 'type-teach': skill.type === 'teach', 'type-learn': skill.type === 'learn' }">
            {{ skill.type === 'teach' ? '我能教' : '想学习' }}
          </div>
          <div class="skill-status" :class="{
            'status-pending': skill.status === 'pending',
            'status-approved': skill.status === 'approved',
            'status-rejected': skill.status === 'rejected'
          }">
            {{ skill.status === 'pending' ? '待审核' : (skill.status === 'approved' ? '已通过' : '已拒绝') }}
          </div>
        </div>
        <div class="skill-content">
          <div class="skill-title">{{ skill.title }}</div>
          <div class="skill-description">{{ skill.description }}</div>
          <div class="skill-meta">
            <div class="skill-price">{{ skill.price }}币</div>
            <div class="skill-date">{{ skill.createTime }}</div>
          </div>
          <div class="skill-user">
            <div class="user-avatar-small">
              <el-avatar :size="24" :src="skill.creatorAvatar || 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'"></el-avatar>
            </div>
            <div class="user-name-small">{{ skill.creator }}</div>
          </div>
          <div class="skill-actions">
            <el-button type="primary" size="small" class="skill-btn" @click="viewSkill(skill.id)">查看</el-button>
            <el-button type="warning" size="small" class="skill-btn" @click="editSkill(skill.id)">编辑</el-button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 列表视图 - 当 viewMode === 'list' -->
    <div v-else>
      <el-table
        ref="skillTableRef"
        v-loading="tableLoading"
        :data="skillList"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column label="技能名称" min-width="220">
          <template #default="{ row }">
            <div class="skill-info">
              <el-image 
                :src="row.cover" 
                :alt="row.title"
                style="width: 60px; height: 40px; margin-right: 10px"
                fit="cover"
              />
              <div class="skill-info-content">
                <div class="skill-title-text">{{ row.title }}</div>
                <div class="skill-categories">
                  <el-tag size="small" effect="plain">{{ row.category }}</el-tag>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column label="技能类型" width="100">
          <template #default="{ row }">
            <el-tag 
              :type="row.type === 'teach' ? 'primary' : 'success'"
              effect="plain"
              size="small"
            >
              {{ row.type === 'teach' ? '我能教' : '想学习' }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag 
              :type="row.status === 'approved' ? 'success' : (row.status === 'pending' ? 'warning' : 'danger')"
              effect="light"
              size="small"
            >
              {{ row.status === 'approved' ? '已通过' : (row.status === 'pending' ? '待审核' : '已拒绝') }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column label="价格" width="100" prop="price">
          <template #default="{ row }">
            <span class="price-text">{{ row.price }}币</span>
          </template>
        </el-table-column>
        
        <el-table-column label="创建者" width="120" prop="creator" />
        
        <el-table-column label="创建时间" width="120" prop="createTime" />
        
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <div class="skill-actions-table">
              <el-button
                size="small"
                @click="viewSkill(row.id)"
                type="primary"
                text
              >
                查看
              </el-button>
              <el-button
                size="small"
                @click="editSkill(row.id)"
                type="warning"
                text
              >
                编辑
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- 简单的自定义分页，独立于Element Plus -->
    <div class="custom-pagination">
      <div class="pagination-info">
        当前第 {{ currentPage }} 页，每页 {{ pageSize }} 条，共 {{ total }} 条记录
      </div>
      <div class="pagination-buttons">
        <button class="page-btn" :disabled="currentPage <= 1" @click="handleCurrentChange(currentPage - 1)">上一页</button>
        
        <!-- 动态生成页码按钮 -->
        <template v-for="i in totalPages">
          <!-- 显示前2页、后2页、当前页及其相邻的页 -->
          <button 
            v-if="i <= 2 || i > totalPages - 2 || (i >= currentPage - 1 && i <= currentPage + 1)"
            class="page-btn" 
            :class="{ 'active': currentPage === i }"
            @click="handleCurrentChange(i)"
            :key="'page-' + i"
          >
            {{ i }}
          </button>
          
          <!-- 省略号 -->
          <span 
            v-else-if="(i === 3 && currentPage > 4) || (i === totalPages - 2 && currentPage < totalPages - 3)" 
            class="page-ellipsis"
            :key="'ellipsis-' + i"
          >...</span>
        </template>
        
        <button class="page-btn" :disabled="currentPage >= totalPages" @click="handleCurrentChange(currentPage + 1)">下一页</button>
      </div>
      
      <div class="page-size-selector">
        <span>每页显示：</span>
        <select v-model="pageSize" @change="handleSizeChange(pageSize)">
          <option :value="8">8条</option>
          <option :value="16">16条</option>
          <option :value="24">24条</option>
          <option :value="32">32条</option>
        </select>
      </div>
    </div>
    
    <!-- 技能表单对话框 -->
    <el-dialog
      v-model="skillFormVisible"
      :title="skillFormTitle"
      width="700px"
      destroy-on-close
    >
      <el-form
        ref="skillFormRef"
        :model="skillForm"
        :rules="skillFormRules"
        label-width="100px"
        class="skill-form"
        v-loading="formLoading"
      >
        <el-form-item label="技能类型" prop="type">
          <el-select v-model="skillForm.type" placeholder="请选择技能类型">
            <el-option label="我能教" value="teach"></el-option>
            <el-option label="想学习" value="learn"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="技能名称" prop="title">
          <el-input v-model="skillForm.title" placeholder="请输入技能名称"></el-input>
        </el-form-item>
        
        <el-form-item label="技能分类" prop="categoryId">
          <el-select v-model="skillForm.categoryId" placeholder="请选择技能分类" filterable>
            <el-option 
              v-for="option in categoryOptions" 
              :key="option.value" 
              :label="option.label" 
              :value="option.value"
            ></el-option>
          </el-select>
          <div class="category-tip" v-if="categoryOptions.length === 0">
            <el-alert
              title="没有可用的分类选项"
              type="warning"
              :closable="false"
              show-icon
            >
              <template #default>
                可能是系统尚未创建分类或加载失败
              </template>
            </el-alert>
          </div>
        </el-form-item>
        
        <el-form-item label="技能描述" prop="description">
          <el-input v-model="skillForm.description" type="textarea" rows="4" placeholder="请输入技能描述"></el-input>
        </el-form-item>
        
        <el-form-item label="技能价格" prop="price">
          <el-input-number v-model="skillForm.price" :min="0" :precision="0" :step="10" placeholder="总价格(币)"></el-input-number>
        </el-form-item>
        
        <el-form-item label="技能图片" prop="cover">
          <el-upload
            class="avatar-uploader"
            action="#"
            :show-file-list="false"
            :before-upload="beforeAvatarUpload"
            :http-request="handleFileUpload"
          >
            <img v-if="skillForm.cover" :src="skillForm.cover" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
          <div class="upload-tip">建议尺寸：300x180，支持jpg、png格式，大小不超过2MB</div>
          <div v-if="skillForm.cover" class="preview-actions">
            <el-button size="small" type="primary" @click="previewImage">预览</el-button>
            <el-button size="small" type="danger" @click="removeCover">移除</el-button>
          </div>
        </el-form-item>
        
        <el-form-item label="技能状态" prop="status">
          <el-select v-model="skillForm.status" placeholder="请选择技能状态">
            <el-option label="待审核" value="pending"></el-option>
            <el-option label="已通过" value="approved"></el-option>
            <el-option label="已拒绝" value="rejected"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="skillFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitSkillForm" :loading="formLoading">保存</el-button>
          <template v-if="isEditMode">
            <el-button type="success" @click="updateSkillStatus(String(skillForm.id), 'approved')">通过审核</el-button>
            <el-button type="danger" @click="rejectSkill(String(skillForm.id))">拒绝审核</el-button>
          </template>
        </span>
      </template>
    </el-dialog>
    
    <!-- 查看技能详情对话框 -->
    <el-dialog
      v-model="skillDetailVisible"
      title="技能详情"
      width="800px"
      destroy-on-close
    >
      <div v-if="currentSkillDetail" class="skill-detail">
        <div class="skill-detail-header">
          <el-image
            :src="currentSkillDetail.cover || currentSkillDetail.image_url"
            fit="cover"
            style="width: 280px; height: 180px; border-radius: 6px;"
          ></el-image>
          <div class="skill-detail-info">
            <h2>{{ currentSkillDetail.title || currentSkillDetail.course_name }}</h2>
            <div class="skill-meta-tags">
              <el-tag 
                :type="currentSkillDetail.type === 'teach' ? 'primary' : 'success'"
                effect="plain"
                size="small"
                class="skill-meta-tag"
              >
                {{ currentSkillDetail.type === 'teach' ? '我能教' : '想学习' }}
              </el-tag>
              <el-tag 
                :type="currentSkillDetail.status === 'approved' ? 'success' : (currentSkillDetail.status === 'pending' ? 'warning' : 'danger')"
                effect="light"
                size="small"
                class="skill-meta-tag"
              >
                {{ currentSkillDetail.status === 'approved' ? '已通过' : (currentSkillDetail.status === 'pending' ? '待审核' : '已拒绝') }}
              </el-tag>
              <el-tag 
                v-if="currentSkillDetail.category"
                size="small"
                class="skill-meta-tag"
                effect="plain"
              >
                {{ currentSkillDetail.category }}
              </el-tag>
              <el-tag 
                v-for="tag in currentSkillDetail.tags" 
                :key="tag" 
                size="small"
                class="skill-meta-tag"
              >
                {{ tag }}
              </el-tag>
            </div>
            <div class="skill-detail-price">
              <span class="price-label">价格：</span>
              <span class="price-value">{{ currentSkillDetail.price || currentSkillDetail.skillcoin_price }}币</span>
            </div>
            <div class="skill-detail-creator">
              <span class="detail-label">创建者：</span>
              <span>{{ currentSkillDetail.creator }}</span>
              <span v-if="currentSkillDetail.creatorId || currentSkillDetail.user_id" class="detail-id">
                (ID: {{ currentSkillDetail.creatorId || currentSkillDetail.user_id }})
              </span>
            </div>
            <div class="skill-detail-time">
              <span class="detail-label">创建时间：</span>
              <span>{{ currentSkillDetail.createTime || currentSkillDetail.create_time_str }}</span>
            </div>
            <div v-if="currentSkillDetail.viewCount || currentSkillDetail.view_count" class="skill-detail-views">
              <span class="detail-label">浏览次数：</span>
              <span>{{ currentSkillDetail.viewCount || currentSkillDetail.view_count }}</span>
            </div>
            <div v-if="currentSkillDetail.rating" class="skill-detail-rating">
              <span class="detail-label">评分：</span>
              <el-rate
                :model-value="Number(currentSkillDetail.rating)"
                disabled
                show-score
                text-color="#ff9900"
                score-template="{value}"
              />
            </div>
          </div>
        </div>
        <el-divider></el-divider>
        <div class="skill-detail-tabs">
          <el-tabs v-model="activeTabName">
            <el-tab-pane label="基本信息" name="info">
        <div class="skill-detail-section">
          <h3>技能描述</h3>
                <p class="detail-description">{{ currentSkillDetail.description }}</p>
              </div>
              <div class="skill-detail-grid">
                <div class="detail-item">
                  <span class="detail-item-label">技能ID：</span>
                  <span class="detail-item-value">{{ currentSkillDetail.id }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-item-label">类型：</span>
                  <span class="detail-item-value">{{ currentSkillDetail.type === 'teach' ? '我能教' : '想学习' }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-item-label">分类ID：</span>
                  <span class="detail-item-value">{{ currentSkillDetail.categoryId || currentSkillDetail.category_id }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-item-label">分类名称：</span>
                  <span class="detail-item-value">{{ currentSkillDetail.category || '未分类' }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-item-label">审核状态：</span>
                  <span class="detail-item-value">
                    {{ currentSkillDetail.status === 'approved' ? '已通过' : 
                       (currentSkillDetail.status === 'pending' ? '待审核' : '已拒绝') }}
                  </span>
                </div>
                <div v-if="currentSkillDetail.rejectReason" class="detail-item detail-item-full">
                  <span class="detail-item-label">拒绝原因：</span>
                  <span class="detail-item-value reject-reason">{{ currentSkillDetail.rejectReason }}</span>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="更多属性" name="attributes">
              <div class="skill-detail-grid">
                <div v-for="(value, key) in currentSkillDetail" :key="key" class="detail-item">
                  <span class="detail-item-label">{{ formatFieldName(key) }}：</span>
                  <span class="detail-item-value">{{ formatFieldValue(key, value) }}</span>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
        <el-divider></el-divider>
        <div class="skill-detail-footer">
          <el-button type="primary" @click="editSkill(currentSkillDetail.id)">编辑</el-button>
          <el-button 
            v-if="currentSkillDetail.status === 'pending'" 
            type="success" 
            @click="updateSkillStatus(String(currentSkillDetail.id), 'approved')"
          >
            通过审核
          </el-button>
          <el-button 
            v-if="currentSkillDetail.status === 'pending'" 
            type="danger" 
            @click="rejectSkill(String(currentSkillDetail.id))"
          >
            拒绝审核
          </el-button>
          <el-button type="info" @click="skillDetailVisible = false">关闭</el-button>
        </div>
      </div>
    </el-dialog>
    
    <!-- 拒绝技能对话框 -->
    <el-dialog
      v-model="auditDialogVisible"
      :title="auditDialogType === 'approve' ? '审核通过' : '拒绝技能'"
      width="500px"
    >
      <p v-if="auditDialogType === 'reject'">您确定要拒绝此技能吗？拒绝后将通知技能创建者，请提供拒绝原因。</p>
      <p v-else>您确定要通过此技能吗？通过后，技能将显示在平台上供用户查看。</p>
      
      <el-form v-if="auditDialogType === 'reject'">
        <el-form-item label="拒绝原因" required>
          <el-input
            v-model="auditComment"
            type="textarea"
            :rows="3"
            placeholder="请输入拒绝原因（必填）"
            maxlength="200"
            show-word-limit
          ></el-input>
          <div class="reject-reason-tip">请提供明确的拒绝原因，以便技能创建者理解并改进</div>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="auditDialogVisible = false">取消</el-button>
          <el-button 
            :type="auditDialogType === 'approve' ? 'success' : 'danger'"
            @click="submitAudit"
            :disabled="auditDialogType === 'reject' && !auditComment"
          >
            {{ auditDialogType === 'approve' ? '确认通过' : '确认拒绝' }}
          </el-button>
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
}

.top-actions {
  display: flex;
  gap: 10px;
}

.btn-outline {
  background-color: transparent;
  color: #4a6bff;
  border: 1px solid #4a6bff;
}

.btn-outline:hover {
  background-color: #f0f3ff;
}

/* 筛选栏 */
.filter-bar {
  background-color: white;
  border-radius: 8px;
  padding: 15px 20px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.filter-left {
  display: flex;
  gap: 20px;
}

.filter-item {
  display: flex;
  align-items: center;
}

.filter-label {
  margin-right: 8px;
  font-size: 14px;
  color: #666;
}

.filter-select {
  width: 120px;
}

.search-box {
  width: 100%;
  max-width: 600px;  /* 将原来的500px修改为600px */
}

.search-input {
  width: 100%;
}

.search-input :deep(.el-input__wrapper) {
  box-shadow: 0 0 0 1px #dcdfe6 inset;
}

.search-input :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px var(--el-color-primary) inset;
}

.search-input :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px var(--el-color-primary) inset;
}

/* 技能卡片网格 */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.skill-card {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.skill-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.skill-image {
  height: 180px;
  position: relative;
}

.skill-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.skill-type {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.type-teach {
  background-color: #e3f2fd;
  color: #4a6bff;
}

.type-learn {
  background-color: #e8f5e9;
  color: #28a745;
}

.skill-status {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status-pending {
  background-color: #fff8e1;
  color: #ffc107;
}

.status-approved {
  background-color: #e8f5e9;
  color: #28a745;
}

.status-rejected {
  background-color: #ffebee;
  color: #dc3545;
}

.skill-content {
  padding: 15px;
  display: flex;
  flex-direction: column;
  height: calc(100% - 180px);
}

.skill-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

.skill-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  flex-grow: 1;
}

.skill-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 14px;
}

.skill-price {
  color: #ff6b4a;
  font-weight: 500;
}

.skill-date {
  color: #999;
}

.skill-user {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.user-name-small {
  font-size: 14px;
  color: #666;
  margin-left: 8px;
}

.skill-actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-top: 12px;
}

.skill-btn {
  padding: 5px 0;
  font-size: 12px;
  height: 28px;
  line-height: 1;
  border-radius: 4px;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.skill-btn.el-button--primary {
  background-color: #409eff;
  border-color: #409eff;
  color: white;
}

.skill-btn.el-button--warning {
  background-color: #e6a23c;
  border-color: #e6a23c;
  color: white;
}

.skill-btn.el-button--danger {
  background-color: #f56c6c;
  border-color: #f56c6c;
  color: white;
}

.skill-btn.el-button--success {
  background-color: #67c23a;
  border-color: #67c23a;
  color: white;
}

/* 消除按钮之间的margin */
.skill-actions .skill-btn {
  margin: 0;
}

/* 确保容器在小尺寸屏幕上能够正确换行 */
@media (max-width: 370px) {
  .skill-actions {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, auto);
  }
}

/* 分页样式 */
.pagination-container {
  margin-top: 20px;
  margin-bottom: 30px;
  padding: 15px;
  background-color: #fff;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12);
}

.el-pagination {
  justify-content: center;
}

/* 表单样式 */
.skill-form {
  margin-top: 20px;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
  line-height: 178px;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
  object-fit: cover;
}

.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
}

.preview-actions {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

/* 技能详情样式 */
.skill-detail {
  padding: 0 20px;
}

.skill-detail-header {
  display: flex;
  gap: 20px;
}

.skill-detail-info {
  flex: 1;
}

.skill-meta-tags {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-detail-price {
  margin-top: 12px;
  font-size: 18px;
  color: #ff6b4a;
  font-weight: 500;
}

.skill-detail-creator, .skill-detail-time {
  margin-top: 8px;
  font-size: 14px;
  color: #666;
}

.skill-detail-section {
  margin: 15px 0;
}

.skill-detail-section h3 {
  margin-bottom: 10px;
  font-size: 16px;
}

.skill-detail-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

/* 表格样式 */
.skill-info {
  display: flex;
  align-items: center;
}

.skill-info-content {
  display: flex;
  flex-direction: column;
}

.skill-title-text {
  font-weight: 500;
  margin-bottom: 5px;
}

.skill-categories {
  display: flex;
  gap: 5px;
}

.price-text {
  color: #ff6b4a;
  font-weight: 500;
}

/* 为底部表格中的操作按钮也应用相同的样式 */
.skill-actions-table {
  display: flex;
  gap: 6px;
}

.skill-actions-table .el-button {
  flex: 1;
  min-width: 42px;
}

/* 表格中的文本型按钮样式也要保持一致 */
.el-table .el-button--text {
  padding: 4px 8px;
  border-radius: 4px;
}

.el-table .el-button--text.el-button--primary {
  color: #409eff;
}

.el-table .el-button--text.el-button--warning {
  color: #e6a23c;
}

.el-table .el-button--text.el-button--danger {
  color: #f56c6c;
}

.el-table .el-button--text.el-button--success {
  color: #67c23a;
}

.reject-reason-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
  line-height: 1.5;
}

/* 页面底部操作栏 */
.page-footer {
  margin-top: 20px;
}

.batch-actions {
  margin-bottom: 15px;
  display: flex;
  align-items: center;
}

.selected-count {
  margin-left: 15px;
  color: #409EFF;
  font-weight: 500;
}

/* 自定义分页样式 */
.custom-pagination {
  margin: 20px 0 30px;
  padding: 15px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.pagination-info {
  margin-bottom: 15px;
  font-size: 14px;
  color: #606266;
}

.pagination-buttons {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 15px;
}

.page-btn {
  min-width: 32px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid #dcdfe6;
  background-color: #fff;
  color: #606266;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  transition: all 0.2s;
}

.page-btn:hover {
  color: #409eff;
  border-color: #c6e2ff;
}

.page-btn.active {
  color: #fff;
  background-color: #409eff;
  border-color: #409eff;
}

.page-btn:disabled {
  color: #c0c4cc;
  cursor: not-allowed;
  background-color: #f7f7f7;
}

.page-ellipsis {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  height: 32px;
  min-width: 24px;
  color: #606266;
}

.page-size-selector {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #606266;
}

.page-size-selector select {
  height: 32px;
  padding: 0 8px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background-color: #fff;
  color: #606266;
  font-size: 13px;
  cursor: pointer;
}
</style> 