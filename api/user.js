import request, { get, post, put, del } from '@/utils/request.js';
const baseURL= '/user'
/**
 * 获取用户信息
 * @param {Boolean} forceRefresh 是否强制刷新数据
 * @returns {Promise} 包含用户信息的Promise
 */
export const getUserInfo = (forceRefresh = false) => {
  // 检查本地缓存中是否有用户信息
  const cachedUserInfo = uni.getStorageSync('userInfo');
  
  // 如果有缓存且不强制刷新，则直接返回缓存数据
  if (cachedUserInfo && !forceRefresh) {
    return Promise.resolve(cachedUserInfo);
  }
  
  // 否则从服务器获取最新数据
  return get(baseURL + '/getUserInfo')
    .then(response => {
      if (response && response.data) {
        // 将最新的用户信息存入本地缓存
        uni.setStorageSync('userInfo', response.data);
        return response.data;
      } else {
        throw new Error('获取用户信息失败');
      }
    }).catch(error => {
      console.error('获取用户信息失败:', error);
      // 如果请求失败但有缓存，返回缓存数据
      if (cachedUserInfo) {
        return cachedUserInfo;
      }
      throw error;
    });
};

/**
 * 更新用户信息
 * @param {Object} data 用户信息数据
 * @returns {Promise} 更新结果Promise
 */
export const updateUserInfo = (data) => {
  return put(baseURL + '/update', data);
};

/**
 * 获取用户简介
 * @returns {Promise} 包含用户简介的Promise
 */
export const getUserProfile = () => {
  return get(baseURL + '/profile');
};

/**
 * 登录接口
 * @param {Object} data 登录数据
 * @returns {Promise} 登录结果Promise
 */
export const login = (data) => {
  return post(baseURL + '/login', data);
};

/**
 * 注销登录
 * @returns {Promise} 注销结果Promise
 */
export const logout = () => {
  return post(baseURL + '/logout');
};

export const updatePassword = (data) =>{
  return post(baseURL+'/updatePassword',data);
}

export const updateAvatarUrl = (avatarUrl) =>{
  console.log('updateAvatarUrl方法修改用户头像',avatarUrl)
  return put(baseURL+'/updateAvatar',avatarUrl);
}