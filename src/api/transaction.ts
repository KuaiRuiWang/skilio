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

// 获取状态名称
function getStatusName(status: string): string {
  switch (status) {
    case 'completed':
    case '已完成':
      return '已完成';
    case 'pending':
    case '进行中':
      return '进行中';
    case 'cancelled':
    case '已取消':
      return '已取消';
    case 'refunded':
    case '已退款':
      return '已退款';
    default:
      return '未知状态';
  }
}

// 交易分页查询
export const getTransactionList = (params: any) => {
  console.log('查询交易列表,原始参数:', params);
  
  // 直接使用传入的参数，避免再次编码
  return request({
    url: '/admin/transaction/page',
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
    
    // 处理返回数据中的字段类型
    if (res.data && res.data.records && res.data.records.length > 0) {
      res.data.records = res.data.records.map((record: any) => {
        // 确保courseType是数字类型
        if (record.courseType !== undefined) {
          record.courseType = Number(record.courseType);
        }
        return record;
      });
      
      // 打印第一条数据的所有字段，检查字段名
      const firstRecord = res.data.records[0];
      console.log('第一条数据字段名:', Object.keys(firstRecord));
      console.log('第一条数据所有值:', JSON.stringify(firstRecord, null, 2));
      console.log('courseType类型:', typeof firstRecord.courseType);
    }
    
    return res;
  });
};

// 查询交易详情
export const getTransactionDetail = (id: string | number) => {
  console.log('查询交易详情,ID:', id);
  return request({
    url: `/admin/transaction/${id}`,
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
    
    // 确保courseType是数字类型
    if (res.data && res.data.courseType !== undefined) {
      res.data.courseType = Number(res.data.courseType);
    }
    
    console.log('交易详情返回数据:', res.data);
    console.log('courseType类型:', typeof res.data.courseType);
    return res;
  });
};

// 更新交易状态
export const updateTransactionStatus = (id: string | number, status: string) => {
  console.log('更新交易状态,ID:', id, ',状态:', status);
  return request({
    url: '/admin/transaction/status',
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

// 导出交易数据
export const exportTransactions = (params: any) => {
  console.log('导出交易数据,原始参数:', params);
  
  // 直接使用传入的参数，避免再次编码
  return request({
    url: '/admin/transaction/export',
    method: 'get',
    params,
    responseType: 'blob'
  });
}; 