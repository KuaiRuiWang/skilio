<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-title">
      <text class="title">{{ pageTitle }}</text>
      <text class="subtitle">{{ pageSubtitle }}</text>
    </view>
    
    <!-- 预约卡片 -->
    <view class="booking-card">
      <!-- 步骤指示器 -->
      <view class="steps-indicator" v-if="skillInfo.type === 'teach'">
        <view :class="['step', currentStep >= 1 ? 'active' : '', currentStep > 1 ? 'completed' : '']">
          <view class="step-number">1</view>
          <view class="step-name">确认信息</view>
        </view>
        <view :class="['step', currentStep >= 2 ? 'active' : '', currentStep > 2 ? 'completed' : '']">
          <view class="step-number">2</view>
          <view class="step-name">支付订单</view>
        </view>
        <view :class="['step', currentStep >= 3 ? 'active' : '']">
          <view class="step-number">3</view>
          <view class="step-name">完成预约</view>
        </view>
      </view>
      
      <!-- 学习类型的步骤指示器 -->
      <view class="steps-indicator" v-else>
        <view :class="['step', currentStep >= 1 ? 'active' : '', currentStep > 1 ? 'completed' : '']">
          <view class="step-number">1</view>
          <view class="step-name">确认信息</view>
        </view>
        <view :class="['step', currentStep >= 2 ? 'active' : '']">
          <view class="step-number">2</view>
          <view class="step-name">完成收益</view>
        </view>
      </view>
      
      <!-- 步骤1：确认信息 -->
      <view v-if="currentStep === 1">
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
              <text class="summary-label">课程类型</text>
              <text class="summary-value">{{skillInfo.type === 'teach' ? '教学课程' : '学习需求'}}</text>
            </view>
            <view class="summary-item" v-if="skillInfo.categoryName && skillInfo.categoryName !== 'undefined'">
              <text class="summary-label">课程分类</text>
              <text class="summary-value">{{skillInfo.categoryName}}</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">{{ skillInfo.type === 'teach' ? '授课老师' : '学习者' }}</text>
              <text class="summary-value">{{skillInfo.userName}}</text>
            </view>
            <view class="summary-item user-id-item" v-if="skillInfo.userId">
              <text class="summary-label">用户ID</text>
              <text class="summary-value id-value">{{skillInfo.userId}}</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">上课时间</text>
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
        
        <!-- 老师信息 -->
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">👨‍🏫</text>
            <text>{{ skillInfo.type === 'teach' ? '老师' : '学习者' }}信息</text>
          </view>
          <view class="teacher-card">
            <view class="teacher-avatar">
              <image :src="skillInfo.userImage || '/static/profile/user.png'" mode="aspectFill"></image>
            </view>
            <view class="teacher-info">
              <view class="teacher-name">{{ skillInfo.userName }}</view>
              <view class="teacher-bio">{{ getTeacherBio() }}</view>
              <view class="teacher-stats">
                <text class="teacher-stat" v-if="skillInfo.teachCount !== undefined">教授课程: {{ skillInfo.teachCount }}</text>
                <text class="teacher-stat" v-if="skillInfo.learnCount !== undefined">学习课程: {{ skillInfo.learnCount }}</text>
              </view>
              <view class="teacher-id" v-if="skillInfo.userId">
                <text>用户ID: {{ skillInfo.userId }}</text>
              </view>
            </view>
          </view>
        </view>
        
        <!-- 留言 -->
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">💬</text>
            <text>{{ skillInfo.type === 'teach' ? '留言给老师' : '留言给学员' }}（选填）</text>
          </view>
          <view class="form-group message-group">
            <textarea class="form-input message-input" 
                      :placeholder="skillInfo.type === 'teach' ? '有什么想提前告知老师的，可以在这里留言...' : '有什么想提前告知学员的，可以在这里留言...'" 
                      v-model="message"
                      maxlength="200"></textarea>
            <view class="character-count">{{ message.length }}/200</view>
          </view>
        </view>
        
        <!-- 费用信息 -->
        <view class="form-section">
          <view class="section-title">
            <text class="uni-icon">💰</text>
            <text>{{ skillInfo.type === 'teach' ? '费用信息' : '收益信息' }}</text>
          </view>
          <view class="payment-summary" :class="{ 'earning-summary': skillInfo.type === 'learn' }">
            <view class="payment-item">
              <text class="label">{{ skillInfo.type === 'teach' ? '课程费用' : '课程收益' }}</text>
              <text class="value">{{ skillInfo.price }}币 × 1小时</text>
            </view>
            <view class="payment-item" v-if="discount > 0 && skillInfo.type === 'teach'">
              <text class="label">优惠券</text>
              <text class="value">-{{ discount }}币</text>
            </view>
            <view class="payment-total">
              <text class="label">{{ skillInfo.type === 'teach' ? '总计' : '总收益' }}</text>
              <text class="amount" :class="{ 'earning-amount': skillInfo.type === 'learn' }">{{ totalAmount }}币</text>
            </view>
          </view>
        </view>
        
        <!-- 使用优惠券 (仅限教学类型) -->
        <view class="form-section" v-if="skillInfo.type === 'teach'">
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
          <button class="btn btn-outline" @click="goBack">返回</button>
          <button class="btn btn-primary" @click="nextStep">
            {{ skillInfo.type === 'teach' ? '下一步' : '确认收益' }}
          </button>
        </view>
      </view>
      
      <!-- 步骤2：支付订单 (仅对教学类型) -->
      <view v-if="currentStep === 2 && skillInfo.type === 'teach'">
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
            <view class="payment-item">
              <text class="label">课程费用</text>
              <text class="value">{{skillInfo.price}}币 × 1小时</text>
            </view>
            <view class="payment-item" v-if="discount > 0">
              <text class="label">优惠券</text>
              <text class="value">-{{discount}}币</text>
            </view>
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
      
      <!-- 步骤2：完成收益 (仅对学习类型) -->
      <view v-if="currentStep === 2 && skillInfo.type === 'learn'">
        <view class="confirmation-card">
          <view class="confirmation-icon">✅</view>
          <view class="confirmation-title">收益确认成功！</view>
          <view class="confirmation-message">
            <text>你已确认接受 {{skillInfo.title}} 课程预约</text>
            <text>将获得 {{skillInfo.price}} 技能币收益</text>
            <text v-if="skillInfo.userId">用户ID: {{skillInfo.userId}}</text>
            <text>您可以在消息中心与学员沟通具体上课时间</text>
          </view>
          <view class="form-actions center">
            <button class="btn btn-outline" @click="goToMessages">去消息中心</button>
            <button class="btn btn-primary" @click="goToHome">返回首页</button>
          </view>
        </view>
      </view>
      
      <!-- 步骤3：完成预约 (仅对教学类型) -->
      <view v-if="currentStep === 3 && skillInfo.type === 'teach'">
        <view class="confirmation-card">
          <view class="confirmation-icon">✅</view>
          <view class="confirmation-title">预约成功！</view>
          <view class="confirmation-message">
            <text>你已成功预约 {{skillInfo.title}} 课程</text>
            <text v-if="skillInfo.type === 'teach'">已向老师 {{skillInfo.userName}} 发送预约请求</text>
            <text v-else>已向学习者 {{skillInfo.userName}} 发送预约请求</text>
            <text v-if="skillInfo.userId">用户ID: {{skillInfo.userId}}</text>
            <text>您可以在消息中心与对方沟通具体上课时间</text>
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
import { ref, computed, nextTick } from 'vue';
import { onLoad, onUnload } from '@dcloudio/uni-app';
import { createOrder } from '@/api/order.js';
import { createSessions } from '@/api/chat.js';
import WebSocketClient from '@/utils/websocket.js';
import config from '@/config/index.js';

