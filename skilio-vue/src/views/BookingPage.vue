<template>
  <div class="main-content">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-title">
        <h1>预约交易</h1>
        <p>选择时间并完成支付，开始你的技能学习之旅</p>
      </div>

      <!-- 预约卡片 -->
      <div class="booking-card">
        <!-- 步骤指示器 -->
        <el-steps :active="currentStep" finish-status="success" class="steps-indicator">
          <el-step title="选择时间"></el-step>
          <el-step title="确认信息"></el-step>
          <el-step title="支付订单"></el-step>
          <el-step title="完成预约"></el-step>
        </el-steps>

        <!-- 步骤1：选择时间 -->
        <div v-if="currentStep === 0">
          <div class="form-section">
            <h3>
              <el-icon>
                <Calendar />
              </el-icon>
              选择日期
            </h3>
            <div class="date-selector">
              <div v-for="(date, index) in availableDates" :key="index" class="date-item"
                :class="{ 'selected': selectedDate === date.value }" @click="selectDate(date.value)">
                <div class="date-day">{{ date.day }}</div>
                <div class="date-weekday">{{ date.weekday }}</div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3>
              <el-icon>
                <Clock />
              </el-icon>
              选择时间段
            </h3>
            <div class="time-selector">
              <div v-for="(time, index) in availableTimes" :key="index" class="time-item" :class="{
                'selected': selectedTime === time.value,
                'disabled': time.disabled
              }" @click="time.disabled ? null : selectTime(time.value)">
                {{ time.label }}
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3>
              <el-icon>
                <User />
              </el-icon>
              老师信息
            </h3>
            <div class="teacher-card">
              <el-avatar :size="60" :src="teacher.avatar" class="teacher-avatar"></el-avatar>
              <div class="teacher-info">
                <div class="teacher-name">{{ teacher.name }}</div>
                <div class="teacher-bio">{{ teacher.bio }}</div>
                <div class="teacher-stats">
                  <div class="teacher-stat">
                    <el-icon>
                      <Star />
                    </el-icon> {{ teacher.rating }}分
                  </div>
                  <div class="teacher-stat">
                    <el-icon>
                      <User />
                    </el-icon> {{ teacher.students }}名学员
                  </div>
                  <div class="teacher-stat">
                    <el-icon>
                      <Clock />
                    </el-icon> {{ teacher.hours }}小时教学
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3>
              <el-icon>
                <ChatDotRound />
              </el-icon>
              留言给老师（选填）
            </h3>
            <div class="form-group">
              <el-input v-model="message" type="textarea" :rows="3" placeholder="有什么想提前告知老师的，可以在这里留言..."></el-input>
            </div>
          </div>

          <div class="form-actions">
            <el-button class="btn-outline" @click="goBack">返回</el-button>
            <el-button type="primary" class="btn-primary" @click="nextStep">下一步</el-button>
          </div>
        </div>

        <!-- 步骤2：确认信息 -->
        <div v-if="currentStep === 1">
          <div class="form-section">
            <h3>
              <el-icon>
                <InfoFilled />
              </el-icon>
              预约信息确认
            </h3>
            <div class="order-summary">
              <div class="summary-item">
                <div class="summary-label">课程名称</div>
                <div class="summary-value">{{ skillTitle }}</div>
              </div>
              <div class="summary-item">
                <div class="summary-label">授课老师</div>
                <div class="summary-value">{{ teacher.name }}</div>
              </div>
              <div class="summary-item">
                <div class="summary-label">授课时间</div>
                <div class="summary-value">{{ formatBookingTime() }}</div>
              </div>
              <div class="summary-item">
                <div class="summary-label">课程时长</div>
                <div class="summary-value">1小时</div>
              </div>
              <div class="summary-item">
                <div class="summary-label">授课方式</div>
                <div class="summary-value">线上授课（视频会议）</div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3>
              <el-icon>
                <Coin />
              </el-icon>
              费用信息
            </h3>
            <div class="payment-summary">
              <div class="payment-item">
                <div class="label">课程费用</div>
                <div class="value">{{ price }}币 × 1小时</div>
              </div>
              <div class="payment-item">
                <div class="label">平台服务费</div>
                <div class="value">{{ serviceFee }}币</div>
              </div>
              <div class="payment-item">
                <div class="label">优惠券</div>
                <div class="value">-{{ discount }}币</div>
              </div>
              <div class="payment-total">
                <div class="label">总计</div>
                <div class="amount">{{ totalAmount }}币</div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3>
              <el-icon>
                <Ticket />
              </el-icon>
              使用优惠券
            </h3>
            <div class="coupon-selector">
              <el-input v-model="couponCode" placeholder="输入优惠券码"></el-input>
              <el-button @click="applyCoupon">应用</el-button>
            </div>
          </div>

          <div class="form-actions">
            <el-button class="btn-outline" @click="prevStep">上一步</el-button>
            <el-button type="primary" class="btn-primary" @click="nextStep">下一步</el-button>
          </div>
        </div>

        <!-- 步骤3：支付订单 -->
        <div v-if="currentStep === 2">
          <div class="form-section">
            <h3>
              <el-icon>
                <Wallet />
              </el-icon>
              选择支付方式
            </h3>
            <div class="payment-methods">
              <div v-for="(method, index) in paymentMethods" :key="index" class="payment-method"
                :class="{ 'selected': selectedPaymentMethod === method.value }"
                @click="selectPaymentMethod(method.value)">
                <el-icon v-if="method.value === 'coin'">
                  <Coin />
                </el-icon>
                <i v-else-if="method.value === 'alipay'" class="fab fa-alipay"></i>
                <i v-else-if="method.value === 'wechat'" class="fab fa-weixin"></i>
                <div class="payment-method-name">{{ method.label }}</div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3>
              <el-icon>
                <Lock />
              </el-icon>
              交易保障
            </h3>
            <div class="order-summary">
              <div class="summary-item">
                <div class="summary-label">课程未开始</div>
                <div class="summary-value">可随时取消，全额退款</div>
              </div>
              <div class="summary-item">
                <div class="summary-label">课程体验</div>
                <div class="summary-value">如教学质量不佳，可申请退款</div>
              </div>
              <div class="summary-item">
                <div class="summary-label">资金保障</div>
                <div class="summary-value">平台担保交易，确认完成后再付款给老师</div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3>
              <el-icon>
                <Document />
              </el-icon>
              订单摘要
            </h3>
            <div class="payment-summary">
              <div class="payment-total">
                <div class="label">应付金额</div>
                <div class="amount">{{ totalAmount }}币</div>
              </div>
            </div>
          </div>

          <div class="form-actions">
            <el-button class="btn-outline" @click="prevStep">上一步</el-button>
            <el-button type="primary" class="btn-primary" @click="confirmPayment">确认支付</el-button>
          </div>
        </div>

        <!-- 步骤4：完成预约 -->
        <div v-if="currentStep === 3">
          <div class="confirmation-card">
            <el-icon class="confirmation-icon">
              <CircleCheckFilled />
            </el-icon>
            <div class="confirmation-title">预约成功！</div>
            <div class="confirmation-message">
              你已成功预约 {{ skillTitle }} 课程<br>
              上课时间：{{ formatBookingTime() }}<br>
              老师将在课前与你取得联系
            </div>
            <div class="form-actions" style="justify-content: center;">
              <el-button class="btn-outline" @click="goToMessages">去消息中心</el-button>
              <el-button type="primary" class="btn-primary" @click="goToHome">返回首页</el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  Calendar,
  Clock,
  User,
  Star,
  ChatDotRound,
  InfoFilled,
  Coin,
  Ticket,
  Wallet,
  Lock,
  Document,
  CircleCheckFilled
} from '@element-plus/icons-vue'

