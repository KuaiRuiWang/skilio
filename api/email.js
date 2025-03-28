import request, { get, post, put, del, commonPut } from '@/utils/request.js';

/**
 * 发送邮箱验证码
 * @param {String} email 邮箱地址
 * @returns {Promise} 包含验证码ID的Promise
 */
export const sendVerificationCode = (email) => {
  return commonPut('/email/send', email);
};
