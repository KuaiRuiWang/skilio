import request from '@/utils/request';

/**
 * 获取当前用户技能币余额
 * @returns {Promise<object>} API响应
 */
export function getWalletBalance() {
  return request.get('/skillcoin/balance');
}

/**
 * 获取当前用户技能币交易记录
 * @returns {Promise<object>} API响应
 */
export function getWalletTransactions() {
  return request.get('/skillcoin/records');
} 