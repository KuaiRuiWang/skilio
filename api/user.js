import request, { get, post, put, del } from '@/utils/request.js';
import config from '@/config/index.js';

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
  return put(baseURL + '/update', data)
    .then(response => {
      // 更新成功后刷新用户信息缓存
      getUserInfo(true);
      return response;
    });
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
  return post(baseURL + '/login', data)
    .then(response => {
      // 登录成功后刷新用户信息
      getUserInfo(true);
      return response;
    });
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
  return put(baseURL+'/updateAvatar',avatarUrl)
    .then(response => {
      // 更新头像成功后刷新用户信息缓存
      getUserInfo(true);
      return response;
    });
}

/**
 * 更新用户头像
 * @param {File} file 头像图片文件
 * @returns {Promise} 包含新头像URL的Promise
 */
export const updateAvatar = (file) => {
  // 使用uni.uploadFile实现文件上传
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: config.baseUrl + '/wxUser/user/updateAvatar', // 完整后端接口路径
      filePath: file.path || file, // 支持传入文件对象或直接传入路径
      name: 'file', // 文件对应的 key，对应后端接收的参数名
      header: {
        'Content-Type': 'multipart/form-data',
        'wx_token': uni.getStorageSync('token')
      },
      success: (uploadRes) => {
        try {
          // 尝试解析返回的JSON
          const result = typeof uploadRes.data === 'string' 
            ? JSON.parse(uploadRes.data) 
            : uploadRes.data;
          
          // 上传成功后刷新用户信息缓存
          getUserInfo(true);
          
          resolve(result);
        } catch (error) {
          reject(new Error('解析响应数据失败: ' + error.message));
        }
      },
      fail: (error) => {
        reject(error);
      }
    });
  });
};