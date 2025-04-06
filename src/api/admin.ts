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
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  response => {
    const res = response.data;
    // 根据后端返回的状态码处理
    if (res.code !== 1) {
      return Promise.reject(new Error(res.msg || '未知错误'));
    }
    return res;
  },
  error => {
    return Promise.reject(error);
  }
);

// 管理员登录接口
export const adminLogin = (data: {
  username: string;
  password: string;
}) => {
  return request({
    url: '/admin/employee/signIn',
    method: 'post',
    data
  });
};

// 管理员注册接口
export const adminRegister = (data: {
  username: string;
  name: string;
  password: string;
  phone?: string;
  email?: string;
  sex?: string;
  permission_level: number;
}) => {
  return request({
    url: '/admin/employee/signUp',
    method: 'post',
    data
  });
};

// 分页查询管理员列表
export const getEmployeeList = (params: {
  page: number;
  pageSize: number;
  name?: string;
  status?: number;
  permissionLevel?: number;
}) => {
  return request({
    url: '/admin/employee/page',
    method: 'get',
    params
  });
};

// 添加管理员
export const addEmployee = (data: {
  username: string;
  name: string;
  password: string;
  phone?: string;
  email?: string;
  sex?: string;
  permissionLevel: number;
}) => {
  return request({
    url: '/admin/employee/signUp',
    method: 'post',
    data
  });
};

// 管理员登出接口
export const adminLogout = () => {
  return request({
    url: '/admin/employee/logout',
    method: 'post'
  });
};

export default request; 