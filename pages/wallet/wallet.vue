<template>
  <view class="wallet-container">
    <!-- 页面标题 -->
    <view class="page-title">
      <text class="title-text">技能币钱包</text>
      <text class="subtitle-text">管理你的技能币、查看收支记录与交易明细</text>
    </view>
    
    <!-- 钱包卡片 -->
    <view class="wallet-card">
      <!-- 余额区域 -->
      <view class="balance-section">
        <text class="balance-label">当前余额</text>
        <view class="balance-amount">
          <!-- <text class="coin-icon">&#xe631;</text> --> <!-- Replaced with uni-icons -->
          <uni-icons type="money-filled" size="60" color="#ff6b4a" style="margin-right: 20rpx;"></uni-icons> 
          <text class="amount-text">{{ balance }}</text>
        </view>
        <view class="balance-actions">
          <button class="btn btn-primary" @click="showRechargeModal">充值技能币</button>
          <button class="btn btn-outline" @click="showWithdrawModal">提现</button>
        </view>
      </view>
      
      <!-- 交易记录 -->
      <view class="transaction-list">
        <!-- 交易项 -->
        <view class="transaction-item" v-for="(item, index) in transactions" :key="index">
          <view :class="['transaction-icon', item.type === 'income' ? 'income' : 'expense']">
            <text :class="['icon-text', item.type === 'income' ? 'icon-income' : 'icon-expense']">
              {{ item.type === 'income' ? '↓' : '↑' }}
            </text>
          </view>
          <view class="transaction-info">
            <text class="transaction-title">{{ item.title }}</text>
            <text class="transaction-time">{{ item.time }}</text>
          </view>
          <text :class="['transaction-amount', item.type === 'income' ? 'amount-income' : 'amount-expense']">
            {{ item.type === 'income' ? '+' : '-' }}{{ item.amount }}
          </text>
        </view>
      </view>
    </view>
    
    <!-- 充值弹窗 -->
    <uni-popup ref="rechargePopup" type="center">
      <view class="popup-content">
        <view class="popup-header">
          <text class="popup-title">充值技能币</text>
          <text class="popup-close" @click="closeRechargeModal">×</text>
        </view>
        
        <view class="form-group">
          <text class="form-label">选择充值金额</text>
          <view class="amount-options">
            <view 
              v-for="(amount, index) in rechargeAmounts" 
              :key="index"
              :class="['amount-option', selectedRechargeAmount === amount ? 'selected' : '']"
              @click="selectRechargeAmount(amount)"
            >
              {{ amount }}币
            </view>
          </view>
          <input type="number" class="form-input" placeholder="输入充值金额" v-model="customRechargeAmount" />
        </view>
        
        <view class="form-group">
          <text class="form-label">支付方式</text>
          <view class="payment-methods">
            <view 
              v-for="(method, index) in paymentMethods" 
              :key="index"
              :class="['payment-method', selectedPaymentMethod === method.name ? 'selected' : '']"
              @click="selectPaymentMethod(method.name)"
            >
              <!-- <text :class="['payment-icon', method.icon]"></text> --> <!-- Replaced with uni-icons -->
              <uni-icons :type="method.icon" size="40" color="#4a6bff" style="margin-bottom: 10rpx; display: block;"></uni-icons>
              <text class="payment-method-name">{{ method.name }}</text>
            </view>
          </view>
        </view>
        
        <view class="popup-footer">
          <button class="btn btn-outline" @click="closeRechargeModal">取消</button>
          <button class="btn btn-primary" @click="handleRecharge">确认充值</button>
        </view>
      </view>
    </uni-popup>
    
    <!-- 提现弹窗 -->
    <uni-popup ref="withdrawPopup" type="center">
      <view class="popup-content">
        <view class="popup-header">
          <text class="popup-title">提现</text>
          <text class="popup-close" @click="closeWithdrawModal">×</text>
        </view>
        
        <view class="form-group">
          <text class="form-label">提现金额</text>
          <input type="number" class="form-input" placeholder="输入提现金额" v-model="withdrawAmount" />
          <view class="withdraw-options">
            <text class="withdraw-min">最小提现金额：10个技能币</text>
            <text class="withdraw-all" @click="setMaxWithdraw">全部提现</text>
          </view>
        </view>
        
        <view class="form-group">
          <text class="form-label">支付方式</text>
          <view class="payment-methods">
            <view 
              v-for="(method, index) in paymentMethods" 
              :key="index"
              :class="['payment-method', selectedWithdrawMethod === method.name ? 'selected' : '']"
              @click="selectWithdrawMethod(method.name)"
            >
              <!-- <text :class="['payment-icon', method.icon]"></text> --> <!-- Replaced with uni-icons -->
              <uni-icons :type="method.icon" size="40" color="#4a6bff" style="margin-bottom: 10rpx; display: block;"></uni-icons>
              <text class="payment-method-name">{{ method.name }}</text>
            </view>
          </view>
        </view>
        
        <view class="form-group">
          <text class="form-label">收款账号</text>
          <input type="text" class="form-input" placeholder="输入收款账号" v-model="withdrawAccount" />
        </view>
        
        <view class="popup-footer">
          <button class="btn btn-outline" @click="closeWithdrawModal">取消</button>
          <button class="btn btn-warning" @click="handleWithdraw">确认提现</button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
