<template>
  <div>
    <div class="main-content">
      <div class="container">
        <!-- 页面标题 -->
        <div class="page-title">
          <h1>设置</h1>
          <p>管理您的账户设置、隐私和通知首选项</p>
        </div>

        <!-- 设置内容区 -->
        <div class="settings-container">
          <!-- 设置菜单 -->
          <el-menu class="settings-menu" :default-active="activeMenu" @select="handleMenuSelect">
            <el-menu-item index="profile-settings">
              <el-icon>
                <User />
              </el-icon>
              <span>个人资料</span>
            </el-menu-item>
            <el-menu-item index="account-settings">
              <el-icon>
                <Lock />
              </el-icon>
              <span>账号安全</span>
            </el-menu-item>
            <el-menu-item index="notification-settings">
              <el-icon>
                <Bell />
              </el-icon>
              <span>通知设置</span>
            </el-menu-item>
            <el-menu-item index="privacy-settings">
              <el-icon>
                <Hide />
              </el-icon>
              <span>隐私设置</span>
            </el-menu-item>
            <el-menu-item index="payment-settings">
              <el-icon>
                <CreditCard />
              </el-icon>
              <span>支付方式</span>
            </el-menu-item>
          </el-menu>

          <!-- 设置内容 -->
          <div class="settings-content">
            <!-- 个人资料设置 -->
            <el-card v-show="activeMenu === 'profile-settings'" class="settings-section" v-loading="loading">
              <template #header>
                <h3 class="settings-section-title">个人资料设置</h3>
              </template>

              <!-- 头像上传 -->
              <div class="avatar-upload">
                <div class="avatar-preview">
                  <el-avatar :size="100"
                    :src="userProfile.avatar || 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'" />
                </div>
                <div class="avatar-actions">
                  <el-upload class="avatar-uploader" action="#" :auto-upload="false" :show-file-list="false"
                    :on-change="handleAvatarChange">
                    <el-button>更改头像</el-button>
                  </el-upload>
                  <el-button type="danger" plain @click="removeAvatar">删除头像</el-button>
                </div>
              </div>

              <!-- 基本信息 -->
              <el-form :model="userProfile" label-width="80px">
                <div class="form-row">
                  <el-form-item label="用户名">
                    <el-input v-model="userProfile.username" placeholder="请输入用户名" />
                  </el-form-item>
                  <el-form-item label="昵称">
                    <el-input v-model="userProfile.nickname" placeholder="请输入昵称" />
                  </el-form-item>
                </div>

                <el-form-item label="个人简介">
                  <el-input v-model="userProfile.bio" type="textarea" :rows="4" placeholder="简短介绍自己，让其他用户了解你的技能和兴趣" />
                </el-form-item>

                <div class="form-row">
                  <el-form-item label="所在城市">
                    <el-input v-model="userProfile.city" placeholder="请输入所在城市" />
                  </el-form-item>
                  <el-form-item label="职业">
                    <el-input v-model="userProfile.occupation" placeholder="请输入职业" />
                  </el-form-item>
                </div>

                <el-form-item label="个人主页">
                  <el-input v-model="userProfile.website" placeholder="可以是你的GitHub、博客或其他社交媒体链接" />
                </el-form-item>

                <div class="btn-actions">
                  <el-button @click="resetForm('profile')">取消</el-button>
                  <el-button type="primary" @click="saveProfile">保存更改</el-button>
                </div>
              </el-form>
            </el-card>

            <!-- 账号安全设置 -->
            <el-card v-show="activeMenu === 'account-settings'" class="settings-section" v-loading="loading">
              <template #header>
                <h3 class="settings-section-title">账号安全</h3>
              </template>

              <el-form :model="accountSecurity" label-width="100px">
                <el-form-item label="电子邮箱">
                  <el-input v-model="accountSecurity.email" placeholder="用于接收重要通知和找回密码" />
                </el-form-item>

                <el-form-item label="手机号码">
                  <el-input v-model="accountSecurity.phone" placeholder="用于账号验证和安全保护" />
                </el-form-item>

                <el-form-item label="当前密码">
                  <el-input v-model="accountSecurity.currentPassword" type="password" placeholder="输入当前密码"
                    show-password />
                </el-form-item>

                <div class="form-row">
                  <el-form-item label="新密码">
                    <el-input v-model="accountSecurity.newPassword" type="password" placeholder="设置新密码" show-password />
                  </el-form-item>
                  <el-form-item label="确认新密码">
                    <el-input v-model="accountSecurity.confirmPassword" type="password" placeholder="再次输入新密码"
                      show-password />
                  </el-form-item>
                </div>

                <el-form-item label="两步验证">
                  <div class="toggle-option">
                    <div>
                      <div class="toggle-title">启用两步验证</div>
                      <div class="toggle-desc">使用手机验证码或认证应用增强账号安全</div>
                    </div>
                    <el-switch v-model="accountSecurity.twoFactorAuth" />
                  </div>
                </el-form-item>

                <div class="btn-actions">
                  <el-button @click="resetForm('security')">取消</el-button>
                  <el-button type="primary" @click="saveAccountSecurity">保存更改</el-button>
                </div>
              </el-form>
            </el-card>

            <!-- 通知设置 -->
            <el-card v-show="activeMenu === 'notification-settings'" class="settings-section">
              <template #header>
                <h3 class="settings-section-title">通知设置</h3>
              </template>

              <el-form :model="notificationSettings">
                <div class="notification-option" v-for="(option, key) in notificationSettings" :key="key">
                  <div class="notification-info">
                    <h4>{{ option.title }}</h4>
                    <p>{{ option.description }}</p>
                  </div>
                  <el-switch v-model="option.enabled" />
                </div>

                <div class="btn-actions">
                  <el-button @click="resetNotifications">恢复默认</el-button>
                  <el-button type="primary" @click="saveNotifications">保存更改</el-button>
                </div>
              </el-form>
            </el-card>

            <!-- 隐私设置 -->
            <el-card v-show="activeMenu === 'privacy-settings'" class="settings-section">
              <template #header>
                <h3 class="settings-section-title">隐私设置</h3>
              </template>

              <el-form :model="privacySettings">
                <div class="notification-option" v-for="(option, key) in privacySettings.options" :key="key">
                  <div class="notification-info">
                    <h4>{{ option.title }}</h4>
                    <p>{{ option.description }}</p>
                  </div>
                  <el-switch v-model="option.enabled" />
                </div>

                <el-form-item label="屏蔽列表" class="block-list">
                  <el-empty v-if="privacySettings.blockedUsers.length === 0" description="您当前没有屏蔽任何用户" />
                  <el-table v-else :data="privacySettings.blockedUsers" style="width: 100%">
                    <el-table-column prop="name" label="用户名" />
                    <el-table-column prop="date" label="屏蔽日期" />
                    <el-table-column fixed="right" label="操作" width="120">
                      <template #default="scope">
                        <el-button link type="primary" @click="unblockUser(scope.row)">解除屏蔽</el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-form-item>

                <div class="btn-actions">
                  <el-button @click="resetPrivacy">恢复默认</el-button>
                  <el-button type="primary" @click="savePrivacy">保存更改</el-button>
                </div>
              </el-form>
            </el-card>

            <!-- 支付方式设置 -->
            <el-card v-show="activeMenu === 'payment-settings'" class="settings-section">
              <template #header>
                <h3 class="settings-section-title">支付方式</h3>
              </template>

              <div class="payment-section">
                <h4 class="payment-section-title">已绑定的支付方式</h4>

                <div class="payment-method-item" v-for="(method, index) in paymentMethods" :key="index">
                  <div class="payment-method-info">
                    <el-icon class="payment-icon" :class="method.type">
                      <component :is="getPaymentIcon(method.type)" />
                    </el-icon>
                    <div>
                      <div class="payment-method-name">{{ method.name }}</div>
                      <div class="payment-method-account">{{ method.account }}</div>
                    </div>
                  </div>
                  <el-button @click="unbindPayment(index)">解除绑定</el-button>
                </div>
              </div>

              <div class="payment-section">
                <h4 class="payment-section-title">添加新的支付方式</h4>

                <el-form :model="newPaymentMethod" label-width="100px">
                  <el-form-item label="支付方式类型">
                    <el-select v-model="newPaymentMethod.type" placeholder="请选择支付方式">
                      <el-option label="银行卡" value="bank" />
                      <el-option label="支付宝" value="alipay" />
                      <el-option label="微信支付" value="wechat" />
                    </el-select>
                  </el-form-item>

                  <el-form-item label="账户信息">
                    <el-input v-model="newPaymentMethod.account" placeholder="输入账号或卡号" />
                  </el-form-item>

                  <div class="form-row">
                    <el-form-item label="持卡人姓名">
                      <el-input v-model="newPaymentMethod.name" placeholder="输入持卡人姓名" />
                    </el-form-item>
                    <el-form-item label="手机号码">
                      <el-input v-model="newPaymentMethod.phone" placeholder="输入手机号码" />
                    </el-form-item>
                  </div>

                  <div class="btn-actions">
                    <el-button @click="resetNewPayment">取消</el-button>
                    <el-button type="primary" @click="addPaymentMethod">添加支付方式</el-button>
                  </div>
                </el-form>
              </div>
            </el-card>

            <!-- 账号注销区域 -->
            <el-card class="settings-section danger-zone">
              <template #header>
                <h3 class="settings-section-title">账号注销</h3>
              </template>

              <p class="danger-desc">注销账号将永久删除您的所有数据，包括个人资料、技能记录和交易历史。此操作不可逆，请谨慎操作。</p>

              <div class="btn-actions">
                <el-button type="danger" @click="confirmDeleteAccount">申请注销账号</el-button>
              </div>
            </el-card>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  User,
  Lock,
  Bell,
  Hide,
  CreditCard,
  Money,
  ChatDotRound,
  CreditCard as CreditCardIcon
} from '@element-plus/icons-vue'
import { getNavbarInfo } from '../api/auth'

