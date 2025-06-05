<template>
  <div>
    <div class="main-content">
      <div class="container">
        <!-- 页面标题 -->
        <div class="page-title">
          <h1>技能币钱包</h1>
          <p>管理你的技能币、查看收支记录与交易明细</p>
        </div>

        <!-- 钱包卡片 -->
        <el-card class="wallet-card">
          <!-- 余额区域 -->
          <div class="balance-section">
            <div class="balance-label">当前余额</div>
            <div class="balance-amount">
              <el-icon>
                <Coin />
              </el-icon> {{ balance }}
            </div>
            <div class="balance-actions">
              <el-button type="primary" @click="showRechargeModal">充值技能币</el-button>
              <el-button @click="showWithdrawModal">提现</el-button>
            </div>
          </div>

          <!-- 交易记录标签页 -->
          <div class="transaction-list">
            <el-timeline>
              <el-timeline-item v-for="(transaction, index) in transactions" :key="index"
                :type="isIncomeType(transaction.transactionType) ? 'success' : 'danger'"
                :icon="isIncomeType(transaction.transactionType) ? ArrowDown : ArrowUp"
                :timestamp="transaction.transactionTime">
                <div class="transaction-item">
                  <div class="transaction-info">
                    <div class="transaction-title">{{ transaction.transactionDescription }}</div>
                    <div class="transaction-method" v-if="transaction.transactionMethod">
                      支付方式: {{ transaction.transactionMethod }}
                    </div>
                  </div>
                  <div
                    :class="['transaction-amount', isIncomeType(transaction.transactionType) ? 'amount-income' : 'amount-expense']">
                    {{ isIncomeType(transaction.transactionType) ? '+' : '-' }}{{
                      Math.abs(transaction.transactionAmount) }}
                  </div>
                </div>
              </el-timeline-item>
            </el-timeline>
            <div v-if="transactions.length === 0" class="empty-state">
              暂无交易记录
            </div>
          </div>
        </el-card>
      </div>
    </div>

    <!-- 充值弹窗 -->
    <el-dialog v-model="rechargeDialogVisible" title="充值技能币" width="500px" custom-class="modal-dialog">
      <div class="form-group">
        <label class="form-label">选择充值金额</label>
        <div class="amount-options">
          <div v-for="amount in amountOptions" :key="amount"
            :class="['amount-option', rechargeForm.amount === amount ? 'selected' : '']" @click="selectAmount(amount)">
            {{ amount }}币
          </div>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">自定义金额</label>
        <el-input-number v-model="rechargeForm.amount" :min="1" :max="10000" placeholder="输入充值金额" class="form-input" />
      </div>
      <div class="form-group">
        <label class="form-label">支付方式</label>
        <div class="payment-methods">
          <div :class="['payment-method', rechargeForm.paymentMethod === 'alipay' ? 'selected' : '']"
            @click="rechargeForm.paymentMethod = 'alipay'">
            <el-icon class="payment-icon">
              <Money />
            </el-icon>
            <div class="payment-method-name">支付宝</div>
          </div>
          <div :class="['payment-method', rechargeForm.paymentMethod === 'wechat' ? 'selected' : '']"
            @click="rechargeForm.paymentMethod = 'wechat'">
            <el-icon class="payment-icon">
              <ChatDotRound />
            </el-icon>
            <div class="payment-method-name">微信支付</div>
          </div>
          <div :class="['payment-method', rechargeForm.paymentMethod === 'card' ? 'selected' : '']"
            @click="rechargeForm.paymentMethod = 'card'">
            <el-icon class="payment-icon">
              <CreditCard />
            </el-icon>
            <div class="payment-method-name">银行卡</div>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="modal-footer">
          <el-button class="btn btn-outline" @click="rechargeDialogVisible = false">取消</el-button>
          <el-button class="btn btn-primary" @click="handleRecharge">确认充值</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 提现弹窗 -->
    <el-dialog v-model="withdrawDialogVisible" title="提现" width="500px" custom-class="modal-dialog">
      <div class="form-group">
        <label class="form-label">提现金额</label>
        <el-input-number v-model="withdrawForm.amount" :min="10" :max="balance" placeholder="输入提现金额"
          class="form-input" />
        <div style="display: flex; justify-content: space-between; margin-top: 5px;">
          <span style="color: #666; font-size: 14px;">最小提现金额：10个技能币</span>
          <el-button link type="primary" @click="withdrawAll">全部提现</el-button>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">支付方式</label>
        <div class="payment-methods">
          <div :class="['payment-method', withdrawForm.paymentMethod === 'alipay' ? 'selected' : '']"
            @click="withdrawForm.paymentMethod = 'alipay'">
            <el-icon class="payment-icon">
              <Money />
            </el-icon>
            <div class="payment-method-name">支付宝</div>
          </div>
          <div :class="['payment-method', withdrawForm.paymentMethod === 'wechat' ? 'selected' : '']"
            @click="withdrawForm.paymentMethod = 'wechat'">
            <el-icon class="payment-icon">
              <ChatDotRound />
            </el-icon>
            <div class="payment-method-name">微信支付</div>
          </div>
          <div :class="['payment-method', withdrawForm.paymentMethod === 'card' ? 'selected' : '']"
            @click="withdrawForm.paymentMethod = 'card'">
            <el-icon class="payment-icon">
              <CreditCard />
            </el-icon>
            <div class="payment-method-name">银行卡</div>
          </div>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">收款账号</label>
        <el-input v-model="withdrawForm.account" placeholder="输入收款账号" class="form-input" />
      </div>
      <template #footer>
        <div class="modal-footer">
          <el-button class="btn btn-outline" @click="withdrawDialogVisible = false">取消</el-button>
          <el-button class="btn btn-warning" @click="handleWithdraw">确认提现</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Coin,
  Money,
  ChatDotRound,
  CreditCard,
  ArrowDown,
  ArrowUp
} from '@element-plus/icons-vue'
import { useUserStore } from '../stores/user'
import { getNavbarInfo } from '../api/auth'
import { getCoinRecords, type CoinRecord, TransactionType } from '../api/coin'

