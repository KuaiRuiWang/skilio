<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-title">
      <text class="title">预约交易</text>
      <text class="subtitle">选择时间并完成支付，开始你的技能学习之旅</text>
    </view>
    
    <!-- 预约卡片 -->
    <view class="booking-card">
      <!-- 步骤指示器 -->
      <view class="steps-indicator">
        <view :class="['step', currentStep >= 1 ? 'active' : '', currentStep > 1 ? 'completed' : '']">
          <view class="step-number">1</view>
          <view class="step-name">选择时间</view>
        </view>
        <view :class="['step', currentStep >= 2 ? 'active' : '', currentStep > 2 ? 'completed' : '']">
          <view class="step-number">2</view>
          <view class="step-name">确认信息</view>
        </view>
        <view :class="['step', currentStep >= 3 ? 'active' : '', currentStep > 3 ? 'completed' : '']">
          <view class="step-number">3</view>
          <view class="step-name">支付订单</view>
        </view>
        <view :class="['step', currentStep >= 4 ? 'active' : '']">
          <view class="step-number">4</view>
          <view class="step-name">完成预约</view>
        </view>
      </view>
      
      <!-- 步骤1：选择时间 -->
      <view v-if="currentStep === 1">
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">📅</text>
            <text>选择日期</text>
          </view>
          <view class="date-selector">
            <view 
              v-for="(date, index) in availableDates" 
              :key="index"
              :class="['date-item', selectedDate === index ? 'selected' : '']"
              @click="selectDate(index)"
            >
              <view class="date-day">{{date.day}}</view>
              <view class="date-weekday">{{date.weekday}}</view>
            </view>
          </view>
        </view>
        
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">🕒</text>
            <text>选择时间段</text>
          </view>
          <view class="time-selector">
            <view 
              v-for="(time, index) in availableTimes" 
              :key="index"
              :class="['time-item', time.disabled ? 'disabled' : '', selectedTime === index && !time.disabled ? 'selected' : '']"
              @click="!time.disabled && selectTime(index)"
            >
              {{time.slot}}
            </view>
          </view>
        </view>
        
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">👨‍🏫</text>
            <text>老师信息</text>
          </view>
          <view class="teacher-card">
            <view class="teacher-avatar">
              <image :src="skillInfo.userImage" mode="aspectFill"></image>
            </view>
            <view class="teacher-info">
              <view class="teacher-name">{{skillInfo.userName}}</view>
              <view class="teacher-bio">{{getTeacherBio()}}</view>
              <view class="teacher-stats">
                <text class="teacher-stat">⭐ {{(4.5 + Math.random() * 0.5).toFixed(1)}}分</text>
                <text class="teacher-stat">👨‍🎓 {{Math.floor(Math.random() * 20 + 5)}}名学员</text>
                <text class="teacher-stat">⏱️ {{Math.floor(Math.random() * 50 + 10)}}小时教学</text>
              </view>
            </view>
          </view>
        </view>
        
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">💬</text>
            <text>留言给老师（选填）</text>
          </view>
          <view class="form-group">
            <textarea class="form-input" placeholder="有什么想提前告知老师的，可以在这里留言..." v-model="message"></textarea>
          </view>
        </view>
        
        <view class="form-actions">
          <button class="btn btn-outline" @click="goBack">返回</button>
          <button class="btn btn-primary" @click="nextStep">下一步</button>
        </view>
      </view>
      
      <!-- 步骤2：确认信息 -->
      <view v-if="currentStep === 2">
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">ℹ️</text>
            <text>预约信息确认</text>
          </view>
          <view class="order-summary">
            <view class="summary-item">
              <text class="summary-label">课程名称</text>
              <text class="summary-value">{{skillInfo.title}}</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">授课老师</text>
              <text class="summary-value">{{skillInfo.userName}}</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">授课时间</text>
              <text class="summary-value">{{getSelectedDateTime()}}</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">课程时长</text>
              <text class="summary-value">1小时</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">授课方式</text>
              <text class="summary-value">线上授课（视频会议）</text>
            </view>
          </view>
        </view>
        
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">💰</text>
            <text>费用信息</text>
          </view>
          <view class="payment-summary">
            <view class="payment-item">
              <text class="label">课程费用</text>
              <text class="value">{{skillInfo.price}}币 × 1小时</text>
            </view>
            <view class="payment-item">
              <text class="label">平台服务费</text>
              <text class="value">{{serviceFee}}币</text>
            </view>
            <view class="payment-item">
              <text class="label">优惠券</text>
              <text class="value">-{{discount}}币</text>
            </view>
            <view class="payment-total">
              <text class="label">总计</text>
              <text class="amount">{{totalAmount}}币</text>
            </view>
          </view>
        </view>
        
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">🎟️</text>
            <text>使用优惠券</text>
          </view>
          <view class="coupon-selector">
            <input type="text" class="form-input" placeholder="输入优惠券码" v-model="couponCode"/>
            <button class="apply-button" @click="applyCoupon">应用</button>
          </view>
        </view>
        
        <view class="form-actions">
          <button class="btn btn-outline" @click="prevStep">上一步</button>
          <button class="btn btn-primary" @click="nextStep">下一步</button>
        </view>
      </view>
      
      <!-- 步骤3：支付订单 -->
      <view v-if="currentStep === 3">
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">💳</text>
            <text>选择支付方式</text>
          </view>
          <view class="payment-methods">
            <view 
              :class="['payment-method', paymentMethod === 'coins' ? 'selected' : '']"
              @click="selectPayment('coins')"
            >
              <text class="payment-icon">💰</text>
              <text class="payment-method-name">技能币支付</text>
            </view>
            <view 
              :class="['payment-method', paymentMethod === 'alipay' ? 'selected' : '']"
              @click="selectPayment('alipay')"
            >
              <text class="payment-icon">📱</text>
              <text class="payment-method-name">支付宝</text>
            </view>
            <view 
              :class="['payment-method', paymentMethod === 'wechat' ? 'selected' : '']"
              @click="selectPayment('wechat')"
            >
              <text class="payment-icon">💬</text>
              <text class="payment-method-name">微信支付</text>
            </view>
          </view>
        </view>
        
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">🛡️</text>
            <text>交易保障</text>
          </view>
          <view class="order-summary">
            <view class="summary-item">
              <text class="summary-label">课程未开始</text>
              <text class="summary-value">可随时取消，全额退款</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">课程体验</text>
              <text class="summary-value">如教学质量不佳，可申请退款</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">资金保障</text>
              <text class="summary-value">平台担保交易，确认完成后再付款给老师</text>
            </view>
          </view>
        </view>
        
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">📝</text>
            <text>订单摘要</text>
          </view>
          <view class="payment-summary">
            <view class="payment-total">
              <text class="label">应付金额</text>
              <text class="amount">{{totalAmount}}币</text>
            </view>
          </view>
        </view>
        
        <view class="form-actions">
          <button class="btn btn-outline" @click="prevStep">上一步</button>
          <button class="btn btn-primary" @click="confirmPayment">确认支付</button>
        </view>
      </view>
      
      <!-- 步骤4：完成预约 -->
      <view v-if="currentStep === 4">
        <view class="confirmation-card">
          <view class="confirmation-icon">✅</view>
          <view class="confirmation-title">预约成功！</view>
          <view class="confirmation-message">
            <text>你已成功预约 {{skillInfo.title}} 课程</text>
            <text>上课时间：{{getSelectedDateTime()}}</text>
            <text>老师将在课前与你取得联系</text>
          </view>
          <view class="form-actions center">
            <button class="btn btn-outline" @click="goToMessages">去消息中心</button>
            <button class="btn btn-primary" @click="goToHome">返回首页</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { onLoad } from '@dcloudio/uni-app';

