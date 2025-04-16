import axios from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'
import router from '../router'

// 创建axios实例
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      // 将token添加到header中
      config.headers['token'] = token
      // 保留之前的Authorization header以防需要
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => {
    console.error(error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data

    // 如果响应成功但业务状态码非200，可能是1，因为有些API使用code=1作为成功标志
    if (res.code !== 200 && res.code !== 1) {
      ElMessage({
        message: res.msg || '请求失败',
        type: 'error',
        duration: 5 * 1000
      })

      if (res.code === 401) {
        ElMessageBox.confirm('您的登录已过期，请重新登录', '提示', {
          confirmButtonText: '重新登录',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          localStorage.removeItem('token')
          localStorage.removeItem('userInfo')
          router.push('/login')
        })
      }
      
      return Promise.reject(new Error(res.msg || '请求失败'))
    } else {
      return res
    }
  },
  error => {
    console.error('请求错误：', error)
    let message = '网络错误，请稍后重试'
    
    if (error.response) {
      switch (error.response.status) {
        case 400: message = '请求错误'; break
        case 401: 
          message = '未授权，请重新登录'
          localStorage.removeItem('token')
          localStorage.removeItem('userInfo')
          router.push('/login')
          break
        case 403: message = '拒绝访问'; break
        case 404: message = '请求的资源不存在'; break
        case 500: message = '服务器内部错误'; break
        default: message = `请求失败：${error.response.status}`
      }
    }
    
    ElMessage({
      message,
      type: 'error',
      duration: 5 * 1000
    })
    
    return Promise.reject(error)
  }
)

// 定义技能相关的类型
export interface SkillCourseDTO {
  id?: number | string;
  title?: string;
  course_name?: string; // 对应数据库中的course_name
  cover?: string;
  image_url?: string; // 对应数据库中的image_url
  type: 'teach' | 'learn' | number; // 数据库中type为数字
  categoryId?: number | string;
  category_id?: number | string; // 对应数据库中的category_id
  price?: number;
  skillcoin_price?: number; // 对应数据库中的skillcoin_price
  description?: string;
  status?: 'pending' | 'approved' | 'rejected' | number; // 数据库中status为数字
  userId?: number | string;
  user_id?: number | string; // 对应数据库中的user_id
  isOnline?: boolean;
  location?: string;
}

export interface SkillCourseVO {
  id: number | string;
  title?: string;
  course_name?: string;
  cover?: string;
  image_url?: string;
  type: 'teach' | 'learn' | number;
  category?: string;
  categoryId?: number | string;
  category_id?: number | string;
  creatorId?: number | string;
  user_id?: number | string;
  creator?: string;
  creatorAvatar?: string;
  status: 'pending' | 'approved' | 'rejected' | number;
  price?: number;
  skillcoin_price?: number;
  createTime?: string;
  create_time?: string;
  description?: string;
  view_count?: number;
  tags?: string[];
  rating?: string;
  reviewCount?: number;
}

export interface SkillCoursePageQueryDTO {
  page: number;
  pageSize: number;
  searchQuery?: string;
  skillType?: string;
  categoryId?: number | string;
  skillStatus?: string;
  startDate?: string;
  endDate?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface PageResult<T> {
  records: T[];
  total: number;
  size: number;
  current: number;
  pages: number;
}

export interface CategoryOption {
  id: number | string;
  category_name: string;
  status: number;
  create_time: string;
  update_time: string;
  name?: string; // 为了兼容现有代码，保留name属性
  count?: number; // 为了兼容现有代码，保留count属性
}

export interface SkillStatsVO {
  totalSkills: number;
  activeSkills: number;
  pendingSkills: number;
  teachSkills: number;
  learnSkills: number;
  topCategories: CategoryOption[];
  avgRating: number;
  newSkillsToday: number;
}

export interface SkillBatchOperationDTO {
  ids: string[];
  operationType: 'approve' | 'reject' | 'delete' | 'category' | 'price';
  rejectReason?: string;
  categoryId?: string;
  priceAdjustMode?: 'fixed' | 'percentage';
  priceAdjustValue?: number;
}

export interface ApiResponse<T> {
  code: number;
  data: T;
  msg: string;
}

// 分页查询技能列表
export function getSkillList(data: SkillCoursePageQueryDTO): Promise<ApiResponse<PageResult<SkillCourseVO>>> {
  return service({
    url: '/admin/skill/page',
    method: 'post',
    data
  })
}

// 获取技能详情
export function getSkillDetail(id: number | string): Promise<ApiResponse<SkillCourseVO>> {
  // 确保ID被正确传递，不丢失精度
  const idStr = String(id);
  return service({
    url: `/admin/skill/${idStr}`,
    method: 'get'
  })
}

// 添加技能
export function addSkill(data: SkillCourseDTO): Promise<ApiResponse<boolean>> {
  return service({
    url: '/admin/skill',
    method: 'post',
    data
  })
}

// 更新技能
export function updateSkill(data: SkillCourseDTO): Promise<ApiResponse<boolean>> {
  return service({
    url: '/admin/skill',
    method: 'put',
    data
  })
}

// 删除技能
export function deleteSkill(id: number | string): Promise<ApiResponse<boolean>> {
  const idStr = String(id);
  return service({
    url: `/admin/skill/${idStr}`,
    method: 'delete'
  })
}

// 审核技能
export function auditSkill(id: number | string, status: 'approved' | 'rejected', rejectReason?: string): Promise<ApiResponse<boolean>> {
  // 确保ID是字符串，避免JavaScript大数值精度问题
  const idStr = String(id);
  console.log(`审核API传递的ID: ${idStr}, 类型: ${typeof idStr}`);
  
  return service({
    url: `/admin/skill/audit/${idStr}/${status}`,
    method: 'put',
    params: {
      rejectReason: rejectReason || ''
    }
  })
}

// 批量操作技能
export function batchOperateSkill(data: SkillBatchOperationDTO): Promise<ApiResponse<boolean>> {
  return service({
    url: '/admin/skill/batch',
    method: 'post',
    data
  })
}

// 获取技能统计数据
export function getSkillStats(): Promise<ApiResponse<SkillStatsVO>> {
  return service({
    url: '/admin/skill/stats',
    method: 'get'
  })
}

// 获取所有分类选项
export function getCategories(): Promise<ApiResponse<CategoryOption[]>> {
  console.log('调用getCategories API...');
  
  return service({
    url: '/admin/skill/categories',
    method: 'get'
  }).then((response: any) => {
    console.log('分类API响应:', response);
    
    // 确保ID被转换为字符串，避免精度丢失
    if (response.data && Array.isArray(response.data)) {
      response.data = response.data.map((item: any) => ({
        ...item,
        id: String(item.id)
      }));
    }
    
    return response as ApiResponse<CategoryOption[]>;
  });
} 