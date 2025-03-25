<template>
  <view class="container">
    
    
    <!-- 设置内容区 -->
    <view class="settings-container">
      <!-- 设置菜单 -->
      <scroll-view scroll-x="true" class="settings-menu" show-scrollbar="false">
        <view 
          class="settings-menu-item" 
          v-for="(item, index) in menuItems" 
          :key="index"
          :class="{ active: activeTab === item.id }"
          @tap="switchTab(item.id)"
        >
          <uni-icons :type="item.icon" size="18" :color="activeTab === item.id ? '#4a6bff' : '#555'"></uni-icons>
          <text>{{ item.title }}</text>
        </view>
      </scroll-view>
      
      <!-- 设置内容 -->
      <view class="settings-content">
        <!-- 个人资料设置 -->
        <view class="settings-section" v-if="activeTab === 'profile-settings'">
          <view class="settings-section-title">个人资料设置</view>
          
          <!-- 头像上传 -->
          <view class="avatar-upload">
            <view class="avatar-preview">
              <image src="https://randomuser.me/api/portraits/men/32.jpg" mode="aspectFill"></image>
            </view>
            <view class="avatar-actions">
              <button class="btn btn-avatar">更改头像</button>
              <button class="btn btn-avatar-delete">删除头像</button>
            </view>
          </view>
          
          <!-- 基本信息 -->
          <view class="form-group">
            <text class="form-label">用户名</text>
            <input type="text" class="form-input" value="张三" placeholder="请输入用户名" />
          </view>
          
          <view class="form-group">
            <text class="form-label">昵称</text>
            <input type="text" class="form-input" value="三儿" placeholder="请输入昵称" />
          </view>
          
          <view class="form-group">
            <text class="form-label">个人简介</text>
            <textarea class="form-textarea" value="北京大学计算机科学专业大三学生，热爱编程和设计，擅长前端开发和UI设计，希望在平台上交流学习更多技能。" placeholder="请输入个人简介" />
            <text class="form-helper">简短介绍自己，让其他用户了解你的技能和兴趣</text>
          </view>
          
          <view class="form-group">
            <text class="form-label">所在城市</text>
            <input type="text" class="form-input" value="北京" placeholder="请输入所在城市" />
          </view>
          
          <view class="form-group">
            <text class="form-label">职业</text>
            <input type="text" class="form-input" value="学生" placeholder="请输入职业" />
          </view>
          
          <view class="form-group">
            <text class="form-label">个人主页</text>
            <input type="text" class="form-input" value="https://github.com/zhangsan" placeholder="请输入个人主页" />
            <text class="form-helper">可以是你的GitHub、博客或其他社交媒体链接</text>
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline">取消</button>
            <button class="btn btn-primary">保存更改</button>
          </view>
        </view>
        
        <!-- 账号安全设置 -->
        <view class="settings-section" v-if="activeTab === 'account-settings'">
          <view class="settings-section-title">账号安全</view>
          
          <view class="form-group">
            <text class="form-label">电子邮箱</text>
            <input type="text" class="form-input" value="zhangsan@example.com" placeholder="请输入电子邮箱" />
            <text class="form-helper">用于接收重要通知和找回密码</text>
          </view>
          
          <view class="form-group">
            <text class="form-label">手机号码</text>
            <input type="text" class="form-input" value="133****5678" placeholder="请输入手机号码" />
            <text class="form-helper">用于账号验证和安全保护</text>
          </view>
          
          <view class="form-group">
            <text class="form-label">当前密码</text>
            <input type="password" class="form-input" placeholder="输入当前密码" />
          </view>
          
          <view class="form-group">
            <text class="form-label">新密码</text>
            <input type="password" class="form-input" placeholder="设置新密码" />
          </view>
          
          <view class="form-group">
            <text class="form-label">确认新密码</text>
            <input type="password" class="form-input" placeholder="再次输入新密码" />
          </view>
          
          <view class="form-group">
            <view class="toggle-item">
              <view class="toggle-info">
                <text class="toggle-title">启用两步验证</text>
                <text class="toggle-desc">使用手机验证码或认证应用增强账号安全</text>
              </view>
              <switch color="#4a6bff" :checked="false" />
            </view>
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline">取消</button>
            <button class="btn btn-primary">保存更改</button>
          </view>
        </view>
        
        <!-- 通知设置 -->
        <view class="settings-section" v-if="activeTab === 'notification-settings'">
          <view class="settings-section-title">通知设置</view>
          
          <view class="notification-option" v-for="(option, index) in notificationOptions" :key="index">
            <view class="notification-info">
              <text class="notification-title">{{ option.title }}</text>
              <text class="notification-desc">{{ option.desc }}</text>
            </view>
            <switch color="#4a6bff" :checked="option.checked" />
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline">恢复默认</button>
            <button class="btn btn-primary">保存更改</button>
          </view>
        </view>
        
        <!-- 隐私设置 -->
        <view class="settings-section" v-if="activeTab === 'privacy-settings'">
          <view class="settings-section-title">隐私设置</view>
          
          <view class="notification-option" v-for="(option, index) in privacyOptions" :key="index">
            <view class="notification-info">
              <text class="notification-title">{{ option.title }}</text>
              <text class="notification-desc">{{ option.desc }}</text>
            </view>
            <switch color="#4a6bff" :checked="option.checked" />
          </view>
          
          <view class="form-group" style="margin-top: 20rpx;">
            <text class="form-label">屏蔽列表</text>
            <view class="block-list">
              <text class="empty-hint">您当前没有屏蔽任何用户</text>
            </view>
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline">恢复默认</button>
            <button class="btn btn-primary">保存更改</button>
          </view>
        </view>
        
        <!-- 支付方式设置 -->
        <view class="settings-section" v-if="activeTab === 'payment-settings'">
          <view class="settings-section-title">支付方式</view>
          
          <view class="payment-section">
            <text class="payment-section-subtitle">已绑定的支付方式</text>
            
            <view class="payment-item">
              <view class="payment-info">
                <uni-icons type="wallet" size="24" color="#1890ff"></uni-icons>
                <view class="payment-text">
                  <text class="payment-name">支付宝</text>
                  <text class="payment-account">136****4567</text>
                </view>
              </view>
              <button class="btn btn-small btn-outline">解除绑定</button>
            </view>
            
            <view class="payment-item">
              <view class="payment-info">
                <uni-icons type="weixin" size="24" color="#07c160"></uni-icons>
                <view class="payment-text">
                  <text class="payment-name">微信支付</text>
                  <text class="payment-account">张三</text>
                </view>
              </view>
              <button class="btn btn-small btn-outline">解除绑定</button>
            </view>
          </view>
          
          <view class="payment-section" style="margin-top: 20rpx;">
            <text class="payment-section-subtitle">添加新的支付方式</text>
            
            <view class="form-group">
              <text class="form-label">支付方式类型</text>
              <picker :value="paymentTypeIndex" :range="paymentTypes" @change="onPaymentTypeChange">
                <view class="uni-input">{{ paymentTypes[paymentTypeIndex] }}</view>
              </picker>
            </view>
            
            <view class="form-group">
              <text class="form-label">账户信息</text>
              <input type="text" class="form-input" placeholder="输入账号或卡号" />
            </view>
            
            <view class="form-group">
              <text class="form-label">持卡人姓名</text>
              <input type="text" class="form-input" placeholder="输入持卡人姓名" />
            </view>
            
            <view class="form-group">
              <text class="form-label">手机号码</text>
              <input type="text" class="form-input" placeholder="输入手机号码" />
            </view>
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline">取消</button>
            <button class="btn btn-primary">添加支付方式</button>
          </view>
        </view>
        
        <!-- 账号注销区域 -->
        <view class="settings-section danger-section">
          <view class="settings-section-title danger-title">账号注销</view>
          
          <text class="danger-desc">注销账号将永久删除您的所有数据，包括个人资料、技能记录和交易历史。此操作不可逆，请谨慎操作。</text>
          
          <view class="btn-actions" style="justify-content: flex-start;">
            <button class="btn btn-danger" @tap="deleteAccount">申请注销账号</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      activeTab: 'profile-settings',
      menuItems: [
        { id: 'profile-settings', title: '个人资料', icon: 'person' },
        { id: 'account-settings', title: '账号安全', icon: 'shield' },
        { id: 'notification-settings', title: '通知设置', icon: 'notification' },
        { id: 'privacy-settings', title: '隐私设置', icon: 'locked' },
        { id: 'payment-settings', title: '支付方式', icon: 'wallet' }
      ],
      notificationOptions: [
        { title: '系统通知', desc: '接收系统更新、维护和重要公告', checked: true },
        { title: '匹配提醒', desc: '有新的技能匹配时通知我', checked: true },
        { title: '消息通知', desc: '收到新消息时通知我', checked: true },
        { title: '活动推送', desc: '接收平台活动和优惠信息', checked: false },
        { title: '邮件订阅', desc: '通过邮件接收平台更新和周报', checked: false }
      ],
      privacyOptions: [
        { title: '个人资料可见性', desc: '允许其他用户查看我的个人资料', checked: true },
        { title: '在线状态', desc: '向其他用户显示我的在线状态', checked: true },
        { title: '搜索可见性', desc: '允许其他用户通过搜索找到我', checked: true },
        { title: '技能展示', desc: '公开展示我的技能和评分', checked: true }
      ],
      paymentTypes: ['银行卡', '支付宝', '微信支付'],
      paymentTypeIndex: 0
    }
  },
  onLoad(options) {
    // 检查是否有传入的tab参数
    if (options.tab) {
      this.activeTab = options.tab;
    }
  },
  methods: {
    goBack() {
      uni.navigateBack({
        delta: 1
      });
    },
    switchTab(tabId) {
      this.activeTab = tabId;
    },
    onPaymentTypeChange(e) {
      this.paymentTypeIndex = e.detail.value;
    },
    saveSettings() {
      uni.showToast({
        title: '设置已保存！',
        icon: 'success'
      });
    },
    deleteAccount() {
      uni.showModal({
        title: '确认注销',
        content: '您确定要注销账号吗？此操作不可逆，所有数据将被永久删除。',
        success: (res) => {
          if (res.confirm) {
            uni.showToast({
              title: '申请已提交',
              icon: 'success'
            });
          }
        }
      });
    }
  }
}
</script>

