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

// 分页查询交易记录
export const getTransactionList = (params: any) => {
  console.log('查询交易列表,原始参数:', params);
  
  return request({
    url: '/admin/finance/page',
    method: 'get',
    params
  }).then((response) => {
    console.log('交易列表原始响应:', response);
    
    if (!response || !response.data) {
      console.error('API响应格式错误');
      throw new Error('API响应格式错误');
    }
    
    const res = response.data;
    
    // 检查返回码
    if (res.code !== 1) {
      console.error('API响应错误码:', res);
      throw new Error(res.msg || '未知错误');
    }
    
    return res;
  });
};

// 查询交易详情
export const getTransactionDetail = (id: string | number) => {
  console.log('查询交易详情,ID:', id);
  return request({
    url: `/admin/finance/${id}`,
    method: 'get'
  }).then((response) => {
    console.log('交易详情原始响应:', response);
    
    if (!response || !response.data) {
      console.error('API响应格式错误');
      throw new Error('API响应格式错误');
    }
    
    const res = response.data;
    
    // 检查返回码
    if (res.code !== 1) {
      console.error('API响应错误码:', res);
      throw new Error(res.msg || '未知错误');
    }
    
    console.log('交易详情返回数据:', res.data);
    return res;
  });
};

// 更新交易状态
export const updateTransactionStatus = (id: string | number, status: string) => {
  console.log('更新交易状态,ID:', id, ',状态:', status);
  return request({
    url: '/admin/finance/status',
    method: 'post',
    params: { id, status }
  }).then((response) => {
    console.log('更新交易状态原始响应:', response);
    
    if (!response || !response.data) {
      console.error('API响应格式错误');
      throw new Error('API响应格式错误');
    }
    
    const res = response.data;
    
    // 检查返回码
    if (res.code !== 1) {
      console.error('API响应错误码:', res);
      throw new Error(res.msg || '未知错误');
    }
    
    return res;
  });
};

// 获取财务统计数据
export const getFinanceStatistics = () => {
  console.log('获取财务统计数据');
  return request({
    url: '/admin/finance/statistics',
    method: 'get'
  }).then((response) => {
    console.log('财务统计原始响应:', response);
    
    if (!response || !response.data) {
      console.error('API响应格式错误');
      throw new Error('API响应格式错误');
    }
    
    const res = response.data;
    
    // 检查返回码
    if (res.code !== 1) {
      console.error('API响应错误码:', res);
      throw new Error(res.msg || '未知错误');
    }
    
    // 确保返回的数据都有默认值
    const data = res.data || {};
    data.monthlyIncome = data.monthlyIncome || 0;
    data.monthlyWithdrawal = data.monthlyWithdrawal || 0;
    data.monthlyRecharge = data.monthlyRecharge || 0;
    data.pendingWithdrawals = data.pendingWithdrawals || 0;
    
    console.log('财务统计处理后数据:', data);
    return res;
  });
}; 