defineOptions({
  name: 'SettingsPage'
})

const route = useRoute()
const activeMenu = ref('profile-settings')
const loading = ref(false)

// 用户个人资料
const userProfile = ref({
  username: '',
  nickname: '',
  bio: '',
  city: '',
  occupation: '',
  website: '',
  avatar: ''
})

// 账号安全设置
const accountSecurity = ref({
  email: '',
  phone: '',
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
  twoFactorAuth: false
})

// 通知设置
const notificationSettings = ref({
  system: {
    title: '系统通知',
    description: '接收系统更新、维护和重要公告',
    enabled: true
  },
  match: {
    title: '匹配提醒',
    description: '有新的技能匹配时通知我',
    enabled: true
  },
  message: {
    title: '消息通知',
    description: '收到新消息时通知我',
    enabled: true
  },
  activity: {
    title: '活动推送',
    description: '接收平台活动和优惠信息',
    enabled: false
  },
  email: {
    title: '邮件订阅',
    description: '通过邮件接收平台更新和周报',
    enabled: false
  }
})

// 隐私设置
const privacySettings = ref({
  options: {
    profileVisibility: {
      title: '个人资料可见性',
      description: '允许其他用户查看我的个人资料',
      enabled: true
    },
    onlineStatus: {
      title: '在线状态',
      description: '向其他用户显示我的在线状态',
      enabled: true
    },
    searchVisibility: {
      title: '搜索可见性',
      description: '允许其他用户通过搜索找到我',
      enabled: true
    },
    skillDisplay: {
      title: '技能展示',
      description: '公开展示我的技能和评分',
      enabled: true
    }
  },
  blockedUsers: [] as Array<{ name: string, date: string }>
})