// 当前步骤
const currentStep = ref(1);

// 技能信息
const skillInfo = ref({
  id: '',
  title: '',
  userImage: '',
  userName: '',
  price: 0,
  selectedTimeSlot: -1
});

// 日期和时间选择
const selectedDate = ref(2); // 默认选中第三个日期
const selectedTime = ref(4); // 默认选中第五个时间段

// 可用日期
const availableDates = ref([
  { day: '23', weekday: '周一' },
  { day: '24', weekday: '周二' },
  { day: '25', weekday: '周三' },
  { day: '26', weekday: '周四' },
  { day: '27', weekday: '周五' },
  { day: '28', weekday: '周六' },
  { day: '29', weekday: '周日' }
]);

// 可用时间
const availableTimes = ref([
  { slot: '09:00-10:00', disabled: true },
  { slot: '10:00-11:00', disabled: true },
  { slot: '11:00-12:00', disabled: false },
  { slot: '14:00-15:00', disabled: false },
  { slot: '15:00-16:00', disabled: false },
  { slot: '16:00-17:00', disabled: false },
  { slot: '19:00-20:00', disabled: false },
  { slot: '20:00-21:00', disabled: false }
]);

// 支付相关
const serviceFee = ref(2);
const discount = ref(0);
const couponCode = ref('');
const message = ref('');
const paymentMethod = ref('coins');

// 计算总金额
const totalAmount = computed(() => {
  return skillInfo.value.price + serviceFee.value - discount.value;
});

