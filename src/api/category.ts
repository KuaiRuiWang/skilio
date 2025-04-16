import axios from 'axios';
import type { AxiosResponse } from 'axios';
import { ElMessage } from 'element-plus';

// 创建axios实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000 // 请求超时时间
});

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 从localStorage获取token
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers['token'] = token;
    }
    return config;
  },
  error => {
    console.error('请求拦截器错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    console.error('API请求错误:', error);
    return Promise.reject(error);
  }
);

// 封装处理响应的函数
const handleResponse = (response: AxiosResponse<any>) => {
  if (!response || !response.data) {
    throw new Error('API响应为空或格式错误');
  }
  
  const res = response.data;
  
  if (res.code === 1 || res.code === 200) {
    return res;
  } else {
    ElMessage.error(res.msg || '未知错误');
    throw new Error(res.msg || '未知错误');
  }
};

// 定义接口类型
export interface CategoryOption {
  id: string; // 确保ID是字符串类型
  name: string;
  status: number;
  createTime?: string;
  updateTime?: string;
  skillCount?: number;
}

export interface CategoryPageQueryDTO {
  page: number;
  pageSize: number;
  name?: string;
  status?: number;
}

export interface CategoryDTO {
  id?: string; // 编辑时需要
  categoryName: string;
  status?: number;
}

export interface ApiResponse<T> {
  code: number;
  data: T;
  msg: string;
}

// 分页查询分类列表
export const getCategoryList = (params: CategoryPageQueryDTO) => {
  return request({
    url: '/admin/category/page',
    method: 'get',
    params
  }).then(handleResponse);
};

// 根据ID获取分类详情
export const getCategoryById = (id: string) => {
  return request({
    url: `/admin/category/${id}`,
    method: 'get'
  }).then(handleResponse);
};

// 获取所有可用分类列表（用于下拉选择）
export const getAllCategories = () => {
  console.log('调用getAllCategories API...');
  
  return request({
    url: '/admin/category/list',
    method: 'get'
  }).then((response: AxiosResponse<any>) => {
    const res = response.data;
    console.log('分类列表API响应:', res);
    
    if (res.code === 1 || res.code === 200) {
      // 确保ID是字符串类型，避免精度丢失
      if (res.data && Array.isArray(res.data)) {
        res.data = res.data.map((item: any) => ({
          ...item,
          id: String(item.id)
        }));
      }
      return res;
    } else {
      ElMessage.error(res.msg || '获取分类列表失败');
      throw new Error(res.msg || '获取分类列表失败');
    }
  });
};

// 添加分类
export const addCategory = (data: CategoryDTO) => {
  return request({
    url: '/admin/category',
    method: 'post',
    data
  }).then(handleResponse);
};

// 更新分类
export const updateCategory = (data: CategoryDTO) => {
  return request({
    url: '/admin/category',
    method: 'put',
    data
  }).then(handleResponse);
};

// 更新分类状态
export const updateCategoryStatus = (id: string, status: number) => {
  return request({
    url: `/admin/category/status/${status}`,
    method: 'post',
    params: { id }
  }).then(handleResponse);
};

// 删除分类
export const deleteCategory = (id: string) => {
  return request({
    url: `/admin/category/${id}`,
    method: 'delete'
  }).then(handleResponse);
}; 