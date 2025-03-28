import { commonPost } from '@/utils/request.js'

/**
 * 调用AI接口获取消息
 * @param {Object} data - 请求参数
 * @param {string} data.userInput - 用户输入
 * @param {string} data.model - AI模型名称
 * @returns {Promise<string>} AI返回的消息
 */
export function getAIMessage(data) {
  return commonPost('/ai/getMessage', {
    userInput: data.userInput,
    model: data.model || 'qwen-plus' // 默认使用qwen-plus模型
  });
}
