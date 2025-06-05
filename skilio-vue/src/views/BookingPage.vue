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
          <el-step title="确认信息"></el-step>
          <el-step title="支付订单"></el-step>
          <el-step title="完成预约"></el-step>
        </el-steps>

        <!-- 步骤1：确认信息 -->
        <div v-if="currentStep === 0">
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
              <div class="payment-total">
                <div class="label">总计</div>
                <div class="amount">{{ price }}币</div>
              </div>
            </div>
          </div>

          <div class="form-actions">
            <el-button class="btn-outline" @click="goBack">返回</el-button>
            <el-button type="primary" class="btn-primary" @click="nextStep">下一步</el-button>
          </div>
        </div>

        <!-- 步骤2：支付订单 -->
        <div v-if="currentStep === 1">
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
                <div class="amount">{{ price }}币</div>
              </div>
            </div>
          </div>

          <div class="form-actions">
            <el-button class="btn-outline" @click="prevStep">上一步</el-button>
            <el-button type="primary" class="btn-primary" @click="confirmPayment">确认支付</el-button>
          </div>
        </div>

        <!-- 步骤3：完成预约 -->
        <div v-if="currentStep === 2">
          <div class="confirmation-card">
            <el-icon class="confirmation-icon">
              <CircleCheckFilled />
            </el-icon>
            <div class="confirmation-title">预约成功！</div>
            <div class="confirmation-message">
              你已成功预约 {{ skillTitle }} 课程<br>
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
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  InfoFilled,
  Coin,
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
const skillId = ref(route.query.id as string || '')
const skillTitle = ref(decodeURIComponent(route.query.courseName as string || ''))
const price = ref(Number(route.query.skillCoins) || 0)

// 老师信息
const teacher = ref({
  name: route.query.teacherName as string || '',
  avatar: route.query.teacherAvatar as string || 'https://randomuser.me/api/portraits/men/42.jpg',
  bio: route.query.teacherBio as string || ''
})

// 支付方式
const paymentMethods = ref([
  { label: '技能币支付', value: 'coin' },
  { label: '支付宝', value: 'alipay' },
  { label: '微信支付', value: 'wechat' }
])
const selectedPaymentMethod = ref('coin')

// 选择支付方式
const selectPaymentMethod = (method: string) => {
  selectedPaymentMethod.value = method
}

// 下一步
const nextStep = () => {
  if (currentStep.value < 2) {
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

// 验证必要的参数是否存在
onMounted(() => {
  if (!skillId.value || !skillTitle.value || !price.value) {
    ElMessage.error('缺少必要的课程信息')
    router.push('/discover')
    return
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