<style lang="scss">
page {
  background-color: #f5f7fa;
}

.container {
  padding-bottom: 30rpx;
}

/* 自定义导航栏 */
.custom-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 30rpx;
  background-color: #fff;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1rpx solid #eee;
}

.nav-left, .nav-right {
  width: 60rpx;
  display: flex;
  align-items: center;
}

.nav-title {
  font-size: 34rpx;
  font-weight: bold;
}

/* 设置区域 */
.settings-container {
  padding: 20rpx;
}

/* 设置菜单 */
.settings-menu {
  display: flex;
  flex-direction: row;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 10rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  white-space: nowrap;
  width: 100%;
  
  &::-webkit-scrollbar {
    display: none;
  }
}

.settings-menu-item {
  display: inline-flex;
  align-items: center;
  padding: 16rpx 30rpx;
  margin: 0 10rpx;
  border-radius: 40rpx;
  transition: all 0.3s;
  
  &.active {
    background-color: #f0f3ff;
    color: #4a6bff;
  }
  
  text {
    font-size: 28rpx;
    margin-left: 10rpx;
  }
}

/* 设置内容 */
.settings-content {
  flex: 1;
}

.settings-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx 20rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.settings-section-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #eee;
}

/* 表单样式 */
.form-group {
  margin-bottom: 25rpx;
}