// import request from '@/utils/request'; // No longer needed here
import { getWalletBalance, getWalletTransactions } from '@/api/wallet'; // Import API functions

// 钱包余额
const balance = ref(0); // Initialize balance to 0 or a loading state

// 交易列表数据
const transactions = reactive([]); // Initialize as empty array

// Fetch transaction records from the API
async function fetchTransactions() {
  try {
    // const res = await request.get('/skillcoin/records'); // Use the new API function
    const res = await getWalletTransactions();
    console.log('API Response:', res); // Log the raw response for debugging

    // Check if the request was successful (code 1 or 200) and data exists
    if (res && (res.code === 1 || res.code === 200) && Array.isArray(res.data)) {
      // Map API data to the format expected by the template
      const formattedTransactions = res.data.map(record => {
        let formattedTime = '未知时间';
        if (record.transactionTime) {
          try {
            const date = new Date(record.transactionTime);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            formattedTime = `${year}-${month}-${day} ${hours}:${minutes}`;
          } catch (e) {
            console.error('Error formatting date:', record.transactionTime, e);
            // Keep '未知时间' if parsing fails
          }
        }
        
        return {
          // Determine type based on transactionType or amount sign (adjust logic as needed)
          type: record.transactionAmount > 0 ? 'income' : 'expense', 
          title: record.transactionDescription || '未知交易', // Use description as title
          time: formattedTime,
          amount: Math.abs(record.transactionAmount) // Use absolute amount
        };
      });
      transactions.splice(0, transactions.length, ...formattedTransactions); // Replace the array content reactively
    } else {
      console.error('Failed to fetch transactions or invalid data format:', res);
      uni.showToast({
        title: '加载交易记录失败',
        icon: 'none'
      });
      // Keep existing static data or show an error message in the UI
      // For now, we'll clear it if the fetch fails but data is invalid
      if (res && res.code !== 1 && res.code !== 200) {
         transactions.splice(0, transactions.length);
      } else if (!Array.isArray(res.data)){
          transactions.splice(0, transactions.length); // Clear if data is not an array
      }
    }
  } catch (error) {
    console.error('Error fetching transactions:', error);
    uni.showToast({
      title: '网络错误，请稍后再试',
      icon: 'none'
    });
     // Keep existing static data or show an error message in the UI
     // For now, we clear transactions on network error
     transactions.splice(0, transactions.length);
  }
}

// Fetch balance from the API
async function fetchBalance() {
  try {
    // const res = await request.get('/skillcoin/balance'); // Use the new API function
    const res = await getWalletBalance();
    console.log('Balance API Response:', res);

    // Check if the request was successful (code 1 or 200) and data exists
    if (res && (res.code === 1 || res.code === 200) && typeof res.data === 'number') {
      balance.value = res.data;
    } else {
      console.error('Failed to fetch balance or invalid data format:', res);
      // Optionally show a toast message
      uni.showToast({
        title: '加载余额失败',
        icon: 'none'
      });
    }
  } catch (error) {
    console.error('Error fetching balance:', error);
    uni.showToast({
      title: '网络错误，请稍后再试',
      icon: 'none'
    });
  }
}

