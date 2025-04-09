import axios from 'axios';

const request = axios.create({
  baseURL: '/api',
  timeout: 10000
});

// 请求拦截器
request.interceptors.request.use(
  config => {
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

// 处理响应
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

// 分页查询成就列表
export const getAchievementList = (params: {
  page?: number;
  pageSize?: number;
  keyword?: string;
  status?: number | string;
  sort?: string;
}) => {
  // 转换状态参数
  let statusParam = params.status;
  if (statusParam === 'active') {
    statusParam = 1;
  } else if (statusParam === 'inactive') {
    statusParam = 0;
  } else if (statusParam === 'all') {
    statusParam = undefined;
  }

  return request({
    url: '/admin/achievement/page',
    method: 'get',
    params: {
      ...params,
      status: statusParam
    }
  }).then(handleResponse);
};

// 获取成就详情
export const getAchievementById = (id: number | string) => {
  return request({
    url: `/admin/achievement/${id}`,
    method: 'get'
  }).then(handleResponse);
};

// 添加成就
export const addAchievement = (data: {
  name: string;
  iconUrl: string;
  description: string;
  unlockConditions: number;
  skillcoinReward: number;
  status: number;
}) => {
  return request({
    url: '/admin/achievement',
    method: 'post',
    data
  }).then(handleResponse);
};

// 更新成就
export const updateAchievement = (data: {
  id: number | string;
  name: string;
  iconUrl: string;
  description: string;
  unlockConditions: number;
  skillcoinReward: number;
  status: number;
}) => {
  return request({
    url: '/admin/achievement',
    method: 'put',
    data
  }).then(handleResponse);
};

// 删除成就
export const deleteAchievement = (id: number | string) => {
  return request({
    url: `/admin/achievement/${id}`,
    method: 'delete'
  }).then(handleResponse);
}; 