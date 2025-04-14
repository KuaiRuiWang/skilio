import axios from 'axios';
import { responseType } from '@/constants/response-type.js';
import { ACCESS_TOKEN } from '@/constants/key';
const instance = axios.create({
  baseURL: import.meta.env.VITE_BASE_PATH,
  timeout: 20000, // 请求超时
});

instance.interceptors.request.use(
  (config) => {
    const token = $storage.get(ACCESS_TOKEN);
    if (token) {
      config.headers['Authorization'] = token;
    }
    return config;
  },
  (error) => {
    console.error(error);
    return Promise.reject(error);
  },
);
let logoutFlag = 0;
instance.interceptors.response.use(
  (response) => {
    const res = response.data;
    const code = res.code;
    if (res instanceof Blob) {
      //blob文件
      return Promise.resolve(res);
    } else if (code === '200') {
      return Promise.resolve(res.result);
    } else if (code === 'NOT_LOGIN') {
      if (logoutFlag === 0) {
        logoutFlag++;
        $alert('登录状态已过期，请重新登录！', '系统提示', {
          confirmButtonText: '重新登录',
          type: 'warning',
          showClose: false,
        }).then(() => {
          $storage.remove(ACCESS_TOKEN);
          location.replace('/#/login');
          logoutFlag = 0;
        });
      }
      return Promise.reject(res);
    } else {
      if (res.message) {
        $message.error(res.message);
      }
      return Promise.reject(res);
    }
  },
  (error) => {
    const response = error.response;
    let msg = null;
    if (response) {
      if (response.data && response.data.message) {
        msg = response.data.message;
      } else {
        msg = responseType[response.status] || '未知的异常！';
      }
    } else {
      msg = responseType[error.code || error.message] || '未知的异常！';
    }
    $message.error(msg);
    return Promise.reject(error);
  },
);

export default instance;
