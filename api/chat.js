import request, { get, post, put, del } from '@/utils/request.js';
const baseUrl = '/chat';

/** 
 * 获取聊天列表
 * @returns {Promise} 包含聊天会话列表的Promise
 */
export function getChatSessionsList() {
  return get('/wxUser/chat/getChatList');
}

/**
 * 发送消息
 * @param {string} userId - 接收者用户ID
 * @param {string} message - 消息内容
 * @returns {Promise} 发送结果的Promise
 */
export function sendMessage(userId, message) {
  console.log(`API调用：发送消息给用户${userId}, 内容: ${message}`);
  // 修正为使用POST方法，与后端API匹配
  return post('/wxUser/chat/sendMessage', null, {
    params: {
      userId,
      message
    }
  });
}

/**
 * 获取未读聊天记录
 * @param {string} sessionId - 会话ID
 * @returns {Promise} 包含未读消息列表的Promise
 */
export function getUnreadChatRecords(sessionId) {
  return get(`/wxUser/chat/getUnreadChatRecords/${sessionId}`);
}

/**
 * 标记消息为已读
 * @param {string} sessionId - 会话ID
 * @returns {Promise} 标记结果的Promise
 */
export function markAsRead(sessionId) {
  return get(`/wxUser/chat/markAsRead/${sessionId}`);
}

/**
 * 创建聊天会话
 * @param {Object} sessionData - 会话数据，包含toUserId, courseId, message等信息
 * @returns {Promise} 创建结果的Promise
 */
export function createSessions(sessionData) {
  console.log('创建聊天会话，数据:', sessionData);
  return post('/wxUser/chat/createSessions', sessionData);
}

/**
 * 邀请客户进行授课
 * @param {string} sessionsId - 会话ID
 * @returns {Promise} 邀请结果的Promise
 */
export function inviteCustomer(sessionsId) {
  console.log(`API调用：发起教学邀请，会话ID: ${sessionsId}`);
  return get(`/wxUser/orders/invite/${sessionsId}`);
}

/**
 * 取消预约
 * @param {string} sessionId - 会话ID
 * @returns {Promise} 取消结果的Promise
 */
export function cancelReservation(sessionId) {
  console.log(`API调用：取消预约，会话ID: ${sessionId}`);
  return del(`/wxUser/chat/cancelReservation/${sessionId}`);
}

/**
 * 接受授课
 * @param {string} sessionsId - 会话ID
 * @returns {Promise} 接受授课结果的Promise
 */
export function acceptLectures(sessionsId) {
  console.log(`API调用：接受授课，会话ID: ${sessionsId}`);
  // 确保sessionId作为字符串传递，避免大数值精度问题
  const sessionIdStr = String(sessionsId);
  return get(`/wxUser/orders/acceptLectures/${sessionIdStr}`);
}