defineOptions({
  name: 'WalletPage'
})

// 使用userStore
const userStore = useUserStore()

// 余额
const balance = ref(0)

// 充值弹窗
const rechargeDialogVisible = ref(false)
const rechargeForm = reactive({
  amount: 100,
  paymentMethod: 'alipay'
})

// 提现弹窗
const withdrawDialogVisible = ref(false)
const withdrawForm = reactive({
  amount: 10,
  paymentMethod: 'alipay',
  account: ''
})

// 获取余额信息
const fetchBalance = async () => {
  try {
    const data = await getNavbarInfo()
    if (data && typeof data.skillCoinBalance === 'number') {
      balance.value = data.skillCoinBalance
    }
  } catch (error) {
    console.error('获取余额信息失败:', error)
    ElMessage.error('获取余额信息失败')
  }
}

// 充值金额选项
const amountOptions = [20, 50, 100, 200, 500]

// 交易记录
const transactions = ref<CoinRecord[]>([])

// 获取交易记录
const fetchTransactions = async () => {
  try {
    const { data: records } = await getCoinRecords()
    console.log('获取到的交易记录:', records)
    transactions.value = records || []
  } catch (error) {
    console.error('获取交易记录失败:', error)
    ElMessage.error('获取交易记录失败')
  }
}

// 判断交易类型是否为收入
const isIncomeType = (type: string) => {
  return [TransactionType.RECHARGE, TransactionType.REWARD, TransactionType.TEACHING_INCOME].includes(type as TransactionType)
}

// 显示充值弹窗
const showRechargeModal = () => {
  rechargeDialogVisible.value = true
}

// 显示提现弹窗
const showWithdrawModal = () => {
  withdrawDialogVisible.value = true
}

// 选择充值金额
const selectAmount = (amount: number) => {
  rechargeForm.amount = amount
}

// 全部提现
const withdrawAll = () => {
  withdrawForm.amount = balance.value
}

// 处理充值
const handleRecharge = async () => {
  if (!rechargeForm.amount || rechargeForm.amount <= 0) {
    ElMessage.error('请输入有效的充值金额')
    return
  }

  // 更新余额
  balance.value += rechargeForm.amount

  // 关闭弹窗
  rechargeDialogVisible.value = false

  // 显示成功消息
  ElMessage.success(`充值成功！您已成功充值${rechargeForm.amount}技能币，当前余额：${balance.value}技能币`)

  // 重新获取余额信息和交易记录以保持同步
  await Promise.all([fetchBalance(), fetchTransactions()])
}

// 处理提现
const handleWithdraw = async () => {
  if (!withdrawForm.amount || withdrawForm.amount <= 0) {
    ElMessage.error('请输入有效的提现金额')
    return
  }

  if (!withdrawForm.account) {
    ElMessage.error('请输入收款账号')
    return
  }

  if (withdrawForm.amount > balance.value) {
    ElMessage.error('提现金额不能大于当前余额')
    return
  }

  // 更新余额
  balance.value -= withdrawForm.amount

  // 关闭弹窗
  withdrawDialogVisible.value = false

  // 显示成功消息
  const paymentMethodText = {
    'alipay': '支付宝',
    'wechat': '微信支付',
    'card': '银行卡'
  }[withdrawForm.paymentMethod]

  ElMessage.success(`提现申请已提交！您已申请提现${withdrawForm.amount}技能币到${paymentMethodText}账户，当前余额：${balance.value}技能币`)

  // 重新获取余额信息和交易记录以保持同步
  await Promise.all([fetchBalance(), fetchTransactions()])
}

