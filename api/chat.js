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
 * @param {Object} sessionData - 会话数据，包含courseId等信息
 * @returns {Promise} 创建结果的Promise
 */
export function createSessions(sessionData) {
  return post('/wxUser/chat/createSessions', sessionData);
}