// 页面标题
const pageTitle = computed(() => {
  return skillInfo.value.type === 'teach' ? '预约交易' : '收益确认';
});

const pageSubtitle = computed(() => {
  return skillInfo.value.type === 'teach' 
    ? '确认信息并完成支付，开始你的技能学习之旅' 
    : '确认信息并接受预约，开始获得技能币收益';
});

// 当前步骤 - 教学类型从确认信息开始，学习类型直接从确认收益开始
const currentStep = ref(1);

// 技能信息
const skillInfo = ref({
  id: '',
  title: '',
  userImage: '',
  userName: '',
  price: 0,
  type: '',
  categoryName: '',
  userId: null,
  teachCount: 0,
  learnCount: 0,
  courseType: null
});

// 支付相关
const serviceFee = ref(0); // 设置为0表示没有服务费
const discount = ref(0);
const couponCode = ref('');
const message = ref('');
const paymentMethod = ref('coins');

// 计算总金额
const totalAmount = computed(() => {
  // 学习类型直接返回课程价格作为收益
  if (skillInfo.value.type === 'learn') {
    return skillInfo.value.price;
  }
  
  // 教学类型减去折扣
  return skillInfo.value.price + serviceFee.value - discount.value;
});

// 日期和时间选择变量 - 保留但不在界面显示，用于getSelectedDateTime函数
const selectedDate = ref(2);
const selectedTime = ref(4);
const availableDates = ref([
  { day: '23', weekday: '周一' },
  { day: '24', weekday: '周二' },
  { day: '25', weekday: '周三' },
  { day: '26', weekday: '周四' },
  { day: '27', weekday: '周五' },
  { day: '28', weekday: '周六' },
  { day: '29', weekday: '周日' }
]);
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