// 支付方式
const paymentMethods = ref([
  {
    type: 'alipay',
    name: '支付宝',
    account: '136****4567'
  },
  {
    type: 'wechat',
    name: '微信支付',
    account: '张三'
  }
])

// 新支付方式
const newPaymentMethod = ref({
  type: 'bank',
  account: '',
  name: '',
  phone: ''
})

// 处理菜单选择
const handleMenuSelect = (key: string) => {
  activeMenu.value = key
}

// 处理头像更改
const handleAvatarChange = (file: any) => {
  // 实际应用中，这里应该上传文件到服务器
  const reader = new FileReader()
  reader.onload = (e) => {
    userProfile.value.avatar = e.target?.result as string
  }
  reader.readAsDataURL(file.raw)
}

// 删除头像
const removeAvatar = () => {
  userProfile.value.avatar = ''
  ElMessage.success('头像已删除')
}

// 保存个人资料
const saveProfile = async () => {
  try {
    // TODO: 调用API保存用户信息
    // const response = await updateUserProfile(userProfile.value);

    ElMessage.success('个人资料已保存')
    // 重新获取用户信息以刷新页面
    await fetchUserData()
  } catch (error) {
    console.error('保存个人资料失败:', error)
    ElMessage.error('保存个人资料失败，请稍后重试')
  }
}