defineOptions({
  name: 'BookingPage'
})

const route = useRoute()
const router = useRouter()

// 步骤控制
const currentStep = ref(0)

// 课程信息
const skillId = ref(route.query.id as string || '1')
const skillTitle = ref(decodeURIComponent(route.query.title as string || 'Vue.js前端开发入门到精通'))

// 日期和时间选择
const today = new Date()
const availableDates = ref([
  { day: today.getDate(), weekday: '今天', value: today.toISOString().split('T')[0] },
  { day: today.getDate() + 1, weekday: '明天', value: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0] },
  { day: today.getDate() + 1, weekday: '周三', value: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0] },
  { day: today.getDate() + 1, weekday: '周四', value: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0] },
  { day: today.getDate() + 1, weekday: '周五', value: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0] },
  { day: today.getDate() + 1, weekday: '周六', value: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0] },
  { day: today.getDate() + 1, weekday: '周日', value: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0] }
])

const availableTimes = ref([
  { label: '09:00-10:00', value: '09:00-10:00', disabled: true },
  { label: '10:00-11:00', value: '10:00-11:00', disabled: true },
  { label: '11:00-12:00', value: '11:00-12:00', disabled: false },
  { label: '14:00-15:00', value: '14:00-15:00', disabled: false },
  { label: '15:00-16:00', value: '15:00-16:00', disabled: false },
  { label: '16:00-17:00', value: '16:00-17:00', disabled: false },
  { label: '19:00-20:00', value: '19:00-20:00', disabled: false },
  { label: '20:00-21:00', value: '20:00-21:00', disabled: false }
])