// 订单和会话相关
const orderId = ref(null);
const loading = ref(false);
const wsClient = ref(null);
const currentUserId = ref(null);

// 页面加载
onLoad((options) => {
  if (options) {
    console.log('Booking页面接收到的参数:', options);
    
    skillInfo.value = {
      id: options.id || '',
      title: decodeURIComponent(options.title || '未知技能'),
      userImage: decodeURIComponent(options.userImage || ''),
      userName: decodeURIComponent(options.userName || '未知用户'),
      price: parseInt(options.price || 20),
      type: options.type || 'teach',
      categoryName: decodeURIComponent(options.categoryName || ''),
      userId: options.userId ? parseInt(options.userId) : null,
      teachCount: options.teachCount ? parseInt(options.teachCount) : 0,
      learnCount: options.learnCount ? parseInt(options.learnCount) : 0,
      courseType: options.courseType ? parseInt(options.courseType) : (options.type === 'teach' ? 1 : 0)
    };
    
    // 初始化WebSocket
    initWebSocket();
  }
});

// 初始化WebSocket连接
const initWebSocket = () => {
  if (!wsClient.value) {
    // 获取当前用户ID
    const userInfo = uni.getStorageSync('userInfo');
    const userId = userInfo?.id;
    if (!userId) {
      console.error('未找到用户ID，无法初始化WebSocket');
      return;
    }
    
    // 保存当前用户ID
    currentUserId.value = userId;
    
    // 创建WebSocket客户端
    wsClient.value = new WebSocketClient({
      url: config.wsUrl + '/websocket',
      reconnectInterval: 5000,
      maxReconnectAttempts: 5,
      header: { 'userId': userId }
    });
    
    // 设置消息处理回调
    wsClient.value.onMessage((data) => {
      console.log('Received WebSocket message:', data);
      try {
        // 处理收到的消息（例如聊天通知）
        if (typeof data === 'string') {
          try {
            data = JSON.parse(data);
          } catch (e) {
            console.error('无法解析WebSocket消息:', e);
          }
        }
        
        // 根据消息类型处理
        if (data && (data.type === 'order_status_updated' || data.type === 'chat_created')) {
          // 处理订单消息
          if (data.type === 'order_status_updated') {
            handleOrderStatusUpdate(data.status);
          } else if (data.type === 'chat_created') {
            uni.showToast({
              title: '聊天会话已创建',
              icon: 'success'
            });
          }
        } else {
          // 忽略其他类型消息
          console.log('忽略非订单相关消息');
        }
      } catch (err) {
        console.error('处理WebSocket消息出错:', err);
      }
    });
    
    // 连接WebSocket
    wsClient.value.connect();
  }
};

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
  let role = '';
  
  if (skillInfo.value.type === 'teach') {
    role = '教师';
  } else {
    role = '学习者';
  }
  
  if (skillInfo.value.categoryName && skillInfo.value.categoryName !== 'undefined') {
    return `${skillInfo.value.categoryName}${role}`;
  } else if (skillInfo.value.title) {
    return `${skillInfo.value.title.substring(0, 4)}${role}`;
  }
  
  return `专业${role}`;
}

