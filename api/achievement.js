import request, { get, post, put, del } from '@/utils/request.js';
const baseURL = '/wxUser/achievement';

/**
 * 获取所有可用成就（系统中所有成就）
 * @returns {Promise} 包含所有可用成就的Promise
 */
export const getAllAchievements = () => {
  return get(baseURL + '/list');
};

/**
 * 获取当前用户的所有成就
 * @returns {Promise} 包含用户成就的Promise
 */
export const getCurrentUserAchievements = () => {
  return get(baseURL + '/myAchievements');
};

/**
 * 获取指定用户的成就
 * @param {Number} userId 用户ID
 * @returns {Promise} 包含指定用户成就的Promise
 */
export const getUserAchievements = (userId) => {
  return get(baseURL + `/user/${userId}`);
};

/**
 * 更新用户成就进度
 * @param {Number} achievementId 成就ID
 * @param {Number} progress 进度值
 * @returns {Promise} 更新后的用户成就信息Promise
 */
export const updateAchievementProgress = (achievementId, progress) => {
  return put(baseURL + `/progress/${achievementId}/${progress}`);
};

/**
 * 解锁用户成就
 * @param {Number} achievementId 成就ID
 * @returns {Promise} 操作结果Promise
 */
export const unlockAchievement = (achievementId) => {
  return post(baseURL + `/unlock/${achievementId}`);
}; 