// 充值金额选项
const rechargeAmounts = [20, 50, 100, 200, 500];
const selectedRechargeAmount = ref(100);
const customRechargeAmount = ref('');

// 支付方式
const paymentMethods = [
  { name: '支付宝', icon: 'wallet-filled' },
  { name: '微信支付', icon: 'weixin' },
  { name: '银行卡', icon: 'vip-filled' }
];
const selectedPaymentMethod = ref('支付宝');
const selectedWithdrawMethod = ref('支付宝');

// 提现相关
const withdrawAmount = ref('');
const withdrawAccount = ref('');

// 弹窗引用
const rechargePopup = ref(null);
const withdrawPopup = ref(null);

// 显示充值弹窗
function showRechargeModal() {
  rechargePopup.value.open();
}

// 关闭充值弹窗
function closeRechargeModal() {
  rechargePopup.value.close();
}

// 显示提现弹窗
function showWithdrawModal() {
  withdrawPopup.value.open();
}

// 关闭提现弹窗
function closeWithdrawModal() {
  withdrawPopup.value.close();
}

// 选择充值金额
function selectRechargeAmount(amount) {
  selectedRechargeAmount.value = amount;
  customRechargeAmount.value = amount.toString();
}

// 选择支付方式
function selectPaymentMethod(method) {
  selectedPaymentMethod.value = method;
}

// 选择提现方式
function selectWithdrawMethod(method) {
  selectedWithdrawMethod.value = method;
}

// 设置最大提现金额
function setMaxWithdraw() {
  withdrawAmount.value = balance.value.toString();
}

// 处理充值
function handleRecharge() {
  const amount = parseInt(customRechargeAmount.value);
  
  if (!amount || isNaN(amount) || amount <= 0) {
    uni.showToast({
      title: '请输入有效的充值金额',
      icon: 'none'
    });
    return;
  }
  
  // 模拟充值操作
  console.log(`充值${amount}技能币，支付方式：${selectedPaymentMethod.value}`);
  
  // 更新余额
  balance.value += amount;
  
  // 添加交易记录
  transactions.unshift({
    type: 'income',
    title: '技能币充值',
    time: getCurrentTime(),
    amount: amount
  });
  
  // 关闭弹窗
  closeRechargeModal();
  
  // 显示成功消息
  uni.showToast({
    title: `充值成功！已充值${amount}技能币`,
    icon: 'success'
  });
}

// 处理提现
function handleWithdraw() {
  const amount = parseInt(withdrawAmount.value);
  
  if (!amount || isNaN(amount) || amount <= 0) {
    uni.showToast({
      title: '请输入有效的提现金额',
      icon: 'none'
    });
    return;
  }
  
  if (amount < 10) {
    uni.showToast({
      title: '提现金额不能小于10个技能币',
      icon: 'none'
    });
    return;
  }
  
  if (!withdrawAccount.value) {
    uni.showToast({
      title: '请输入收款账号',
      icon: 'none'
    });
    return;
  }
  
  if (amount > balance.value) {
    uni.showToast({
      title: '提现金额不能大于当前余额',
      icon: 'none'
    });
    return;
  }
  
  // 模拟提现操作
  console.log(`提现${amount}技能币，提现方式：${selectedWithdrawMethod.value}，收款账号：${withdrawAccount.value}`);
  
  // 更新余额
  balance.value -= amount;
  
  // 添加交易记录
  transactions.unshift({
    type: 'expense',
    title: '技能币提现',
    time: getCurrentTime(),
    amount: amount
  });
  
  // 关闭弹窗
  closeWithdrawModal();
  
  // 显示成功消息
  uni.showToast({
    title: `提现申请已提交！`,
    icon: 'success'
  });
}

// 获取当前时间
function getCurrentTime() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

onLoad(() => {
  // 页面加载时的初始化操作
  console.log('钱包页面加载');
  fetchTransactions(); // Fetch transactions when the page loads
  fetchBalance(); // Fetch balance when the page loads
});
</script>

<style lang="scss">
.wallet-container {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding: 20rpx;
}

/* 页面标题 */
.page-title {
  text-align: center;
  margin: 20rpx 0 40rpx;
}