// 页面加载时初始化
onMounted(() => {
  if (userStore.isLoggedIn) {
    Promise.all([fetchBalance(), fetchTransactions()])
  }
})

// 监听登录状态变化
watch(() => userStore.isLoggedIn, (newValue) => {
  if (newValue) {
    Promise.all([fetchBalance(), fetchTransactions()])
  } else {
    balance.value = 0
    transactions.value = []
  }
})
</script>

<style scoped>
/* 页面标题 */
.page-title {
  text-align: center;
  margin: 20px 0 30px;
}

.page-title h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 10px;
}

.page-title p {
  color: #666;
  font-size: 16px;
}

/* 钱包卡片 */
.wallet-card {
  border-radius: 10px;
  margin-bottom: 20px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

/* 余额区域 */
.balance-section {
  text-align: center;
  padding: 20px 0;
  margin-bottom: 30px;
}

.balance-label {
  font-size: 16px;
  color: #666;
  margin-bottom: 10px;
}

.balance-amount {
  font-size: 48px;
  font-weight: bold;
  color: #ff6b4a;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.balance-amount .el-icon {
  font-size: 36px;
  margin-right: 10px;
}

.balance-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
}

/* 交易记录 */
.transaction-list {
  margin-top: 20px;
}

.transaction-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.transaction-info {
  flex: 1;
  margin-right: 20px;
}

.transaction-title {
  font-size: 14px;
  color: #333;
  margin-bottom: 4px;
}

.transaction-amount {
  font-size: 16px;
  font-weight: bold;
}

.amount-income {
  color: #52c41a;
}

.amount-expense {
  color: #ff4d4f;
}

.transaction-method {
  font-size: 12px;
  color: #666;
  margin-top: 4px;
}

.empty-state {
  text-align: center;
  color: #999;
  padding: 40px 0;
  font-size: 14px;
}

/* 表单样式 */
.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.form-input {
  width: 100%;
}

/* 充值表单 */
.amount-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
}

.amount-option {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px 15px;
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
  min-width: 80px;
  flex: 1;
  font-size: 16px;
}

.amount-option:hover {
  border-color: #4a6bff;
  background-color: #f8faff;
}

.amount-option.selected {
  border-color: #4a6bff;
  background-color: #f0f3ff;
  color: #4a6bff;
}

/* 支付方式 */
.payment-methods {
  display: flex;
  gap: 15px;
  margin-top: 15px;
}

.payment-method {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  flex: 1;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 80px;
}

.payment-method:hover {
  border-color: #4a6bff;
  background-color: #f8faff;
}

.payment-method.selected {
  border-color: #4a6bff;
  background-color: #f0f3ff;
}

.payment-icon {
  font-size: 24px;
  color: #4a6bff;
  margin-bottom: 10px;
}

.payment-method-name {
  font-size: 14px;
  font-weight: 500;
  color: #666;
}

/* 弹窗样式 */
:deep(.modal-dialog) {
  border-radius: 10px;
  padding: 0;
  overflow: hidden;
}

:deep(.modal-dialog .el-dialog__header) {
  padding: 20px 25px;
  margin: 0;
  border-bottom: 1px solid #f0f0f0;
}

:deep(.modal-dialog .el-dialog__title) {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

:deep(.modal-dialog .el-dialog__body) {
  padding: 25px;
}

:deep(.modal-dialog .el-dialog__headerbtn) {
  top: 20px;
  right: 20px;
}

/* 按钮样式 */
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 15px;
}

.btn {
  padding: 12px 25px;
  border-radius: 8px;
  font-weight: 500;
}

.btn-primary {
  background-color: #4a6bff;
  color: white;
  border: none;
}

.btn-primary:hover {
  background-color: #3a5bef;
}

.btn-outline {
  background-color: transparent;
  color: #4a6bff;
  border: 1px solid #4a6bff;
}

.btn-outline:hover {
  background-color: #f0f3ff;
}

.btn-warning {
  background-color: #ff6b4a;
  color: white;
  border: none;
}

.btn-warning:hover {
  background-color: #e55a3d;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .wallet-card {
    padding: 20px;
  }

  .page-title h1 {
    font-size: 24px;
  }

  .balance-amount {
    font-size: 36px;
  }

  .balance-amount .el-icon {
    font-size: 28px;
  }

  .balance-actions {
    flex-direction: column;
    gap: 10px;
  }

  .payment-methods {
    flex-direction: column;
  }
}
</style>