const selectedDate = ref(availableDates.value[2].value)
const selectedTime = ref('15:00-16:00')
const message = ref('')

// 老师信息
const teacher = ref({
  name: '张开发',
  avatar: 'https://randomuser.me/api/portraits/men/42.jpg',
  bio: '3年前端开发经验，擅长Vue全家桶、组件化开发、状态管理',
  rating: 4.9,
  students: 12,
  hours: 25
})

// 支付信息
const prices = [20, 15, 25, 30, 10, 12, 18, 22]
const price = ref(20)
const serviceFee = ref(2)
const discount = ref(0)
const couponCode = ref('')

const totalAmount = computed(() => {
  return price.value + serviceFee.value - discount.value
})

// 支付方式
const paymentMethods = ref([
  { label: '技能币支付', value: 'coin' },
  { label: '支付宝', value: 'alipay' },
  { label: '微信支付', value: 'wechat' }
])
const selectedPaymentMethod = ref('coin')

// 选择日期
const selectDate = (date: string) => {
  selectedDate.value = date
}

// 选择时间
const selectTime = (time: string) => {
  selectedTime.value = time
}

// 选择支付方式
const selectPaymentMethod = (method: string) => {
  selectedPaymentMethod.value = method
}

// 应用优惠券
const applyCoupon = () => {
  if (couponCode.value.trim()) {
    // 模拟优惠券验证
    if (couponCode.value === 'FIRST10') {
      discount.value = Math.min(10, price.value)
      ElMessage.success('优惠券应用成功！')
    } else {
      ElMessage.error('无效的优惠券码')
    }
  }
}

// 格式化预约时间
const formatBookingTime = () => {
  const date = new Date(selectedDate.value)
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()

  // 获取星期几
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const weekday = weekdays[date.getDay()]

  return `${year}年${month}月${day}日（${weekday}）${selectedTime.value}`
}

// 下一步
const nextStep = () => {
  if (currentStep.value < 3) {
    currentStep.value++
  }
}

// 上一步
const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

// 确认支付
const confirmPayment = () => {
  // 模拟支付过程
  ElMessage.success('支付成功！')
  nextStep()
}

// 返回上一页
const goBack = () => {
  router.back()
}

// 去消息中心
const goToMessages = () => {
  router.push('/messages')
}

// 返回首页
const goToHome = () => {
  router.push('/')
}

onMounted(() => {
  // 根据 skillId 设置价格
  const skillIdNum = parseInt(skillId.value.toString().split('-')[0])
  const priceIndex = (skillIdNum - 1) % prices.length
  price.value = prices[priceIndex]

  // 计算服务费 (10% 的课程费用)
  serviceFee.value = Math.ceil(price.value * 0.1)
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

/* 预约卡片 */
.booking-card {
  background-color: white;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

/* 步骤指示器 */
.steps-indicator {
  margin-bottom: 30px;
}

/* 表单样式 */
.form-section {
  margin-bottom: 25px;
  padding-bottom: 25px;
  border-bottom: 1px solid #eee;
}

.form-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.form-section h3 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
  display: flex;
  align-items: center;
}

.form-section h3 .el-icon {
  margin-right: 10px;
  color: #4a6bff;
}

.form-group {
  margin-bottom: 20px;
}

.form-group:last-child {
  margin-bottom: 0;
}

/* 日期选择 */
.date-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
}

.date-item {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 12px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  width: calc(20% - 8px);
  min-width: 80px;
}

.date-item:hover {
  border-color: #4a6bff;
  background-color: #f8faff;
}

.date-item.selected {
  border-color: #4a6bff;
  background-color: #f0f3ff;
}

.date-day {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 5px;
}

.date-weekday {
  font-size: 14px;
  color: #666;
}

/* 时间选择 */
.time-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
}