// 页面加载
onLoad((options) => {
  if (options) {
    skillInfo.value = {
      id: options.id || '',
      title: decodeURIComponent(options.title || '未知技能'),
      userImage: decodeURIComponent(options.userImage || ''),
      userName: decodeURIComponent(options.userName || '未知用户'),
      price: parseInt(options.price || 20),
      selectedTimeSlot: parseInt(options.selectedTimeSlot || -1)
    };
    
    // 如果从技能详情页带了时间槽信息
    if (skillInfo.value.selectedTimeSlot >= 0 && skillInfo.value.selectedTimeSlot < availableTimes.value.length) {
      selectedTime.value = skillInfo.value.selectedTimeSlot;
      
      // 根据时间槽，尝试推断日期（假设周一到周日的顺序）
      const timeSlotText = availableTimes.value[selectedTime.value].slot;
      if (timeSlotText.includes('上午') || timeSlotText.includes('11:00')) {
        // 如果是上午时段，默认选择周末
        selectedDate.value = 5; // 周六
      } else if (timeSlotText.includes('14:00') || timeSlotText.includes('16:00')) {
        // 如果是下午时段，也默认周末
        selectedDate.value = 6; // 周日
      } else if (timeSlotText.includes('19:00') || timeSlotText.includes('20:00')) {
        // 如果是晚上时段，默认工作日
        selectedDate.value = 2; // 周三
      }
    }
    
    // 根据课程价格计算服务费（10%）
    serviceFee.value = Math.ceil(skillInfo.value.price * 0.1);
  }
});

// 选择日期
function selectDate(index) {
  selectedDate.value = index;
}

// 选择时间
function selectTime(index) {
  selectedTime.value = index;
}

// 选择支付方式
function selectPayment(method) {
  paymentMethod.value = method;
}

// 应用优惠券
function applyCoupon() {
  if (couponCode.value) {
    uni.showToast({
      title: '优惠券已应用',
      icon: 'success'
    });
    // 模拟优惠券折扣
    discount.value = Math.min(5, Math.floor(skillInfo.value.price * 0.1));
  } else {
    uni.showToast({
      title: '请输入优惠券码',
      icon: 'none'
    });
  }
}

// 获取老师简介
function getTeacherBio() {
  const years = Math.floor(Math.random() * 5 + 2);
  const field = skillInfo.value.title.includes('前端') ? '前端开发' : 
                skillInfo.value.title.includes('设计') ? 'UI/UX设计' : 
                '该领域';
  return `${years}年${field}经验，专业教学，注重实践`;
}

// 获取选中的日期和时间
function getSelectedDateTime() {
  if (selectedDate.value < 0 || selectedTime.value < 0) return '未选择';
  
  const date = availableDates.value[selectedDate.value];
  const time = availableTimes.value[selectedTime.value];
  
  return `2023年10月${date.day}日（${date.weekday}）${time.slot}`;
}

// 下一步
function nextStep() {
  if (currentStep.value === 1) {
    if (selectedTime.value === -1) {
      uni.showToast({
        title: '请选择预约时间',
        icon: 'none'
      });
      return;
    }
  }
  
  if (currentStep.value < 4) {
    currentStep.value++;
  }
}

// 上一步
function prevStep() {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
}

// 返回上一页
function goBack() {
  uni.navigateBack();
}

// 确认支付
function confirmPayment() {
  uni.showLoading({
    title: '处理支付中...'
  });
  
  // 模拟支付过程
  setTimeout(() => {
    uni.hideLoading();
    nextStep();
  }, 1500);
}

// 跳转到消息中心
function goToMessages() {
  uni.switchTab({
    url: '/pages/messages/messages'
  });
}

// 返回首页
function goToHome() {
  uni.switchTab({
    url: '/pages/home/home'
  });
}
</script>

<style lang="scss">
.container {
  background-color: #f5f7fa;
  min-height: 100vh;
  padding-bottom: 30px;
}

// 页面标题
.page-title {
  text-align: center;
  padding: 20px 0;
  
  .title {
    font-size: 20px;
    font-weight: bold;
    color: #333;
  }
  
  .subtitle {
    font-size: 14px;
    color: #666;
    margin-top: 5px;
  }
}

// 预约卡片
.booking-card {
  background-color: #fff;
  margin: 0 15px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  padding: 20px;
}

// 步骤指示器
.steps-indicator {
  display: flex;
  justify-content: space-between;
  position: relative;
  margin-bottom: 25px;
  
  &::before {
    content: '';
    position: absolute;
    top: 15px;
    left: 15px;
    right: 15px;
    height: 1px;
    background-color: #eee;
    z-index: 1;
  }
  
  .step {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    z-index: 2;
    
    .step-number {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background-color: #eee;
      color: #999;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      margin-bottom: 8px;
      font-size: 14px;
    }
    
    .step-name {
      font-size: 12px;
      color: #999;
    }
    
    &.active {
      .step-number {
        background-color: #4a6bff;
        color: white;
      }
      
      .step-name {
        color: #4a6bff;
        font-weight: 500;
      }
    }
    
    &.completed {
      .step-number {
        background-color: #52c41a;
        color: white;
      }
    }
  }
}

