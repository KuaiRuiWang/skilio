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
const total = ref(24);
const pageSizes = [8, 16, 24, 32]; // 添加页面大小选项
const searchLoading = ref(false);
const tableLoading = ref(false);

// 多选相关
const multipleSelection = ref<any[]>([]);
const hasSelected = computed(() => multipleSelection.value.length > 0);
const skillTableRef = ref<any>(null);

// 统计数据
const skillStats = reactive({
  totalSkills: 24,
  activeSkills: 16,
  pendingSkills: 8,
  teachSkills: 14,
  learnSkills: 10,
  topCategories: [
    { name: '编程开发', count: 6 },
    { name: '设计创意', count: 5 },
    { name: '商业管理', count: 4 }
  ],
  avgRating: 4.2,
  newSkillsToday: 3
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
const auditDialogType = ref('approve'); // approve 或 reject
const auditId = ref('');
const auditComment = ref('');

// 批量分类选择对话框
const batchCategoryDialogVisible = ref(false);
const selectedCategory = ref('');

// 批量添加标签对话框
const batchTagDialogVisible = ref(false);
const selectedTags = ref([]);

// 价格调整对话框
const priceAdjustDialogVisible = ref(false);
const priceAdjustMode = ref('fixed'); // fixed 或 percentage
const priceAdjustValue = ref(0);

// 数据统计对话框
const statsDialogVisible = ref(false);

// 技能表单数据
const skillForm = reactive({
  id: '',
  title: '',
  cover: 'https://via.placeholder.com/300x180',
  type: 'teach',
  category: '',
  price: 0,
  description: '',
  status: 'pending',
  tags: [],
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
  category: [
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
  ]
};

// 分类列表
const categoryOptions = [
  { label: '编程开发', value: '编程开发' },
  { label: '设计创意', value: '设计创意' },
  { label: '商业管理', value: '商业管理' },
  { label: '语言学习', value: '语言学习' },
  { label: '生活技能', value: '生活技能' },
  { label: '摄影创作', value: '摄影创作' },
  { label: '营销推广', value: '营销推广' },
  { label: '运动健康', value: '运动健康' }
];

// 模拟数据
interface Skill {
  id: string;
  title: string;
  cover: string;
  type: string;
  category: string;
  status: string;
  price: number;
  creator: string;
  createTime: string;
  description: string;
  tags?: string[];
  rating?: number | string;
  reviewCount?: number;
  version?: string;
  isOnline?: boolean;
  enrollmentCount?: number;
  completionRate?: number;
  lastUpdated?: string;
  difficulty?: string;
}

const skillList = reactive<Skill[]>([
  {
    id: '1001',
    title: 'Python数据分析入门',
    cover: 'https://via.placeholder.com/300x180',
    type: 'teach',
    category: '编程开发',
    status: 'approved',
    price: 199,
    creator: '李教授',
    createTime: '2023-03-10',
    description: 'Python数据分析入门课程，从零开始学习Python数据分析。内容包括Python基础、数据处理、数据可视化等。'
  },
  {
    id: '1002',
    title: 'UI设计从零到一',
    cover: 'https://via.placeholder.com/300x180',
    type: 'teach',
    category: '设计创意',
    status: 'pending',
    price: 299,
    creator: '张设计',
    createTime: '2023-03-12',
    description: '从零开始学习UI设计，掌握设计原则、色彩搭配、布局排版、交互设计等核心技能。'
  },
  {
    id: '1003',
    title: '商业分析师实战课程',
    cover: 'https://via.placeholder.com/300x180',
    type: 'learn',
    category: '商业管理',
    status: 'approved',
    price: 399,
    creator: '王商业',
    createTime: '2023-03-05',
    description: '商业分析师实战课程，学习数据分析、市场分析、财务分析等核心技能，助你成为优秀的商业分析师。'
  },
  {
    id: '1004',
    title: '摄影入门技巧精讲',
    cover: 'https://via.placeholder.com/300x180',
    type: 'teach',
    category: '摄影创作',
    status: 'approved',
    price: 99,
    creator: '赵摄影',
    createTime: '2023-02-28',
    description: '摄影入门必修课，讲解构图、光线、曝光、后期处理等核心知识，让你快速掌握摄影技巧。'
  },
  {
    id: '1005',
    title: '市场营销策略',
    cover: 'https://via.placeholder.com/300x180',
    type: 'learn',
    category: '营销推广',
    status: 'pending',
    price: 159,
    creator: '钱营销',
    createTime: '2023-03-15',
    description: '市场营销策略课程，包括市场调研、竞品分析、营销策划、推广执行等内容，全面提升营销能力。'
  },
  {
    id: '1006',
    title: '厨艺进阶课程',
    cover: 'https://via.placeholder.com/300x180',
    type: 'teach',
    category: '生活技能',
    status: 'approved',
    price: 129,
    creator: '孙厨师',
    createTime: '2023-03-08',
    description: '厨艺进阶课程，教你掌握多种烹饪技巧和菜品制作方法，从此告别下厨困扰，享受烹饪乐趣。'
  },
  {
    id: '1007',
    title: '外语口语提升',
    cover: 'https://via.placeholder.com/300x180',
    type: 'learn',
    category: '语言学习',
    status: 'approved',
    price: 189,
    creator: '周老师',
    createTime: '2023-03-01',
    description: '外语口语提升课程，针对性训练发音、语调、流利度，快速提升口语水平，自信应对各种场合。'
  },
  {
    id: '1008',
    title: '健身教练培训',
    cover: 'https://via.placeholder.com/300x180',
    type: 'teach',
    category: '运动健康',
    status: 'pending',
    price: 299,
    creator: '吴健身',
    createTime: '2023-03-14',
    description: '健身教练专业培训课程，学习人体解剖学、运动生理学、训练计划制定等专业知识，成为专业健身教练。'
  }
]);

// 模拟数据 - 扩展现有的技能列表，添加更多属性
skillList.forEach((skill: any) => {
  skill.tags = [];
  skill.rating = (Math.random() * 2 + 3).toFixed(1);
  skill.reviewCount = Math.floor(Math.random() * 100);
  skill.version = '1.0';
  skill.isOnline = true;
  skill.enrollmentCount = Math.floor(Math.random() * 500);
  skill.completionRate = Math.floor(Math.random() * 100);
  skill.lastUpdated = '2023-03-20';
  skill.difficulty = ['beginner', 'intermediate', 'advanced'][Math.floor(Math.random() * 3)];
  
  // 随机添加标签
  if (Math.random() > 0.5) {
    const randomTag = availableTags[Math.floor(Math.random() * availableTags.length)];
    skill.tags.push(randomTag.name);
  }
});

// 处理方法
const loadSkillList = () => {
  // 这里应该通过API加载数据
  ElMessage.success(`加载第${currentPage.value}页，每页${pageSize.value}条数据`);
};

// 查看技能
const viewSkill = (id: string) => {
  const skill = skillList.find(item => item.id === id);
  if (skill) {
    currentSkillDetail.value = skill;
    skillDetailVisible.value = true;
  }
};

// 重置技能表单
const resetSkillForm = () => {
  if (skillFormRef.value) {
    (skillFormRef.value as any).resetFields();
  }
  
  skillForm.id = '';
  skillForm.title = '';
  skillForm.cover = 'https://via.placeholder.com/300x180';
  skillForm.type = 'teach';
  skillForm.category = '';
  skillForm.price = 0;
  skillForm.description = '';
  skillForm.status = 'pending';
  skillForm.tags = [];
};

// 打开编辑技能对话框
const openEditSkillDialog = (skill: any) => {
  resetSkillForm();
  skillFormTitle.value = '编辑技能';
  isEditMode.value = true;

  // 填充表单数据
  Object.keys(skillForm).forEach(key => {
    if (key in skill) {
      (skillForm as any)[key] = skill[key];
    }
  });
  
  skillFormVisible.value = true;
};

// 删除技能
const deleteSkill = (id: string) => {
  ElMessageBox.confirm('此操作将永久删除该技能，是否继续？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = skillList.findIndex(item => item.id === id);
    if (index !== -1) {
      skillList.splice(index, 1);
      ElMessage.success('技能已删除');
    }
  }).catch(() => {
    ElMessage.info('已取消删除');
  });
};

// 打开审核对话框
const openAuditDialog = (id: string, type: string) => {
  auditId.value = id;
  auditDialogType.value = type;
  auditComment.value = '';
  auditDialogVisible.value = true;
};

// 提交审核
const submitAudit = () => {
  const index = skillList.findIndex(item => item.id === auditId.value);
  if (index !== -1) {
    const updatedSkill = { ...skillList[index] };
    
    if (auditDialogType.value === 'approve') {
      updatedSkill.status = 'approved';
      ElMessage.success('技能审核已通过');
    } else {
      updatedSkill.status = 'rejected';
      ElMessage.warning('技能审核已拒绝');
    }
    
    // 更新数组
    skillList[index] = updatedSkill;
  }
  
  auditDialogVisible.value = false;
};

// 处理表格多选
const handleSelectionChange = (selection: any[]) => {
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
  }).then(() => {
    const loadingInstance = ElLoading.service({ target: '.table-card', text: '正在处理...' });
    
    setTimeout(() => {
      multipleSelection.value.forEach(skill => {
        const index = skillList.findIndex(item => item.id === skill.id);
        if (index !== -1 && skillList[index].status !== 'approved') {
          skillList[index] = { ...skillList[index], status: 'approved' };
        }
      });
      
      loadingInstance.close();
      ElMessage.success(`成功审核通过 ${multipleSelection.value.length} 个技能`);
      if (skillTableRef.value) {
        skillTableRef.value.clearSelection();
      }
    }, 800);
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
    auditComment.value = '';
    ElMessageBox.prompt('请输入拒绝理由', '批量拒绝', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputType: 'textarea',
      inputPlaceholder: '请输入拒绝理由'
    }).then(({ value }) => {
      const loadingInstance = ElLoading.service({ target: '.table-card', text: '正在处理...' });
      
      setTimeout(() => {
        multipleSelection.value.forEach(skill => {
          const index = skillList.findIndex(item => item.id === skill.id);
          if (index !== -1 && skillList[index].status !== 'rejected') {
            skillList[index] = { ...skillList[index], status: 'rejected' };
          }
        });
        
        loadingInstance.close();
        ElMessage.success(`成功拒绝 ${multipleSelection.value.length} 个技能`);
        if (skillTableRef.value) {
          skillTableRef.value.clearSelection();
        }
      }, 800);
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
  }).then(() => {
    const loadingInstance = ElLoading.service({ target: '.table-card', text: '正在删除...' });
    
    setTimeout(() => {
      const ids = multipleSelection.value.map(skill => skill.id);
      
      ids.forEach(id => {
        const index = skillList.findIndex(item => item.id === id);
        if (index !== -1) {
          skillList.splice(index, 1);
        }
      });
      
      loadingInstance.close();
      ElMessage.success(`成功删除 ${multipleSelection.value.length} 个技能`);
      multipleSelection.value = [];
      if (skillTableRef.value) {
        skillTableRef.value.clearSelection();
      }
    }, 800);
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
const submitBatchCategory = () => {
  if (!selectedCategory.value) {
    ElMessage.warning('请选择分类');
    return;
  }
  
  const loadingInstance = ElLoading.service({ text: '正在处理...' });
  
  setTimeout(() => {
    multipleSelection.value.forEach(skill => {
      const index = skillList.findIndex(item => item.id === skill.id);
      if (index !== -1) {
        skillList[index] = { ...skillList[index], category: selectedCategory.value };
      }
    });
    
    loadingInstance.close();
    batchCategoryDialogVisible.value = false;
    ElMessage.success(`成功更新 ${multipleSelection.value.length} 个技能的分类`);
  }, 800);
};

// 批量添加标签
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
  
  const loadingInstance = ElLoading.service({ text: '正在处理...' });
  
  setTimeout(() => {
    multipleSelection.value.forEach(skill => {
      const index = skillList.findIndex(item => item.id === skill.id);
      if (index !== -1) {
        // 添加新标签（去重）
        const currentTags = skillList[index].tags || [];
        const newTags = [...new Set([...currentTags, ...selectedTags.value])];
        skillList[index] = { ...skillList[index], tags: newTags };
      }
    });
    
    loadingInstance.close();
    batchTagDialogVisible.value = false;
    ElMessage.success(`成功为 ${multipleSelection.value.length} 个技能添加标签`);
  }, 800);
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
const submitPriceAdjust = () => {
  if (priceAdjustValue.value === 0) {
    ElMessage.warning('请输入调整值');
    return;
  }
  
  const loadingInstance = ElLoading.service({ text: '正在处理...' });
  
  setTimeout(() => {
    multipleSelection.value.forEach(skill => {
      const index = skillList.findIndex(item => item.id === skill.id);
      if (index !== -1) {
        let newPrice;
        if (priceAdjustMode.value === 'fixed') {
          newPrice = priceAdjustValue.value;
        } else {
          // 百分比调整
          newPrice = skillList[index].price * (1 + priceAdjustValue.value / 100);
          newPrice = parseFloat(newPrice.toFixed(2));
        }
        
        // 确保价格不小于0
        newPrice = Math.max(0, newPrice);
        
        skillList[index] = { ...skillList[index], price: newPrice };
      }
    });
    
    loadingInstance.close();
    priceAdjustDialogVisible.value = false;
    ElMessage.success(`成功调整 ${multipleSelection.value.length} 个技能的价格`);
  }, 800);
};

// 打开统计对话框
const openStatsDialog = () => {
  statsDialogVisible.value = true;
};

// 查看技能评论
const viewSkillComments = (id: string) => {
  const skill = skillList.find(item => item.id === id);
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
const getRelatedSkills = (id: string) => {
  relatedSkillsLoading.value = true;
  
  // 模拟加载相关技能
  setTimeout(() => {
    relatedSkillsLoading.value = false;
  }, 800);
};

// 编辑技能
const editSkill = (id: string) => {
  const skill = skillList.find(item => item.id === id);
  if (skill) {
    openEditSkillDialog(skill);
  }
};

// 审核通过技能
const approveSkill = (id: string) => {
  openAuditDialog(id, 'approve');
};

// 拒绝技能
const rejectSkill = (id: string) => {
  openAuditDialog(id, 'reject');
};

// 搜索技能
const searchSkills = () => {
  searchLoading.value = true;
  ElMessage.success('正在搜索技能...');
  
  // 模拟API请求延迟
  setTimeout(() => {
    searchLoading.value = false;
    ElMessage.success('搜索完成');
  }, 800);
};

// 重置搜索
const resetSearch = () => {
  searchQuery.value = '';
  skillType.value = '';
  categoryId.value = '';
  skillStatus.value = '';
  ElMessage.info('已重置搜索条件');
};

// 切换页面大小
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  // 重新加载数据
  loadSkillList();
};

// 页面变化处理
const handleCurrentChange = (page: number) => {
  currentPage.value = page;
  // 重新加载数据
  loadSkillList();
};

// 提交技能表单
const submitSkillForm = async () => {
  if (!skillFormRef.value) return;
  
  await (skillFormRef.value as any).validate((valid: boolean) => {
    if (valid) {
      if (isEditMode.value) {
        // 编辑技能
        const index = skillList.findIndex(item => item.id === skillForm.id);
        if (index !== -1) {
          // 创建一个新对象来更新数组中的对象
          const updatedSkill = { ...skillList[index] };
          
          // 更新属性
          updatedSkill.title = skillForm.title;
          updatedSkill.category = skillForm.category;
          updatedSkill.type = skillForm.type;
          updatedSkill.price = skillForm.price;
          updatedSkill.description = skillForm.description;
          updatedSkill.status = skillForm.status;
          updatedSkill.cover = skillForm.cover;
          updatedSkill.tags = skillForm.tags;
          
          // 更新数组
          skillList[index] = updatedSkill;
          
          ElMessage.success('技能信息已更新');
        }
      } else {
        // 添加技能
        const newSkill = {
          id: `SK${Date.now().toString().slice(-6)}`,
          title: skillForm.title,
          cover: skillForm.cover,
          type: skillForm.type,
          category: skillForm.category,
          status: 'pending',
          price: skillForm.price,
          creator: '当前用户', // 实际应用中使用登录用户信息
          createTime: new Date().toISOString().slice(0, 10),
          description: skillForm.description,
          tags: skillForm.tags,
          rating: 0,
          reviewCount: 0
        };
        
        skillList.push(newSkill);
        ElMessage.success('技能已添加，等待审核');
      }
      
      skillFormVisible.value = false;
    } else {
      ElMessage.error('表单验证失败，请检查输入');
      return false;
    }
  });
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
const handleFileUpload = (options: any) => {
  const file = options.file;
  // 模拟上传过程
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => {
    skillForm.cover = reader.result as string;
    ElMessage.success('封面上传成功');
  };
};

// 模拟获取数据
const fetchData = () => {
  tableLoading.value = true;
  
  setTimeout(() => {
    tableLoading.value = false;
  }, 500);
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
      </div>
      
      <div class="filter-right">
        <div class="search-box">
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
              <el-avatar :size="24" src="https://randomuser.me/api/portraits/men/32.jpg"></el-avatar>
            </div>
            <div class="user-name-small">{{ skill.creator }}</div>
          </div>
          <div class="skill-actions">
            <el-button type="primary" size="small" class="skill-btn" @click="viewSkill(skill.id)">查看</el-button>
            <el-button type="warning" size="small" class="skill-btn" @click="editSkill(skill.id)">编辑</el-button>
            <el-button type="danger" size="small" class="skill-btn" @click="rejectSkill(skill.id)">拒绝</el-button>
            <el-button type="success" size="small" class="skill-btn" @click="approveSkill(skill.id)">通过</el-button>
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
        
        <el-table-column label="操作" width="200" fixed="right">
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
              <el-button
                size="small"
                @click="rejectSkill(row.id)"
                type="danger"
                text
              >
                拒绝
              </el-button>
              <el-button
                size="small"
                @click="approveSkill(row.id)"
                type="success"
                text
              >
                通过
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- 分页 -->
    <div class="pagination">
      <el-pagination
        v-model:currentPage="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="pageSizes"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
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
        
        <el-form-item label="技能分类" prop="category">
          <el-select v-model="skillForm.category" placeholder="请选择技能分类">
            <el-option 
              v-for="option in categoryOptions" 
              :key="option.value" 
              :label="option.label" 
              :value="option.value"
            ></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="技能描述" prop="description">
          <el-input v-model="skillForm.description" type="textarea" :rows="3" placeholder="请详细描述这个技能"></el-input>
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
          <div class="upload-tip">建议尺寸：300x180，支持jpg、png格式</div>
        </el-form-item>
        
        <el-form-item label="审核状态" prop="status" v-if="isEditMode">
          <el-select v-model="skillForm.status" placeholder="请选择审核状态">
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
        </span>
      </template>
    </el-dialog>
    
    <!-- 查看技能详情对话框 -->
    <el-dialog
      v-model="skillDetailVisible"
      title="技能详情"
      width="700px"
      destroy-on-close
    >
      <div v-if="currentSkillDetail" class="skill-detail">
        <div class="skill-detail-header">
          <el-image
            :src="currentSkillDetail.cover"
            fit="cover"
            style="width: 200px; height: 120px; border-radius: 6px;"
          ></el-image>
          <div class="skill-detail-info">
            <h2>{{ currentSkillDetail.title }}</h2>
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
                v-for="tag in currentSkillDetail.tags" 
                :key="tag" 
                size="small"
                class="skill-meta-tag"
              >
                {{ tag }}
              </el-tag>
            </div>
            <div class="skill-detail-price">{{ currentSkillDetail.price }}币</div>
            <div class="skill-detail-creator">创建者：{{ currentSkillDetail.creator }}</div>
            <div class="skill-detail-time">创建时间：{{ currentSkillDetail.createTime }}</div>
          </div>
        </div>
        <el-divider></el-divider>
        <div class="skill-detail-section">
          <h3>技能描述</h3>
          <p>{{ currentSkillDetail.description }}</p>
        </div>
        <el-divider></el-divider>
        <div class="skill-detail-footer">
          <el-button type="primary" @click="editSkill(currentSkillDetail.id)">编辑</el-button>
          <el-button v-if="currentSkillDetail.status === 'pending'" type="success" @click="approveSkill(currentSkillDetail.id)">通过</el-button>
          <el-button v-if="currentSkillDetail.status === 'pending'" type="danger" @click="rejectSkill(currentSkillDetail.id)">拒绝</el-button>
          <el-button @click="skillDetailVisible = false">关闭</el-button>
        </div>
      </div>
    </el-dialog>
    
    <!-- 拒绝技能对话框 -->
    <el-dialog
      v-model="auditDialogVisible"
      :title="auditDialogType === 'approve' ? '审核通过' : '拒绝技能'"
      width="500px"
    >
      <p v-if="auditDialogType === 'reject'">您确定要拒绝此技能吗？拒绝后将通知技能创建者，技能将不会显示在平台上。</p>
      <p v-else>您确定要通过此技能吗？通过后，技能将显示在平台上供用户查看。</p>
      
      <el-form v-if="auditDialogType === 'reject'">
        <el-form-item label="拒绝原因">
          <el-input
            v-model="auditComment"
            type="textarea"
            :rows="3"
            placeholder="请输入拒绝原因（必填）"
          ></el-input>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="auditDialogVisible = false">取消</el-button>
          <el-button 
            :type="auditDialogType === 'approve' ? 'success' : 'danger'"
            @click="submitAudit"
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
  max-width: 350px;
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
.pagination {
  margin-top: 20px;
  display: flex;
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
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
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
</style> 