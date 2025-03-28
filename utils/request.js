// utils/request.js
import config from '@/config/index.js'

//const baseURL = 'https://117.68.10.96:38350/wxUser'; 

//const baseURL = getApp().globalData.baseUrl; 

// 创建请求函数，支持业务请求和公共请求
const createRequest = (isBusinessRequest = true) => (options) => {
  // 从本地存储中获取 token
  const token = uni.getStorageSync('token');

  // 设置默认请求头
  const header = {
    'wx_token': token,
    'Content-Type': 'application/json', // 根据实际情况调整 Content-Type
    ...options.header, // 允许外部传入自定义 header
  };

  // 构建完整URL
  const baseUrl = config.baseUrl;
  let url;
  
  // 检查URL是否已经包含/wxUser前缀，避免重复添加
  if(isBusinessRequest === true && !options.url.startsWith('/wxUser')){
    // 只有在业务请求且URL不以/wxUser开头时才添加前缀
    url = baseUrl + '/wxUser' + options.url;
  } else {
    // 对于公共请求或已经包含/wxUser前缀的URL，直接使用
    url = baseUrl + options.url;
  }
  
  // 处理URL参数
  if (options.params) {
    const queryString = Object.keys(options.params)
      .filter(key => options.params[key] !== undefined)
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(options.params[key])}`)
      .join('&');
    
    if (queryString) {
      url += (url.includes('?') ? '&' : '?') + queryString;
    }
    
    console.log('完整请求URL:', url);
  }

  // 返回一个 Promise
  return new Promise((resolve, reject) => {
    uni.request({
      url: url, // 根据请求类型拼接完整请求地址
      method: options.method || 'GET', // 默认 GET 请求
      data: options.data || {}, // 请求参数
      header: header, // 请求头
      success: (res) => {
        // 请求成功处理
        if (res.statusCode === 200) {
          resolve(res.data); // 返回数据
        } else {
          reject(res); // 返回错误信息
        }
      },
      fail: (err) => {
        // 请求失败处理
        reject(err);
      },
    });
  });
};

// 创建两种不同类型的请求实例
const request = createRequest(true); // 业务请求（带wxUser前缀）
const commonRequest = createRequest(false); // 公共请求（不带前缀）

// 业务请求方法封装（带wxUser前缀）
request.get = (url, params, options = {}) => {
  return request({
    url,
    method: 'GET',
    data: params,
    ...options
  });
};

request.post = (url, data, options = {}) => {
  return request({
    url,
    method: 'POST',
    data,
    ...options
  });
};

request.put = (url, data, options = {}) => {
  return request({
    url,
    method: 'PUT',
    data,
    ...options
  });
};

request.delete = (url, data, options = {}) => {
  return request({
    url,
    method: 'DELETE',
    data,
    ...options
  });
};

// 公共请求方法封装（不带wxUser前缀）
commonRequest.get = (url, params, options = {}) => {
  return commonRequest({
    url,
    method: 'GET',
    data: params,
    ...options
  });
};

commonRequest.post = (url, data, options = {}) => {
  return commonRequest({
    url,
    method: 'POST',
    data,
    ...options
  });
};

commonRequest.put = (url, data, options = {}) => {
  return commonRequest({
    url,
    method: 'PUT',
    data,
    ...options
  });
};

commonRequest.delete = (url, data, options = {}) => {
  return commonRequest({
    url,
    method: 'DELETE',
    data,
    ...options
  });
};

// 导出请求实例
export default request;
export { commonRequest };

// 导出业务请求方法（带wxUser前缀）
export function get(url, params, options) {
  return request.get(url, params, options);
}

export function post(url, data, options) {
  return request.post(url, data, options);
}

export function put(url, data, options) {
  return request.put(url, data, options);
}

export function del(url, data, options) {
  return request.delete(url, data, options);
}

// 导出公共请求方法（不带wxUser前缀）
export function commonGet(url, params, options) {
  return commonRequest.get(url, params, options);
}

export function commonPost(url, data, options) {
  return commonRequest.post(url, data, options);
}

export function commonPut(url, data, options) {
  return commonRequest.put(url, data, options);
}

export function commonDel(url, data, options) {
  return commonRequest.delete(url, data, options);
}

// 更新用户信息特定方法
export function update(params) {
  return request.put(`/user/update`, params);
}