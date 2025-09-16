import { commonPost } from '@/utils/request.js'
import request, { post } from '@/utils/request.js';

const baseUrl = '/ai';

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

export function retouchDescription(data) {
  return commonPost('/ai/retouchDescription', {
    courseName: data.courseName,
    categoryName: data.categoryName,
    description: data.description
  });
}

/**
 * 请求AI对课程进行评价
 * @param {Number | String} courseId 课程ID
 * @returns {Promise} 包含评价结果的Promise
 */
export const assessCourse = (courseId) => {
  if (!courseId) {
    console.error('assessCourse: courseId is required.');
    return Promise.reject(new Error('课程ID不能为空'));
  }
  // The backend expects a POST request, even though the ID is in the path
  return commonPost(`${baseUrl}/assessCourse/${courseId}`);
};

// Add other AI functions if needed...