// 保存账号安全设置
const saveAccountSecurity = async () => {
  if (accountSecurity.value.newPassword && accountSecurity.value.newPassword !== accountSecurity.value.confirmPassword) {
    ElMessage.error('两次输入的密码不一致')
    return
  }

  try {
    // TODO: 调用API保存账号安全设置
    // const response = await updateAccountSecurity(accountSecurity.value);

    ElMessage.success('账号安全设置已保存')

    // 重置密码相关字段
    accountSecurity.value.currentPassword = ''
    accountSecurity.value.newPassword = ''
    accountSecurity.value.confirmPassword = ''
  } catch (error) {
    console.error('保存账号安全设置失败:', error)
    ElMessage.error('保存账号安全设置失败，请稍后重试')
  }
}

// 保存通知设置
const saveNotifications = () => {
  ElMessage.success('通知设置已保存')
}

// 重置通知设置
const resetNotifications = () => {
  notificationSettings.value = {
    system: { title: '系统通知', description: '接收系统更新、维护和重要公告', enabled: true },
    match: { title: '匹配提醒', description: '有新的技能匹配时通知我', enabled: true },
    message: { title: '消息通知', description: '收到新消息时通知我', enabled: true },
    activity: { title: '活动推送', description: '接收平台活动和优惠信息', enabled: false },
    email: { title: '邮件订阅', description: '通过邮件接收平台更新和周报', enabled: false }
  }
  ElMessage.success('已恢复默认设置')
}

// 保存隐私设置
const savePrivacy = () => {
  ElMessage.success('隐私设置已保存')
}

// 重置隐私设置
const resetPrivacy = () => {
  privacySettings.value.options = {
    profileVisibility: { title: '个人资料可见性', description: '允许其他用户查看我的个人资料', enabled: true },
    onlineStatus: { title: '在线状态', description: '向其他用户显示我的在线状态', enabled: true },
    searchVisibility: { title: '搜索可见性', description: '允许其他用户通过搜索找到我', enabled: true },
    skillDisplay: { title: '技能展示', description: '公开展示我的技能和评分', enabled: true }
  }
  ElMessage.success('已恢复默认设置')
}

// 解除屏蔽用户
const unblockUser = (user: { name: string, date: string }) => {
  const index = privacySettings.value.blockedUsers.indexOf(user)
  if (index !== -1) {
    privacySettings.value.blockedUsers.splice(index, 1)
    ElMessage.success(`已解除对 ${user.name} 的屏蔽`)
  }
}

// 解除绑定支付方式
const unbindPayment = (index: number) => {
  ElMessageBox.confirm('确定要解除此支付方式的绑定吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    paymentMethods.value.splice(index, 1)
    ElMessage.success('支付方式已解除绑定')
  }).catch(() => { })
}

// 添加支付方式
const addPaymentMethod = () => {
  if (!newPaymentMethod.value.account || !newPaymentMethod.value.name || !newPaymentMethod.value.phone) {
    ElMessage.error('请填写完整的支付方式信息')
    return
  }

  const paymentName = newPaymentMethod.value.type === 'bank' ? '银行卡' :
    newPaymentMethod.value.type === 'alipay' ? '支付宝' : '微信支付'

  paymentMethods.value.push({
    type: newPaymentMethod.value.type,
    name: paymentName,
    account: newPaymentMethod.value.account
  })

  resetNewPayment()
  ElMessage.success('支付方式已添加')
}

// 重置新支付方式表单
const resetNewPayment = () => {
  newPaymentMethod.value = {
    type: 'bank',
    account: '',
    name: '',
    phone: ''
  }
}

// 重置表单
const resetForm = async (type: string) => {
  if (type === 'profile') {
    // 重新获取用户信息，放弃本地修改
    await fetchUserData()
  } else if (type === 'security') {
    accountSecurity.value = {
      email: accountSecurity.value.email, // 保留原有邮箱
      phone: accountSecurity.value.phone, // 保留原有手机号
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      twoFactorAuth: accountSecurity.value.twoFactorAuth
    }
  }
}

// 确认注销账号
const confirmDeleteAccount = () => {
  ElMessageBox.confirm('您确定要注销账号吗？此操作不可逆，所有数据将被永久删除。', '警告', {
    confirmButtonText: '确认注销',
    cancelButtonText: '取消',
    type: 'error'
  }).then(() => {
    ElMessage({
      type: 'success',
      message: '账号注销申请已提交，我们将在3个工作日内审核您的申请。'
    })
  }).catch(() => { })
}

