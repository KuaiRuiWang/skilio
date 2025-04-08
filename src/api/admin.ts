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

// 封装处理响应的函数
const handleResponse = (response: any) => {
  console.log('API响应原始数据:', response);
  
  if (!response) {
    console.error('API响应为空');
    throw new Error('API响应为空');
  }
  
  if (!response.data) {
    console.error('API响应data字段为空:', response);
    throw new Error('API响应格式错误: 缺少data字段');
  }
  
  const res = response.data;
  console.log('API响应处理后数据:', res);
  
  if (res.code === 1) {
    // 检查data字段是否为undefined或null
    if (res.data === undefined || res.data === null) {
      console.warn('API响应code正确但data为空:', res);
      // 对于data为空但code正确的情况，返回原始响应，让业务代码处理
    }
    return res;
  } else {
    console.error('API响应错误码:', res);
    throw new Error(res.msg || '未知错误');
  }
};

// 管理员登录接口
export const adminLogin = (data: {
  username: string;
  password: string;
}) => {
  console.log('管理员登录请求:', data.username);
  return request({
    url: '/admin/employee/signIn',
    method: 'post',
    data
  }).then(response => {
    console.log('登录响应原始数据:', response);
    
    if (!response || !response.data) {
      console.error('登录响应格式错误');
      throw new Error('登录响应格式错误');
    }
    
    const res = response.data;
    console.log('登录响应处理后数据:', res);
    
    if (res.code === 1 && res.data) {
      // 检查响应中是否包含permissionLevel字段
      if (res.data.permissionLevel === undefined || res.data.permissionLevel === null) {
        console.warn('登录响应中缺少权限级别信息,设置默认值0');
        res.data.permissionLevel = 0; // 默认为超级管理员
      }
      
      console.log('登录成功,用户信息:', res.data);
      return res;
    } else {
      console.error('登录失败:', res);
      throw new Error(res.msg || '登录失败');
    }
  }).catch(error => {
    console.error('登录过程发生错误:', error);
    throw error;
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
  status?: number;
}) => {
  return request({
    url: '/admin/employee',
    method: 'post',
    data
  });
};

// 更新员工状态（启用/禁用）
export const updateEmployeeStatus = (id: number | string, status: number) => {
  console.log('更新员工状态, ID类型:', typeof id, ', 值:', id, ', 状态:', status);
  
  return request({
    url: `/admin/employee/status/${status}`,
    method: 'post',
    params: { id }
  }).then(response => {
    console.log('更新员工状态响应:', response);
    
    if (!response || !response.data) {
      console.error('更新员工状态响应格式错误');
      throw new Error('响应格式错误');
    }
    
    const res = response.data;
    console.log('更新员工状态处理后数据:', res);
    
    if (res.code !== 1) {
      console.error('更新员工状态失败:', res.msg);
      throw new Error(res.msg || '更新员工状态失败');
    }
    
    // 返回成功响应
    return res;
  }).catch(error => {
    console.error('更新员工状态过程发生错误:', error);
    throw error;
  });
};

// 根据ID获取员工信息
export const getEmployeeById = (id: number | string) => {
  console.log('获取员工信息, ID类型:', typeof id, ', 值:', id);
  
  // 确保ID是字符串类型
  const strId = String(id);
  console.log('转换后ID:', strId);
  
  return request({
    url: `/admin/employee/${strId}`,
    method: 'get'
  }).then(response => {
    console.log('获取员工信息原始响应:', response);
    
    if (!response || !response.data) {
      console.error('获取员工信息响应格式错误');
      throw new Error('响应格式错误');
    }
    
    const res = response.data;
    console.log('获取员工信息处理后数据:', res);
    
    if (res.code !== 1) {
      console.error('获取员工信息失败:', res.msg);
      throw new Error(res.msg || '获取员工信息失败');
    }
    
    if (!res.data) {
      console.warn('获取员工信息成功但数据为空');
      throw new Error('未找到员工信息');
    }
    
    // 将id转为字符串，避免精度问题
    if (res.data && res.data.id) {
      res.data.id = String(res.data.id);
    }
    
    console.log('处理后返回的员工数据:', res);
    return res;
  }).catch(error => {
    console.error('获取员工信息过程发生错误:', error);
    throw error;
  });
};

// 编辑员工信息
export const updateEmployee = (data: {
  id: number | string;
  username?: string;
  name?: string;
  password?: string;
  phone?: string;
  email?: string;
  sex?: string;
  permissionLevel?: number;
  status?: number;
}) => {
  console.log('更新员工信息:', data);
  return request({
    url: '/admin/employee',
    method: 'put',
    data
  });
};

// 重置员工密码
export const resetEmployeePassword = (id: number | string, newPassword: string) => {
  return request({
    url: '/admin/employee',
    method: 'put',
    data: {
      id,
      password: newPassword
    }
  });
};

// 管理员登出接口
export const adminLogout = () => {
  return request({
    url: '/admin/employee/logout',
    method: 'post'
  });
};

// 删除员工
export const deleteEmployee = (id: number | string) => {
  console.log('删除员工:', id);
  return request({
    url: `/admin/employee/${id}`,
    method: 'delete'
  });
};

// 重置员工密码（专用接口）
export const resetEmployeePasswordDirect = (id: number | string, newPassword: string) => {
  console.log('重置员工密码:', id);
  return request({
    url: '/admin/employee/resetPassword',
    method: 'post',
    params: {
      id,
      password: newPassword
    }
  });
};

/**
 * 获取当前用户的权限级别
 * @returns 
 */
export const getCurrentPermissionLevel = () => {
  console.log('获取当前用户权限级别');
  return request({
    url: '/admin/employee/permission-level',
    method: 'get'
  }).then(response => {
    console.log('获取权限级别原始响应:', response);
    // 直接处理原始响应
    if (response && response.data) {
      const res = response.data;
      console.log('获取权限级别处理后数据:', res);
      
      // 检查code是否为成功
      if (res.code === 1) {
        // 检查data是否存在且不为空
        if (res.data !== undefined && res.data !== null) {
          console.log('成功获取到权限级别:', res.data);
          return res;
        } else {
          console.warn('权限级别为空,使用默认值0:', res);
          // 构造一个带有默认值的成功响应
          return {
            code: 1,
            data: 0, // 默认为超级管理员
            msg: 'success (default permission)'
          };
        }
      } else {
        console.error('获取权限级别失败,使用默认值:', res);
        throw new Error(res.msg || '获取权限级别失败');
      }
    } else {
      console.error('获取权限级别响应格式错误,使用默认值');
      throw new Error('API响应格式错误');
    }
  }).catch(error => {
    console.error('获取权限级别发生错误,使用默认值:', error);
    // 返回一个默认的成功响应,权限级别设为0(超级管理员)
    return {
      code: 1,
      data: 0, // 默认为超级管理员
      msg: 'success (default permission due to error)'
    };
  });
};

export default request; 