import axios from 'axios';
import request from './admin';

/**
 * 获取用户统计信息
 * @returns 用户统计信息
 */
export const getUserStats = () => {
  return request({
    url: '/admin/user/stats',
    method: 'get'
  }).then(response => {
    // 处理响应数据
    if (response && response.data) {
      return response.data;
    }
    throw new Error('获取用户统计信息失败');
  });
};

/**
 * 分页查询用户
 * @param params 查询参数
 * @returns 分页结果
 */
export const getUserList = (params: {
  page: number;
  pageSize: number;
  name?: string;
  email?: string;
  phone?: string;
  status?: string;
  sex?: string;
  beginTime?: string;
  endTime?: string;
}) => {
  return request({
    url: '/admin/user/page',
    method: 'get',
    params
  }).then(response => {
    // 处理响应数据
    if (response && response.data) {
      return response.data;
    }
    throw new Error('获取用户列表失败');
  });
};

/**
 * 根据ID查询用户详情
 * @param id 用户ID
 * @returns 用户详情
 */
export const getUserById = (id: number | string) => {
  return request({
    url: `/admin/user/${id}`,
    method: 'get'
  }).then(response => {
    // 处理响应数据
    if (response && response.data) {
      return response.data;
    }
    throw new Error('获取用户详情失败');
  });
};

/**
 * 更新用户信息
 * @param data 用户信息
 * @returns 操作结果
 */
export const updateUser = (data: any) => {
  return request({
    url: '/admin/user',
    method: 'put',
    data
  }).then(response => {
    // 处理响应数据
    if (response && response.data) {
      return response.data;
    }
    throw new Error('更新用户信息失败');
  });
};

/**
 * 删除用户
 * @param id 用户ID
 * @returns 操作结果
 */
export const deleteUser = (id: number | string) => {
  return request({
    url: `/admin/user/${id}`,
    method: 'delete'
  }).then(response => {
    // 处理响应数据
    if (response && response.data) {
      return response.data;
    }
    throw new Error('删除用户失败');
  });
};

/**
 * 批量删除用户
 * @param ids 用户ID列表
 * @returns 操作结果
 */
export const batchDeleteUsers = (ids: (number | string)[]) => {
  return request({
    url: '/admin/user/batch',
    method: 'delete',
    data: ids
  }).then(response => {
    // 处理响应数据
    if (response && response.data) {
      return response.data;
    }
    throw new Error('批量删除用户失败');
  });
};

/**
 * 修改用户状态
 * @param id 用户ID
 * @param status 状态
 * @returns 操作结果
 */
export const updateUserStatus = (id: number | string | any, status: string) => {
  // 确保id是一个简单的值，而不是对象
  const userId = id && typeof id === 'object' && 'id' in id ? id.id : id;
  
  return request({
    url: '/admin/user/status',
    method: 'put',
    params: { id: userId, status }
  }).then(response => {
    // 处理响应数据
    if (response && response.data) {
      return response.data;
    }
    throw new Error('修改用户状态失败');
  });
};

/**
 * 批量修改用户状态
 * @param ids 用户ID列表
 * @param status 状态
 * @returns 操作结果
 */
export const batchUpdateUserStatus = (ids: (number | string | any)[], status: string) => {
  // 确保ids数组中的每个元素都是简单的id值，而不是对象
  const userIds = ids.map(id => {
    return id && typeof id === 'object' && 'id' in id ? id.id : id;
  });
  
  return request({
    url: '/admin/user/status/batch',
    method: 'post',
    data: { ids: userIds, status }
  }).then(response => {
    // 处理响应数据
    if (response && response.data) {
      return response.data;
    }
    throw new Error('批量修改用户状态失败');
  });
}; 