// 获取支付方式图标
const getPaymentIcon = (type: string) => {
  if (type === 'alipay') return Money
  if (type === 'wechat') return ChatDotRound
  return CreditCardIcon
}

// 页面加载时从URL参数获取当前标签
onMounted(() => {
  const tab = route.query.tab as string
  if (tab && ['profile-settings', 'account-settings', 'notification-settings', 'privacy-settings', 'payment-settings'].includes(tab)) {
    activeMenu.value = tab
  }

  // 获取用户信息
  fetchUserData()
})

// 获取用户数据
const fetchUserData = async () => {
  loading.value = true
  try {
    const navbarInfoResult = await getNavbarInfo()

    if (navbarInfoResult) {
      // 更新用户个人资料
      if (navbarInfoResult.username) {
        userProfile.value.username = navbarInfoResult.username
        // 如果没有昵称，就用用户名代替
        userProfile.value.nickname = userProfile.value.nickname || navbarInfoResult.username
      }

      if (navbarInfoResult.avatar) {
        userProfile.value.avatar = navbarInfoResult.avatar
      }

      if (navbarInfoResult.bio) {
        userProfile.value.bio = navbarInfoResult.bio
      }

      // 其他信息可能需要单独的API获取
      // TODO: 获取用户的详细信息
    }

    console.log('用户信息加载完成', userProfile.value)
  } catch (error) {
    console.error('获取用户信息失败:', error)
    ElMessage.error('获取用户信息失败，请稍后重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* 页面标题 */
.page-title {
  margin-bottom: 20px;
}

.page-title h1 {
  font-size: 24px;
  margin-bottom: 5px;
}

.page-title p {
  color: #666;
  font-size: 14px;
}

/* 设置区域 */
.settings-container {
  display: flex;
  gap: 20px;
}

/* 设置菜单 */
.settings-menu {
  width: 240px;
  border-radius: 10px;
  position: sticky;
  top: 90px;
}

/* 设置内容 */
.settings-content {
  flex: 1;
}

.settings-section {
  margin-bottom: 20px;
}

.settings-section-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 0;
}

/* 表单样式 */
.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.form-row :deep(.el-form-item) {
  flex: 1;
  margin-bottom: 0;
}

.avatar-upload {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.avatar-preview {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #f0f3ff;
}

.avatar-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* 通知选项 */
.notification-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.notification-option:last-child {
  border-bottom: none;
}

.notification-info {
  flex: 1;
}

.notification-info h4 {
  font-size: 16px;
  margin-bottom: 5px;
  font-weight: 500;
}

.notification-info p {
  font-size: 14px;
  color: #666;
  margin: 0;
}

/* 开关选项 */
.toggle-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.toggle-title {
  font-weight: 500;
  margin-bottom: 5px;
}

.toggle-desc {
  font-size: 14px;
  color: #666;
}

/* 支付方式 */
.payment-section {
  margin-bottom: 25px;
}

.payment-section-title {
  font-weight: 500;
  margin-bottom: 15px;
}

.payment-method-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border: 1px solid #eee;
  border-radius: 8px;
  margin-bottom: 10px;
}

.payment-method-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.payment-icon {
  font-size: 24px;
}

.payment-icon.alipay {
  color: #1890ff;
}

.payment-icon.wechat {
  color: #07c160;
}

.payment-icon.bank {
  color: #f59a23;
}

.payment-method-name {
  font-weight: 500;
}

.payment-method-account {
  font-size: 14px;
  color: #666;
}

/* 屏蔽列表 */
.block-list {
  margin-top: 20px;
}

/* 按钮操作区 */
.btn-actions {
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  margin-top: 20px;
}

/* 危险区域 */
.danger-zone {
  background-color: #fff5f5;
  border: 1px solid #fde2e2;
}

.danger-zone :deep(.el-card__header) {
  border-bottom-color: #fde2e2;
}

.danger-zone .settings-section-title {
  color: #f56c6c;
}

.danger-desc {
  margin-bottom: 15px;
  color: #666;
}

.danger-zone .btn-actions {
  justify-content: flex-start;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .settings-container {
    flex-direction: column;
  }

  .settings-menu {
    width: 100%;
    position: static;
    margin-bottom: 20px;
  }

  .form-row {
    flex-direction: column;
    gap: 0;
  }

  .avatar-upload {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .btn-actions {
    flex-direction: column;
  }

  .btn-actions .el-button {
    width: 100%;
  }
}
</style>