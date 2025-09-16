import request from '@/utils/request';

/**
 * 获取当前用户技能币余额
 * @returns {Promise<object>} 包含用户技能币余额的Promise
 */
export function getUserSkillcoinBalance() {
  return request.get('/skillcoin/balance');
} 