// 表单部分
.form-section {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
    margin-bottom: 0;
  }
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  
  .uni-icon {
    margin-right: 8px;
    font-size: 18px;
  }
}

// 日期选择器
.date-selector {
  display: flex;
  overflow-x: auto;
  padding-bottom: 10px;
  
  .date-item {
    min-width: 60px;
    padding: 10px 0;
    background-color: #f8f9fa;
    border-radius: 8px;
    margin-right: 10px;
    text-align: center;
    border: 1px solid transparent;
    
    &.selected {
      background-color: #eef1ff;
      border-color: #4a6bff;
    }
    
    .date-day {
      font-size: 18px;
      font-weight: bold;
      color: #333;
    }
    
    .date-weekday {
      font-size: 12px;
      color: #666;
      margin-top: 2px;
    }
  }
}

// 时间选择器
.time-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  
  .time-item {
    padding: 8px 12px;
    background-color: #f8f9fa;
    border-radius: 8px;
    font-size: 13px;
    border: 1px solid transparent;
    
    &.selected {
      background-color: #eef1ff;
      border-color: #4a6bff;
      color: #4a6bff;
    }
    
    &.disabled {
      color: #ccc;
      background-color: #f5f5f5;
    }
  }
}

// 老师卡片
.teacher-card {
  background-color: #f8faff;
  border-radius: 8px;
  padding: 15px;
  display: flex;
  align-items: flex-start;
  
  .teacher-avatar {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    overflow: hidden;
    margin-right: 15px;
    
    image {
      width: 100%;
      height: 100%;
    }
  }
  
  .teacher-info {
    flex: 1;
    
    .teacher-name {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 5px;
    }
    
    .teacher-bio {
      font-size: 13px;
      color: #666;
      margin-bottom: 8px;
    }
    
    .teacher-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      font-size: 12px;
      color: #666;
    }
  }
}

// 表单输入
.form-group {
  margin-bottom: 15px;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.form-input {
  width: 100%;
  background-color: #f8f9fa;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
}

// 支付部分
.coupon-selector {
  display: flex;
  
  .form-input {
    flex: 1;
    border-radius: 8px 0 0 8px;
  }
  
  .apply-button {
    padding: 0 15px;
    background-color: #4a6bff;
    color: white;
    border-radius: 0 8px 8px 0;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

// 订单摘要
.order-summary {
  background-color: #f8faff;
  border-radius: 8px;
  padding: 15px;
  
  .summary-item {
    display: flex;
    margin-bottom: 12px;
    font-size: 14px;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .summary-label {
      width: 80px;
      color: #666;
    }
    
    .summary-value {
      flex: 1;
      color: #333;
    }
  }
}

// 支付信息
.payment-summary {
  background-color: #f8faff;
  border-radius: 8px;
  padding: 15px;
  
  .payment-item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    font-size: 14px;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  .payment-total {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px dashed #eee;
    font-weight: bold;
    
    .amount {
      color: #ff6b4a;
      font-size: 18px;
    }
  }
}

// 支付方式
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 10px;
  
  .payment-method {
    border: 1px solid #eee;
    border-radius: 8px;
    padding: 15px;
    display: flex;
    align-items: center;
    
    &.selected {
      border-color: #4a6bff;
      background-color: #f0f3ff;
    }
    
    .payment-icon {
      font-size: 20px;
      margin-right: 10px;
    }
    
    .payment-method-name {
      font-size: 14px;
    }
  }
}

// 确认部分
.confirmation-card {
  text-align: center;
  padding: 30px 15px;
  
  .confirmation-icon {
    font-size: 50px;
    margin-bottom: 20px;
  }
  
  .confirmation-title {
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 15px;
  }
  
  .confirmation-message {
    font-size: 14px;
    color: #666;
    margin-bottom: 25px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
}

// 按钮
.form-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  
  &.center {
    justify-content: center;
    gap: 15px;
  }
  
  .btn {
    flex: 1;
    height: 40px;
    line-height: 40px;
    text-align: center;
    border-radius: 8px;
    font-size: 15px;
    
    &.btn-primary {
      background-color: #4a6bff;
      color: white;
    }
    
    &.btn-outline {
      background-color: white;
      color: #4a6bff;
      border: 1px solid #4a6bff;
    }
  }
}
</style>
