import config from '@/config/index.js'

const BASE_URL = config.baseUrl.replace('/wxUser', '') // 移除/wxUser前缀

/**
 * 调用AI接口获取消息
 * @param {Object} data - 请求参数
 * @param {string} data.userInput - 用户输入
 * @param {string} data.model - AI模型名称
 * @returns {Promise<string>} AI返回的消息
 */
export function getAIMessage(data) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}/ai/getMessage`,
      method: 'POST',
      data: {
        userInput: data.userInput,
        model: data.model || 'qwen-plus' // 默认使用qwen-plus模型
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data.data); // 假设后端返回格式为 { code: 200, data: string, message: string }
        } else {
          reject(new Error(res.data.message || '请求失败'));
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}