.time-item {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px 15px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
}

.time-item:hover:not(.disabled) {
  border-color: #4a6bff;
  background-color: #f8faff;
}

.time-item.selected {
  border-color: #4a6bff;
  background-color: #f0f3ff;
}

.time-item.disabled {
  color: #ccc;
  background-color: #f5f5f5;
  cursor: not-allowed;
}

/* 老师信息卡片 */
.teacher-card {
  display: flex;
  background-color: #f8faff;
  border-radius: 8px;
  padding: 15px;
  margin-top: 10px;
}

.teacher-avatar {
  margin-right: 15px;
}

.teacher-info {
  flex: 1;
}

.teacher-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 5px;
}

.teacher-bio {
  font-size: 14px;
  color: #666;
  margin-bottom: 5px;
}

.teacher-stats {
  display: flex;
  gap: 10px;
  font-size: 13px;
  color: #999;
}

.teacher-stat {
  display: flex;
  align-items: center;
}

.teacher-stat .el-icon {
  color: #4a6bff;
  margin-right: 5px;
}

/* 支付信息 */
.payment-summary {
  background-color: #f8faff;
  border-radius: 8px;
  padding: 15px;
  margin-top: 10px;
}

.payment-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
}

.payment-total {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px dashed #ddd;
  font-weight: bold;
}

.payment-total .amount {
  color: #ff6b4a;
  font-size: 18px;
}

/* 优惠券选择 */
.coupon-selector {
  display: flex;
  margin-top: 10px;
}

.coupon-selector .el-input {
  flex: 1;
}

.coupon-selector .el-button {
  margin-left: -1px;
  border-radius: 0 4px 4px 0;
}

/* 支付方式 */
.payment-methods {
  display: flex;
  gap: 15px;
  margin-top: 10px;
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
}

.payment-method:hover {
  border-color: #4a6bff;
  background-color: #f8faff;
}

.payment-method.selected {
  border-color: #4a6bff;
  background-color: #f0f3ff;
}

.payment-method .el-icon,
.payment-method i {
  font-size: 24px;
  color: #4a6bff;
  margin-bottom: 10px;
}

.payment-method-name {
  font-size: 14px;
  font-weight: 500;
}

/* 订单摘要 */
.order-summary {
  background-color: #f8faff;
  border-radius: 8px;
  padding: 20px;
  margin-top: 10px;
}

.summary-item {
  display: flex;
  margin-bottom: 12px;
}

.summary-label {
  width: 100px;
  font-weight: 500;
  color: #666;
}

.summary-value {
  flex: 1;
}

/* 按钮 */
.form-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
}

.btn-outline,
.btn-primary {
  padding: 12px 25px;
  font-size: 16px;
}

/* 确认订单 */
.confirmation-card {
  text-align: center;
  padding: 30px 0;
}

.confirmation-icon {
  font-size: 60px;
  color: #52c41a;
  margin-bottom: 20px;
}

.confirmation-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 15px;
}

.confirmation-message {
  font-size: 16px;
  color: #666;
  margin-bottom: 30px;
  line-height: 1.6;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .booking-card {
    padding: 20px;
  }

  .page-title h1 {
    font-size: 24px;
  }

  .date-item {
    width: calc(33.333% - 7px);
  }

  .form-actions {
    flex-direction: column;
    gap: 10px;
  }

  .btn-outline,
  .btn-primary {
    width: 100%;
  }

  .payment-methods {
    flex-direction: column;
  }
}
</style>