.form-label {
  display: block;
  margin-bottom: 12rpx;
  font-weight: 500;
  color: #333;
  font-size: 28rpx;
}

.form-input {
  width: 100%;
  height: 80rpx;
  padding: 0 20rpx;
  border: 1rpx solid #ddd;
  border-radius: 10rpx;
  font-size: 28rpx;
  background-color: #fff;
  box-sizing: border-box;
}

.form-textarea {
  width: 100%;
  height: 180rpx;
  padding: 20rpx;
  border: 1rpx solid #ddd;
  border-radius: 10rpx;
  font-size: 28rpx;
  background-color: #fff;
  box-sizing: border-box;
}

.form-helper {
  font-size: 24rpx;
  color: #666;
  margin-top: 10rpx;
  display: block;
}

/* 头像上传 */
.avatar-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 40rpx;
}

.avatar-preview {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  overflow: hidden;
  border: 4rpx solid #f0f3ff;
  margin-bottom: 30rpx;
  
  image {
    width: 100%;
    height: 100%;
  }
}

.avatar-actions {
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 30rpx;
}

.btn-avatar {
  background-color: #f0f3ff;
  color: #4a6bff;
  border: none;
  font-size: 26rpx;
  height: 70rpx;
  min-width: 140rpx;
}

.btn-avatar-delete {
  background-color: #ffefef;
  color: #f56c6c;
  border: none;
  font-size: 26rpx;
  height: 70rpx;
  min-width: 140rpx;
}

