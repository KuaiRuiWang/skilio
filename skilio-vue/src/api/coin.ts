import request from '@/utils/request'

/**
 * 技能币记录接口返回数据类型
 */
export interface CoinRecord {
  accountId: number                  // 账户ID
  transactionType: string           // 交易类型：充值/消费/提现/奖励/教学收入
  transactionAmount: number         // 交易金额（正数表示收入，负数表示支出）
  transactionMethod?: string        // 支付方式（仅充值/提现时非空）
  transactionTime: string           // 交易发生时间
  transactionDescription: string    // 交易描述
}

/**
 * 获取用户技能币记录
 * @returns Promise<CoinRecord[]> 技能币记录列表
 */
export const getCoinRecords = () => {
  return request({
    url: '/skillcoin/skillcoin/myCoinRecords',
    method: 'GET'
  })
}

// 交易类型枚举
export enum TransactionType {
  RECHARGE = '充值',
  CONSUME = '消费',
  WITHDRAW = '提现',
  REWARD = '奖励',
  TEACHING_INCOME = '教学收入'
}

// 支付方式枚举
export enum PaymentMethod {
  ALIPAY = 'alipay',
  WECHAT = 'wechat',
  BANK_CARD = 'card'
}
