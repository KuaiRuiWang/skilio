import axios from 'axios';

// 创建axios实例
const request = axios.create({
  baseURL: 'http://localhost:8080', // 指向后端服务器地址
  timeout: 10000 // 请求超时时间
});

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 从localStorage获取token
    const token = localStorage.getItem('token');
    if (token) {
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
const handleResponse = (response: any) => {
  if (!response || !response.data) {
    throw new Error('API响应为空或格式错误');
  }
  
  const res = response.data;
  
  if (res.code === 1) {
    return res;
  } else {
    throw new Error(res.msg || '未知错误');
  }
};

// 分页查询分类列表
export const getCategoryList = (params: {
  page: number;
  pageSize: number;
  name?: string;
  status?: number;
}) => {
  return request({
    url: '/admin/category/page',
    method: 'get',
    params
  }).then(handleResponse);
};

// 根据ID获取分类详情
export const getCategoryById = (id: number) => {
  return request({
    url: `/admin/category/${id}`,
    method: 'get'
  }).then(handleResponse);
};

// 添加分类
export const addCategory = (data: {
  categoryName: string;
  status: number;
}) => {
  return request({
    url: '/admin/category',
    method: 'post',
    data
  }).then(handleResponse);
};

// 更新分类
export const updateCategory = (data: {
  id: number;
  categoryName: string;
  status: number;
}) => {
  return request({
    url: '/admin/category',
    method: 'put',
    data
  }).then(handleResponse);
};

// 删除分类
export const deleteCategory = (id: number) => {
  return request({
    url: `/admin/category/${id}`,
    method: 'delete'
  }).then(handleResponse);
}; 