/* 按钮样式 */
.btn {
  padding: 20rpx 40rpx;
  border-radius: 12rpx;
  font-size: 28rpx;
  font-weight: 500;
  text-align: center;
  line-height: 1.4;
  height: 80rpx;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 160rpx;
  max-width: 320rpx;
}

.btn-primary {
  background-color: #4a6bff;
  color: white;
  border: none;
}

.btn-outline {
  background-color: transparent;
  color: #4a6bff;
  border: 1rpx solid #4a6bff;
}

.btn-danger {
  background-color: #f56c6c;
  color: white;
  border: none;
}

.btn-small {
  padding: 12rpx 24rpx;
  font-size: 24rpx;
  height: 60rpx;
  min-width: 120rpx;
}

.delete-btn {
  color: #f56c6c;
  border-color: #f56c6c;
}

.btn-actions {
  display: flex;
  justify-content: flex-end;
  gap: 30rpx;
  margin-top: 40rpx;
}

/* 通知选项 */
.notification-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
}

.notification-info {
  flex: 1;
  padding-right: 20rpx;
}

.notification-title {
  font-size: 28rpx;
  font-weight: 500;
  display: block;
  margin-bottom: 8rpx;
}

.notification-desc {
  font-size: 24rpx;
  color: #666;
}

/* 切换开关项 */
.toggle-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 0;
}

.toggle-info {
  flex: 1;
  padding-right: 20rpx;
}

.toggle-title {
  font-size: 28rpx;
  font-weight: 500;
  display: block;
  margin-bottom: 8rpx;
}

.toggle-desc {
  font-size: 24rpx;
  color: #666;
}

/* 屏蔽列表 */
.block-list {
  background-color: #f5f7fa;
  padding: 30rpx;
  border-radius: 10rpx;
  text-align: center;
}

.empty-hint {
  color: #666;
  font-size: 26rpx;
}

/* 支付方式 */
.payment-section {
  margin-bottom: 30rpx;
}

.payment-section-subtitle {
  font-weight: 500;
  margin-bottom: 15rpx;
  display: block;
  font-size: 28rpx;
}

.payment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  border: 1rpx solid #eee;
  border-radius: 10rpx;
  margin-bottom: 15rpx;
}

.payment-info {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.payment-text {
  display: flex;
  flex-direction: column;
}

.payment-name {
  font-weight: 500;
  font-size: 28rpx;
  margin-bottom: 6rpx;
}

.payment-account {
  font-size: 24rpx;
  color: #666;
}

/* Picker */
.uni-input {
  width: 100%;
  height: 80rpx;
  padding: 0 20rpx;
  border: 1rpx solid #ddd;
  border-radius: 10rpx;
  font-size: 28rpx;
  background-color: #fff;
  box-sizing: border-box;
  display: flex;
  align-items: center;
}

/* 危险区域 */
.danger-section {
  background-color: #fff5f5;
  border: 1rpx solid #fde2e2;
}

.danger-title {
  color: #f56c6c;
  border-bottom-color: #fde2e2;
}

.danger-desc {
  color: #666;
  font-size: 26rpx;
  margin-bottom: 20rpx;
  display: block;
}
</style>
