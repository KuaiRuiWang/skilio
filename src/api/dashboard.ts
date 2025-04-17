import axios from 'axios';

// 创建axios实例
const request = axios.create({
  baseURL: '/api', // 根据实际情况配置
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
    // 不做任何处理,直接返回原始响应,让各API函数自己处理
    return response;
  },
  error => {
    console.error('API请求错误:', error);
    return Promise.reject(error);
  }
);

// 获取仪表盘统计数据
export const getDashboardStatistics = () => {
  return request({
    url: '/admin/dashboard/statistics',
    method: 'get'
  }).then((response) => {
    if (!response || !response.data) {
      throw new Error('API响应格式错误');
    }
    
    const res = response.data;
    
    if (res.code !== 1) {
      throw new Error(res.msg || '未知错误');
    }
    
    return res.data;
  });
};

// 获取用户增长趋势数据
export const getUserGrowthData = (period: string = 'month') => {
  return request({
    url: '/admin/dashboard/user-growth',
    method: 'get',
    params: { period }
  }).then((response) => {
    if (!response || !response.data) {
      throw new Error('API响应格式错误');
    }
    
    const res = response.data;
    
    if (res.code !== 1) {
      throw new Error(res.msg || '未知错误');
    }
    
    return res.data;
  });
};

// 获取技能分类分布数据
export const getCategoryDistribution = () => {
  return request({
    url: '/admin/dashboard/category-distribution',
    method: 'get'
  }).then((response) => {
    if (!response || !response.data) {
      throw new Error('API响应格式错误');
    }
    
    const res = response.data;
    
    if (res.code !== 1) {
      throw new Error(res.msg || '未知错误');
    }
    
    return res.data;
  });
};

// 获取最近活动列表
export const getRecentActivities = (limit: number = 10) => {
  return request({
    url: '/admin/dashboard/recent-activities',
    method: 'get',
    params: { limit }
  }).then((response) => {
    if (!response || !response.data) {
      throw new Error('API响应格式错误');
    }
    
    const res = response.data;
    
    if (res.code !== 1) {
      throw new Error(res.msg || '未知错误');
    }
    
    return res.data;
  });
}; 