// 获取选中的日期和时间
function getSelectedDateTime() {
  // 由于跳过了时间选择，返回一个默认文案
  return "预约后协商确定具体时间";
}

// 直接通知接收方有新会话
function notifyMessagePage() {
  console.log('直接通知消息页面刷新列表');
  
  // 尝试多种方式通知接收方
  
  // 1. 全局事件通知
  uni.$emit('refreshChatList', {
    toUserId: skillInfo.value.userId,
    fromUserId: currentUserId.value,
    courseId: skillInfo.value.id,
    timestamp: Date.now()
  });
  
  // 2. 全局变量标记
  getApp().globalData = getApp().globalData || {};
  getApp().globalData.needRefreshChatList = true;
  getApp().globalData.lastRefreshTime = Date.now();
  
  // 3. 存储到本地，供message页面检查
  try {
    uni.setStorageSync('needRefreshChatList', true);
    uni.setStorageSync('lastChatRefreshTime', Date.now());
  } catch (e) {
    console.error('保存刷新标记失败:', e);
  }
  
  console.log('已通过多种方式通知接收方刷新聊天列表');
}

// 下一步
function nextStep() {
  // 如果是学习类型，直接创建订单并确认收益
  if (skillInfo.value.type === 'learn') {
    createBookingOrder(true);
    return;
  }
  
  // 如果是教学类型并且在第一步，进入创建订单步骤
  if (currentStep.value === 1) {
    currentStep.value++;
  }
  // 如果在第二步，创建订单
  else if (currentStep.value === 2) {
    createBookingOrder(true);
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

// 创建聊天会话
async function createChatSession() {
  try {
    console.log('创建聊天会话 - 技能信息:', JSON.stringify(skillInfo.value));
    
    // 获取对方用户ID
    const toUserId = skillInfo.value.userId;
    console.log('对方用户ID:', toUserId, typeof toUserId);
    
    if (!toUserId) {
      console.error('对方用户ID为空，无法创建聊天会话');
      
      // 尝试从订单响应中获取对方ID
      if (skillInfo.value.type === 'teach') {
        // 如果是教学类型，对方是老师(userSellId)
        const sellerId = orderId.value ? uni.getStorageSync(`order_${orderId.value}_sellerid`) : null;
        if (sellerId) {
          console.log('从订单中找到卖家ID:', sellerId);
          return await createChatSessionWithId(sellerId);
        }
      } else {
        // 如果是学习类型，对方是学生(userBuyId)
        const buyerId = orderId.value ? uni.getStorageSync(`order_${orderId.value}_buyerid`) : null;
        if (buyerId) {
          console.log('从订单中找到买家ID:', buyerId);
          return await createChatSessionWithId(buyerId);
        }
      }
      
      uni.showModal({
        title: '提示',
        content: '无法创建聊天会话，对方用户ID为空',
        showCancel: false
      });
      return false;
    }
    
    return await createChatSessionWithId(toUserId);
  } catch (err) {
    console.error('创建聊天会话异常:', err);
    return false;
  }
}

// 使用指定用户ID创建聊天会话
async function createChatSessionWithId(toUserId) {
  try {
    if (!toUserId) {
      console.error('传入的用户ID为空');
      return false;
    }
    
    // 构建会话数据 - 根据CreateSessionsDTO类定义
    const sessionData = {
      courseId: skillInfo.value.id,
      toUserId: parseInt(toUserId), // 确保是整数类型
      ordersId: orderId.value, // 添加订单ID
      message: message.value || `您好，我对"${skillInfo.value.title}"${skillInfo.value.type === 'teach' ? '课程' : '需求'}很感兴趣，已预约成功。`
    };
    
    console.log('创建会话请求数据:', sessionData);
    
    // 创建聊天会话
    const res = await createSessions(sessionData);
    console.log('创建会话响应:', res);
    
    if (res && res.code === 1) {
      console.log('聊天会话创建成功:', res);
      
      // 如果服务器返回了sessionId，记录下来供后续使用
      const sessionId = res.data;
      
      // WebSocket通知
      if (wsClient.value && wsClient.value.isConnected && sessionId) {
        try {
          wsClient.value.send(JSON.stringify({
            type: 'chat_created',
            toUserId: toUserId,
            fromUserId: currentUserId.value,
            courseId: skillInfo.value.id,
            sessionId: sessionId,
            courseName: skillInfo.value.title,
            message: sessionData.message
          }));
          console.log('已发送会话创建WebSocket通知');
        } catch (err) {
          console.error('发送WebSocket通知失败:', err);
        }
      }
      
      // 触发全局事件，通知其他页面刷新聊天列表
      try {
        console.log('触发全局聊天列表刷新事件');
        uni.$emit('refreshChatList', {
          sessionId: sessionId,
          fromUserId: currentUserId.value,
          toUserId: toUserId
        });
      } catch (err) {
        console.error('触发全局事件失败:', err);
      }
      
      // 直接通知消息页面刷新列表
      notifyMessagePage();
      
      return true;
    } else {
      console.error('创建聊天会话失败:', res);
      return false;
    }
  } catch (err) {
    console.error('创建会话异常:', err);
    return false;
  }
}

// 创建订单
async function createBookingOrder(autoConfirm = false) {
  loading.value = true;
  
  try {
    // 构建订单数据
    const orderData = {
      courseId: skillInfo.value.id,
      transactionMethod: paymentMethod.value || 'coins' // 默认使用技能币支付
    };
    
    console.log('创建订单请求数据:', orderData);
    
    // 创建订单（后端会自动处理支付）
    const res = await createOrder(orderData);
    console.log('创建订单响应:', res);
    
    if (res && res.code === 1 && res.data) {
      console.log('订单创建成功:', res);
      orderId.value = res.data.id; // 订单ID
      
      // 尝试保存买家和卖家ID，以便后续创建聊天会话使用
      if (res.data.userSellId) {
        uni.setStorageSync(`order_${res.data.id}_sellerid`, res.data.userSellId);
      }
      if (res.data.userBuyId) {
        uni.setStorageSync(`order_${res.data.id}_buyerid`, res.data.userBuyId);
      }
      
      // 尝试获取对方用户ID（如果skillInfo中没有）
      if (!skillInfo.value.userId) {
        if (skillInfo.value.type === 'teach' && res.data.userSellId) {
          // 如果是教学类型，我们需要卖家ID（老师）
          skillInfo.value.userId = res.data.userSellId;
          console.log('从订单中更新老师ID:', skillInfo.value.userId);
        } else if (skillInfo.value.type === 'learn' && res.data.userBuyId) {
          // 如果是学习类型，我们需要买家ID（学生）
          skillInfo.value.userId = res.data.userBuyId;
          console.log('从订单中更新学生ID:', skillInfo.value.userId);
        }
      }
      
      // 创建聊天会话
      const chatCreated = await createChatSession();
      
      // 无论聊天创建成功与否，都尝试通知一次消息页面
      notifyMessagePage();
      
      if (chatCreated) {
        uni.showToast({
          title: skillInfo.value.type === 'teach' ? '预约成功' : '收益确认成功',
          icon: 'success'
        });
        
        // 进入最后一步
        currentStep.value = skillInfo.value.type === 'teach' ? 3 : 2;
      } else {
        uni.showToast({
          title: skillInfo.value.type === 'teach' ? 
            '预约成功，但聊天创建失败' : 
            '收益确认成功，但聊天创建失败',
          icon: 'none'
        });
        // 仍然进入最后一步
        currentStep.value = skillInfo.value.type === 'teach' ? 3 : 2;
      }
    } else {
      uni.showToast({
        title: res?.msg || '创建订单失败，请重试',
        icon: 'none'
      });
      console.error('订单创建失败:', res);
    }
  } catch (err) {
    console.error('创建订单异常:', err);
    uni.showToast({
      title: '创建订单失败，请重试',
      icon: 'none'
    });
  } finally {
    loading.value = false;
  }
}

// 处理订单状态更新
function handleOrderStatusUpdate(status) {
  // 状态码: 1-待支付 2-已支付 3-已完成 4-已取消
  switch (status) {
    case 2: // 已支付
      if (currentStep.value < 3 && skillInfo.value.type === 'teach') {
        // 支付成功，进入下一步
        uni.showToast({
          title: '支付成功',
          icon: 'success'
        });
        currentStep.value = 3;
      }
      break;
    case 3: // 已完成
      uni.showToast({
        title: '订单已完成',
        icon: 'success'
      });
      break;
    case 4: // 已取消
      uni.showToast({
        title: '订单已取消',
        icon: 'none'
      });
      break;
    default:
      break;
  }
}

// 确认支付 - 修改为直接创建订单
function confirmPayment() {
  createBookingOrder(true);
}

// 跳转到消息中心
function goToMessages() {
  uni.switchTab({
    url: '/pages/message/message'
  });
}

// 返回首页
function goToHome() {
  uni.switchTab({
    url: '/pages/home/home'
  });
}

// 页面卸载
onUnload(() => {
  // 清除WebSocket回调，避免内存泄漏
  if (wsClient.value) {
    wsClient.value.resetCallbacks();
  }
});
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
  position: relative;
  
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
  box-sizing: border-box;
}

textarea.form-input {
  min-height: 100px;
  height: 100px;
  line-height: 1.5;
  padding-bottom: 30px;
}

.character-count {
  position: absolute;
  bottom: 10px;
  right: 12px;
  font-size: 12px;
  color: #999;
  background-color: transparent;
  padding: 2px 4px;
  border-radius: 4px;
  z-index: 1;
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

.teacher-id {
  margin-top: 8px;
  padding: 5px 0;
  font-size: 13px;
  color: #666;
  border-top: 1px dashed #eee;
}

.confirmation-message text {
  display: block;
  margin-bottom: 5px;
}

.confirmation-message text:nth-child(3) {
  margin-top: 5px;
  color: #666;
  font-size: 14px;
}

.user-id-item {
  margin: 5px 0;
  padding: 8px 0;
  border-top: 1px dashed #eee;
  border-bottom: 1px dashed #eee;
}

.id-value {
  word-break: break-all;
  font-family: monospace;
}

.earning-summary {
  background-color: #f0f9eb;
  border: 1px solid #e1f3d8;
}

.earning-amount {
  color: #52c41a !important;
}

.message-group {
  position: relative;
  margin-bottom: 20px;
}

.message-input {
  width: 100%;
  min-height: 100px;
  padding: 12px;
  box-sizing: border-box;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  background-color: #f8f9fa;
  font-size: 14px;
  line-height: 1.5;
}
</style>
