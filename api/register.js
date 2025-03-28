import request, { get, post, put, del } from '@/utils/request.js';

/**
 * 通过邮箱注册新用户
 * @param {Object} registerData - 用户注册信息
 * @param {String} registerData.username - 用户名
 * @param {String} registerData.password - 密码
 * @param {String} registerData.name - 姓名
 * @param {String} registerData.email - 邮箱
 * @param {String} registerData.sex - 性别
 * @param {String} registerData.phone - 手机号
 * @param {Number} registerregisterData.verificationId - 验证码ID
 * @param {String} registerDataregisterDataregisterData.verificationCode - 验证码
 * @returns {Promise} 包含注册结果的Promise
 */
export const signInByEmail = (registerData) => {
  return post('/user/signInByEmail', registerData);
};
