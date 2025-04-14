import axios from 'axios';
import { responseType } from '@/constants/response-type.js';
import { ACCESS_TOKEN } from '@/constants/key';

// Function to proxy HTTP image URLs to HTTPS
function proxyHttpImages(url) {
  if (!url) return url;
  
  // Check if the URL is HTTP and contains the specific domain
  if (url.startsWith('http://8.134.185.186:10000')) {
    // Replace with the local proxy path, which will be handled by Vite's proxy configuration
    return url.replace('http://8.134.185.186:10000', '/image-proxy');
  }
  
  return url;
}

// Helper function to deeply process object properties and proxy URLs
function deepProxyUrls(obj) {
  if (!obj || typeof obj !== 'object') return;
  
  Object.keys(obj).forEach(key => {
    const value = obj[key];
    
    // Check if the property looks like an image URL
    if (typeof value === 'string' && 
        (key.includes('image') || key.includes('avatar') || key.includes('photo') || key.includes('img') || 
         key === 'src' || key === 'url')) {
      obj[key] = proxyHttpImages(value);
    } 
    // Recursively process nested objects and arrays
    else if (typeof value === 'object' && value !== null) {
      deepProxyUrls(value);
    }
  });
}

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
      // Process the result data to convert HTTP image URLs to HTTPS
      if (res.result && typeof res.result === 'object') {
        deepProxyUrls(res.result);
      }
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

// Expose the proxyHttpImages function for direct use
instance.proxyHttpImages = proxyHttpImages;

export default instance;