.title-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.subtitle-text {
  font-size: 26rpx;
  color: #666;
}

/* 钱包卡片 */
.wallet-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 40rpx 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 30rpx;
}

/* 余额区域 */
.balance-section {
  text-align: center;
  padding: 30rpx 0;
  margin-bottom: 40rpx;
  position: relative;
}

.balance-label {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 20rpx;
  display: block;
}

.balance-amount {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 40rpx;
}

.amount-text {
  font-size: 80rpx;
  font-weight: bold;
  color: #ff6b4a;
}

.balance-actions {
  display: flex;
  justify-content: center;
  gap: 20rpx;
}

/* 按钮样式 */
.btn {
  padding: 16rpx 30rpx;
  border-radius: 8rpx;
  font-size: 26rpx;
  font-weight: 500;
}

.btn-primary {
  background-color: #4a6bff;
  color: #ffffff;
}

.btn-outline {
  background-color: transparent;
  color: #4a6bff;
  border: 2rpx solid #4a6bff;
}

.btn-warning {
  background-color: #ff6b4a;
  color: #ffffff;
}

/* 交易记录列表 */
.transaction-list {
  margin-top: 30rpx;
}

.transaction-item {
  display: flex;
  align-items: center;
  padding: 30rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.transaction-item:last-child {
  border-bottom: none;
}

.transaction-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 30rpx;
}

.income {
  background-color: #f6ffed;
}

.expense {
  background-color: #fff1f0;
}

.icon-text {
  font-size: 40rpx;
  font-weight: bold;
}

.icon-income {
  color: #52c41a;
}

.icon-expense {
  color: #ff4d4f;
}

.transaction-info {
  flex: 1;
}

.transaction-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 10rpx;
  display: block;
}

.transaction-time {
  font-size: 24rpx;
  color: #999;
}

.transaction-amount {
  font-size: 32rpx;
  font-weight: bold;
}

.amount-income {
  color: #52c41a;
}

.amount-expense {
  color: #ff4d4f;
}

/* 弹窗样式 */
.popup-content {
  background-color: #ffffff;
  border-radius: 20rpx;
  width: 650rpx;
  padding: 40rpx;
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40rpx;
}

.popup-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

.popup-close {
  font-size: 40rpx;
  color: #999;
  padding: 10rpx;
}

.form-group {
  margin-bottom: 30rpx;
}

.form-label {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 20rpx;
  display: block;
}

.form-input {
  width: 100%;
  height: 80rpx;
  border: 2rpx solid #ddd;
  border-radius: 10rpx;
  padding: 0 20rpx;
  font-size: 28rpx;
  margin-top: 10rpx;
}

/* 充值金额选项 */
.amount-options {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  margin-bottom: 20rpx;
}

.amount-option {
  border: 2rpx solid #ddd;
  border-radius: 10rpx;
  padding: 16rpx 30rpx;
  font-size: 26rpx;
  text-align: center;
  color: #333;
}

.amount-option.selected {
  border-color: #4a6bff;
  background-color: #f0f3ff;
  color: #4a6bff;
}

/* 支付方式 */
.payment-methods {
  display: flex;
  gap: 20rpx;
  flex-wrap: wrap;
}

.payment-method {
  flex: 1;
  min-width: 150rpx;
  border: 2rpx solid #ddd;
  border-radius: 10rpx;
  padding: 20rpx;
  text-align: center;
}

.payment-method.selected {
  border-color: #4a6bff;
  background-color: #f0f3ff;
}

.payment-method-name {
  font-size: 24rpx;
  color: #333;
}

/* 提现选项 */
.withdraw-options {
  display: flex;
  justify-content: space-between;
  margin-top: 10rpx;
}

.withdraw-min {
  font-size: 24rpx;
  color: #666;
}

.withdraw-all {
  font-size: 24rpx;
  color: #4a6bff;
}

.popup-footer {
  display: flex;
  justify-content: flex-end;
  gap: 16rpx;
  margin-top: 40rpx;
}

/* 适配不同屏幕尺寸 */
@media screen and (max-width: 375px) {
  .balance-amount {
    font-size: 70rpx;
  }
  
  .amount-options {
    flex-direction: column;
  }
  
  .payment-methods {
    flex-direction: column;
  }
}
</style>
