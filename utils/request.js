// utils/request.js
// 后端地址
//const baseURL = 'https://117.68.10.96:38350/wxUser'; 

//const baseURL = 'http://localhost:8080/wxUser';
 
const baseURL = getApp().globalData.baseUrl; 

const request = (options) => {
  // 从本地存储中获取 token
  const token = uni.getStorageSync('token');

  // 设置默认请求头
  const header = {
    'wx_token': token,
    'Content-Type': 'application/json', // 根据实际情况调整 Content-Type
    ...options.header, // 允许外部传入自定义 header
  };

  // 返回一个 Promise
  return new Promise((resolve, reject) => {
    uni.request({
      url: baseURL + options.url, // 拼接完整请求地址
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

export default request;