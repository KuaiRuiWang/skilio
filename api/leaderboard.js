import request, { get, post, put, del } from '@/utils/request.js';
const baseUrl= '/leaderboard'

/**
 * 获取当前用户所有指标数据（不包含排名）
 * @returns {Promise} 包含用户四个指标数据的Promise
 */
export const getCurrentValues = () => {
  return get(baseUrl + '/current/values')
}

/**
 * 获取当前用户所有排行指标数据（包含排名）
 * @returns {Promise} 包含用户所有排行指标数据的Promise
 */
export const getCurrentStats = () => {
  return get(baseUrl + '/current/stats')
}

/**
 * 获取指定类型排行榜
 * @param {String} type 排行榜类型 (TEACH_COUNT/LEARN_COUNT/SKILL_COUNT/SKILLCOIN_BALANCE)
 * @param {Number} limit 返回数量限制
 * @returns {Promise} 包含排行榜数据列表的Promise
 */
export const getLeaderboardByType = (type, limit) => {
  return get(baseUrl + `/type/${type}`, { limit })
}

/**
 * 获取教授课程数量排行榜
 * @param {Number} limit 返回数量限制
 * @returns {Promise} 包含排行榜数据列表的Promise
 */
export const getTeachLeaderboard = (limit) => {
  return get(baseUrl + '/teach', { limit })
}

/**
 * 获取学习课程数量排行榜
 * @param {Number} limit 返回数量限制
 * @returns {Promise} 包含排行榜数据列表的Promise
 */
export const getLearnLeaderboard = (limit) => {
  return get(baseUrl + '/learn', { limit })
}

/**
 * 获取技能数量排行榜
 * @param {Number} limit 返回数量限制
 * @returns {Promise} 包含排行榜数据列表的Promise
 */
export const getSkillLeaderboard = (limit) => {
  return get(baseUrl + '/skill', { limit })
}

/**
 * 获取全局技能币排行榜
 * @param {Number} limit 返回数量限制
 * @returns {Promise} 包含排行榜数据列表的Promise
 */
export const getGlobalLeaderboard = (limit) => {
  return get(baseUrl + '/global', { limit })
}

/**
 * 获取当前用户在教授课程数量排行榜中的排名
 * @returns {Promise} 包含用户排名信息的Promise
 */
export const getCurrentUserTeachRanking = () => {
  return get(baseUrl + '/current/teach')
}

/**
 * 获取当前用户在学习课程数量排行榜中的排名
 * @returns {Promise} 包含用户排名信息的Promise
 */
export const getCurrentUserLearnRanking = () => {
  return get(baseUrl + '/current/learn')
}

/**
 * 获取当前用户在技能数量排行榜中的排名
 * @returns {Promise} 包含用户排名信息的Promise
 */
export const getCurrentUserSkillRanking = () => {
  return get(baseUrl + '/current/skill')
}

/**
 * 获取当前用户在技能币排行榜中的排名信息
 * @returns {Promise} 包含用户排名信息的Promise
 */
export const getCurrentUserRanking = () => {
  return get(baseUrl + '/current')
}

/**
 * 获取指定用户在教授课程数量排行榜中的排名
 * @param {Number} userId 用户ID
 * @returns {Promise} 包含用户排名信息的Promise
 */
export const getUserTeachRanking = (userId) => {
  return get(baseUrl + `/user/${userId}/teach`)
}

/**
 * 获取指定用户在学习课程数量排行榜中的排名
 * @param {Number} userId 用户ID
 * @returns {Promise} 包含用户排名信息的Promise
 */
export const getUserLearnRanking = (userId) => {
  return get(baseUrl + `/user/${userId}/learn`)
}

/**
 * 获取指定用户在技能数量排行榜中的排名
 * @param {Number} userId 用户ID
 * @returns {Promise} 包含用户排名信息的Promise
 */
export const getUserSkillRanking = (userId) => {
  return get(baseUrl + `/user/${userId}/skill`)
}

/**
 * 获取指定用户在技能币排行榜中的排名信息
 * @param {Number} userId 用户ID
 * @returns {Promise} 包含用户排名信息的Promise
 */
export const getUserRanking = (userId) => {
  return get(baseUrl + `/user/${userId}`)
}