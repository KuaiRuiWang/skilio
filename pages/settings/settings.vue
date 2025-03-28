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
            <view class="avatar-preview" @tap="changeAvatar">
              <image :src="formData.avatar || '/static/profile/user.png'" mode="aspectFill"></image>
            </view>
          </view>
          
          <!-- 基本信息 -->
          <view class="form-group">
            <text class="form-label">用户名</text>
            <uni-easyinput disabled v-model="formData.username" placeholder="请输入内容"></uni-easyinput>
          </view>
          
          <view class="form-group">
            <text class="form-label">昵称</text>
            <input type="text" class="form-input" v-model="formData.nickname" placeholder="请输入昵称" />
          </view>
          
          <view class="form-group">
            <text class="form-label">个人简介</text>
            <textarea class="form-textarea" v-model="formData.bio" placeholder="请输入个人简介" />
            <text class="form-helper">简短介绍自己，让其他用户了解你的技能和兴趣</text>
          </view>
          
          <view class="form-group">
            <text class="form-label">所在地</text>
            <picker mode="multiSelector" :value="regionIndex" :range="regionArray" range-key="name" @columnchange="regionColumnChange" @change="regionChange">
              <view class="uni-input">{{ regionSelected || '请选择所在地' }}</view>
            </picker>
          </view>
          
          <view class="form-group">
            <text class="form-label">职业</text>
            <input type="text" class="form-input" v-model="formData.occupation" placeholder="请输入职业" />
          </view>
          
          <view class="form-group">
            <text class="form-label">个人主页</text>
            <input type="text" class="form-input" v-model="formData.website" placeholder="请输入个人主页" />
            <text class="form-helper">可以是你的GitHub、博客或其他社交媒体链接</text>
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline" @tap="cancelEdit">取消</button>
            <button class="btn btn-primary" @tap="saveSettings">保存更改</button>
          </view>
        </view>
        
        <!-- 账号安全设置 -->
        <view class="settings-section" v-if="activeTab === 'account-settings'">
          <view class="settings-section-title">账号安全</view>
          
          <view class="form-group">
            <text class="form-label">电子邮箱</text>
            <input type="text" class="form-input" v-model="securityData.email" placeholder="请输入电子邮箱" />
            <text class="form-helper">用于接收重要通知和找回密码</text>
          </view>
          
          <view class="form-group">
            <text class="form-label">手机号码</text>
            <input type="text" class="form-input" v-model="securityData.phone" placeholder="请输入手机号码" />
            <text class="form-helper">用于账号验证和安全保护</text>
          </view>
          
          <view class="form-group">
            <text class="form-label">当前密码</text>
            <input type="password" class="form-input" v-model="securityData.currentPassword" placeholder="输入当前密码" />
          </view>
          
          <view class="form-group">
            <text class="form-label">新密码</text>
            <input type="password" class="form-input" v-model="securityData.newPassword" placeholder="设置新密码" />
          </view>
          
          <view class="form-group">
            <text class="form-label">确认新密码</text>
            <input type="password" class="form-input" v-model="securityData.confirmPassword" placeholder="再次输入新密码" />
          </view>
          
          <view class="form-group">
            <view class="toggle-item">
              <view class="toggle-info">
                <text class="toggle-title">启用两步验证</text>
                <text class="toggle-desc">使用手机验证码或认证应用增强账号安全</text>
              </view>
              <switch color="#4a6bff" :checked="securityData.twoFactorEnabled" @change="toggleTwoFactor" />
            </view>
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline" @tap="cancelEdit">取消</button>
            <button class="btn btn-primary" @tap="saveSettings">保存更改</button>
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
            <switch color="#4a6bff" :checked="option.checked" @change="(e) => toggleNotification(index, e.detail.value)" />
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline" @tap="resetNotificationSettings">恢复默认</button>
            <button class="btn btn-primary" @tap="saveSettings">保存更改</button>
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
            <switch color="#4a6bff" :checked="option.checked" @change="(e) => togglePrivacy(index, e.detail.value)" />
          </view>
          
          <view class="form-group" style="margin-top: 20rpx;">
            <text class="form-label">屏蔽列表</text>
            <view class="block-list">
              <text class="empty-hint">您当前没有屏蔽任何用户</text>
            </view>
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline" @tap="resetPrivacySettings">恢复默认</button>
            <button class="btn btn-primary" @tap="saveSettings">保存更改</button>
          </view>
        </view>
        
        <!-- 支付方式设置 -->
        <view class="settings-section" v-if="activeTab === 'payment-settings'">
          <view class="settings-section-title">支付方式</view>
          
          <view class="payment-section">
            <text class="payment-section-subtitle">已绑定的支付方式</text>
            
            <view class="payment-item" v-for="(payment, index) in paymentMethods" :key="index">
              <view class="payment-info">
                <uni-icons :type="payment.icon" size="24" :color="payment.color"></uni-icons>
                <view class="payment-text">
                  <text class="payment-name">{{ payment.name }}</text>
                  <text class="payment-account">{{ payment.account }}</text>
                </view>
              </view>
              <button class="btn btn-small btn-outline" @tap="unbindPayment(index)">解除绑定</button>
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
              <input type="text" class="form-input" v-model="newPayment.account" placeholder="输入账号或卡号" />
            </view>
            
            <view class="form-group">
              <text class="form-label">持卡人姓名</text>
              <input type="text" class="form-input" v-model="newPayment.cardholder" placeholder="输入持卡人姓名" />
            </view>
            
            <view class="form-group">
              <text class="form-label">手机号码</text>
              <input type="text" class="form-input" v-model="newPayment.phone" placeholder="输入手机号码" />
            </view>
          </view>
          
          <view class="btn-actions">
            <button class="btn btn-outline" @tap="cancelEdit">取消</button>
            <button class="btn btn-primary" @tap="addPaymentMethod">添加支付方式</button>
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

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getAllProvinces, getCitiesByProvinceId, getAreasByCityId, getStreetsByAreaId, getCascadeRegions } from '@/api/region'
import config from '@/config/index.js'
// 状态定义
const activeTab = ref('profile-settings')
const paymentTypeIndex = ref(0)

// 菜单项
const menuItems = [
  { id: 'profile-settings', title: '个人资料', icon: 'person' },
  { id: 'account-settings', title: '账号安全', icon: 'shield' },
  { id: 'notification-settings', title: '通知设置', icon: 'notification' },
  { id: 'privacy-settings', title: '隐私设置', icon: 'locked' },
  { id: 'payment-settings', title: '支付方式', icon: 'wallet' }
]

// 省市区街道数据
const regionArray = ref([[], [], [], []]) // 四级联动数据
const regionIndex = ref([0, 0, 0, 0]) // 当前选中的下标
const regionSelected = ref('') // 当前选中的文本
const regionData = ref({
  provinces: [], // 省份数据
  cities: {},    // 城市数据，格式: { provinceId: [cities] }
  areas: {},     // 区域数据，格式: { cityId: [areas] }
  streets: {}    // 街道数据，格式: { areaId: [streets] }
})

// 表单数据
const formData = reactive({
  username: '张三',
  nickname: '三儿',
  bio: '北京大学计算机科学专业大三学生，热爱编程和设计，擅长前端开发和UI设计，希望在平台上交流学习更多技能。',
  location: '', // 所在地信息
  occupation: '学生',
  website: 'https://github.com/zhangsan',
  avatar: ''
})

// 安全设置数据
const securityData = reactive({
  email: 'zhangsan@example.com',
  phone: '133****5678',
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
  twoFactorEnabled: false
})

// 通知设置
const notificationOptions = reactive([
  { title: '系统通知', desc: '接收系统更新、维护和重要公告', checked: true },
  { title: '匹配提醒', desc: '有新的技能匹配时通知我', checked: true },
  { title: '消息通知', desc: '收到新消息时通知我', checked: true },
  { title: '活动推送', desc: '接收平台活动和优惠信息', checked: false },
  { title: '邮件订阅', desc: '通过邮件接收平台更新和周报', checked: false }
])

// 隐私设置
const privacyOptions = reactive([
  { title: '个人资料可见性', desc: '允许其他用户查看我的个人资料', checked: true },
  { title: '在线状态', desc: '向其他用户显示我的在线状态', checked: true },
  { title: '搜索可见性', desc: '允许其他用户通过搜索找到我', checked: true },
  { title: '技能展示', desc: '公开展示我的技能和评分', checked: true }
])

// 支付相关
const paymentTypes = ['银行卡', '支付宝', '微信支付']
const paymentMethods = reactive([
  {
    name: '支付宝',
    account: '136****4567',
    icon: 'wallet',
    color: '#1890ff'
  },
  {
    name: '微信支付',
    account: '张三',
    icon: 'weixin',
    color: '#07c160'
  }
])

const newPayment = reactive({
  account: '',
  cardholder: '',
  phone: ''
})

// 方法定义
const switchTab = (tabId) => {
  activeTab.value = tabId
}

const saveSettings = () => {
  uni.showToast({
    title: '设置已保存！',
    icon: 'success'
  })
}

const cancelEdit = () => {
  uni.navigateBack({
    delta: 1
  })
}

const deleteAccount = () => {
  uni.showModal({
    title: '确认注销',
    content: '您确定要注销账号吗？此操作不可逆，所有数据将被永久删除。',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({
          title: '申请已提交',
          icon: 'success'
        })
      }
    }
  })
}

const toggleTwoFactor = (e) => {
  securityData.twoFactorEnabled = e.detail.value
}

const toggleNotification = (index, value) => {
  notificationOptions[index].checked = value
}

const togglePrivacy = (index, value) => {
  privacyOptions[index].checked = value
}

const resetNotificationSettings = () => {
  notificationOptions.forEach(option => {
    option.checked = true
  })
}

const resetPrivacySettings = () => {
  privacyOptions.forEach(option => {
    option.checked = true
  })
}

const onPaymentTypeChange = (e) => {
  paymentTypeIndex.value = e.detail.value
}

const unbindPayment = (index) => {
  paymentMethods.splice(index, 1)
}

const addPaymentMethod = () => {
  // 这里添加新的支付方式的逻辑
  uni.showToast({
    title: '添加成功',
    icon: 'success'
  })
}

// 头像上传方法
const changeAvatar = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['original', 'compressed'],
    sourceType: ['album'],
    success: function (res) {
      const tempFilePaths = res.tempFilePaths;
      uni.uploadFile({
        url: `${config.baseUrl}/common/upload/image`,
        filePath: tempFilePaths[0],
        name: 'file',
        success: (uploadFileRes) => {
          try {
            // 解析返回的 JSON 字符串
            const response = JSON.parse(uploadFileRes.data);
            
            if (response.code === 1) {
              // 提取图片 URL（根据接口结构，URL 在 data 字段中）
              const imageUrl = response.data;
              console.log(imageUrl)
              // 更新头像的显示
              formData.avatar = imageUrl;
              // 可选：提示用户上传成功
              uni.showToast({
                title: '头像更新成功',
                icon: 'success'
              });
            } else {
              // 处理接口返回的错误
              uni.showToast({
                title: response.msg || '上传失败',
                icon: 'none'
              });
            }
          } catch (error) {
            // 处理 JSON 解析错误或其他异常
            console.error('解析响应数据失败:', error);
            uni.showToast({
              title: '数据解析失败',
              icon: 'none'
            });
          }
        },
        fail: (error) => {
          // 处理上传失败（如网络错误）
          console.error('上传失败:', error);
          uni.showToast({
            title: '上传失败，请重试',
            icon: 'none'
          });
        }
      });
    },
    fail: (error) => {
      // 处理选择图片失败
      console.error('选择图片失败:', error);
      uni.showToast({
        title: '选择图片失败',
        icon: 'none'
      });
    }
  });
};

/**
 * 初始化区域选择器数据
 * 加载省份列表并设置默认值
 */
const initRegionData = async () => {
  try {
    // 获取所有省份数据
    const res = await getAllProvinces()
    console.log('省份数据响应:', res)
    
    if (res?.code === 1 && res.data) {
      const data = res.data
      
      // 处理后端特殊数据格式: {label: [...], region: [...]}
      if (Array.isArray(data.label) && Array.isArray(data.region) && data.label.length === data.region.length) {
        // 将并行数组转换为对象数组
        const provinces = data.label.map((name, index) => ({
          id: data.region[index],
          name: name
        }))
        
        regionData.value.provinces = provinces
        regionArray.value[0] = provinces
        
        // 如果有省份数据，加载第一个省份的城市数据
        if (provinces.length > 0) {
          await loadCities(provinces[0].id)
        }
        return
      }
    }
    
    // 数据格式不匹配时，尝试使用级联接口
    console.log('尝试使用级联接口加载区域数据')
    await loadCascadeData()
  } catch (error) {
    console.error('初始化区域数据失败:', error)
    await loadCascadeData()
  }
}

/**
 * 加载级联区域数据
 * 作为备选方案，当单独的接口加载失败时使用
 */
const loadCascadeData = async () => {
  try {
    const res = await getCascadeRegions()
    console.log('级联数据响应:', res)
    
    // 提取级联数据
    const cascadeData = res?.code === 1 ? res.data : res
    
    if (cascadeData) {
      const provinces = processRegionData(cascadeData)
      if (provinces.length > 0) {
        // 设置省份数据
        regionData.value.provinces = provinces
        regionArray.value[0] = provinces
        
        // 如果省份有子级数据，设置默认的城市数据
        const firstProvince = provinces[0]
        if (firstProvince.children?.length > 0) {
          const cities = firstProvince.children
          regionData.value.cities[firstProvince.id] = cities
          regionArray.value[1] = cities
          
          // 如果城市有子级数据，设置默认的区域数据
          const firstCity = cities[0]
          if (firstCity.children?.length > 0) {
            const areas = firstCity.children
            regionData.value.areas[firstCity.id] = areas
            regionArray.value[2] = areas
            
            // 如果区域有子级数据，设置默认的街道数据
            const firstArea = areas[0]
            if (firstArea.children?.length > 0) {
              const streets = firstArea.children
              regionData.value.streets[firstArea.id] = streets
              regionArray.value[3] = streets
            }
          }
        }
      }
    }
  } catch (error) {
    console.error('加载级联数据失败:', error)
    // 初始化空数据
    regionArray.value = [[], [], [], []]
  }
}

/**
 * 处理区域数据格式
 * 将不同格式的数据统一处理为 {id, name, children} 格式
 * @param {Array|Object} data - 区域数据
 * @returns {Array} - 统一格式的数据
 */
const processRegionData = (data) => {
  if (Array.isArray(data)) {
    return data.map(item => ({
      id: item.value || item.id,
      name: item.label || item.name,
      children: item.children ? processRegionData(item.children) : []
    }))
  }
  return []
}

/**
 * 加载城市数据
 * @param {number|string} provinceId - 省份ID
 */
const loadCities = async (provinceId) => {
  try {
    // 检查缓存，避免重复请求
    if (regionData.value.cities[provinceId]) {
      regionArray.value[1] = regionData.value.cities[provinceId]
      
      // 默认加载第一个城市的区域数据
      const cities = regionData.value.cities[provinceId]
      if (cities.length > 0) {
        await loadAreas(cities[0].id)
      }
      return
    }
    
    // 加载指定省份的城市数据
    const res = await getCitiesByProvinceId(provinceId)
    console.log(`城市数据响应 (provinceId=${provinceId}):`, res)
    
    if (res?.code === 1 && res.data) {
      const data = res.data
      
      // 处理后端特殊数据格式
      if (Array.isArray(data.label) && Array.isArray(data.region) && data.label.length === data.region.length) {
        // 将并行数组转换为对象数组
        const cities = data.label.map((name, index) => ({
          id: data.region[index],
          name: name
        }))
        
        // 更新城市数据
        regionData.value.cities[provinceId] = cities
        regionArray.value[1] = cities
        
        // 加载第一个城市的区域数据
        if (cities.length > 0) {
          await loadAreas(cities[0].id)
        }
      }
    }
  } catch (error) {
    console.error('加载城市数据失败:', error)
    regionArray.value[1] = []
  }
}

/**
 * 加载区域数据
 * @param {number|string} cityId - 城市ID
 */
const loadAreas = async (cityId) => {
  try {
    // 检查缓存，避免重复请求
    if (regionData.value.areas[cityId]) {
      regionArray.value[2] = regionData.value.areas[cityId]
      
      // 默认加载第一个区域的街道数据
      const areas = regionData.value.areas[cityId]
      if (areas.length > 0) {
        await loadStreets(areas[0].id)
      }
      return
    }
    
    // 加载指定城市的区域数据
    const res = await getAreasByCityId(cityId)
    console.log(`区域数据响应 (cityId=${cityId}):`, res)
    
    if (res?.code === 1 && res.data) {
      const data = res.data
      
      // 处理后端特殊数据格式
      if (Array.isArray(data.label) && Array.isArray(data.region) && data.label.length === data.region.length) {
        // 将并行数组转换为对象数组
        const areas = data.label.map((name, index) => ({
          id: data.region[index],
          name: name
        }))
        
        // 更新区域数据
        regionData.value.areas[cityId] = areas
        regionArray.value[2] = areas
        
        // 加载第一个区域的街道数据
        if (areas.length > 0) {
          await loadStreets(areas[0].id)
        }
      }
    }
  } catch (error) {
    console.error('加载区域数据失败:', error)
    regionArray.value[2] = []
  }
}

/**
 * 加载街道数据
 * @param {number|string} areaId - 区域ID
 */
const loadStreets = async (areaId) => {
  try {
    // 检查缓存，避免重复请求
    if (regionData.value.streets[areaId]) {
      regionArray.value[3] = regionData.value.streets[areaId]
      return
    }
    
    // 加载指定区域的街道数据
    const res = await getStreetsByAreaId(areaId)
    console.log(`街道数据响应 (areaId=${areaId}):`, res)
    
    if (res?.code === 1 && res.data) {
      const data = res.data
      
      // 处理后端特殊数据格式
      if (Array.isArray(data.label) && Array.isArray(data.region) && data.label.length === data.region.length) {
        // 将并行数组转换为对象数组
        const streets = data.label.map((name, index) => ({
          id: data.region[index],
          name: name
        }))
        
        // 更新街道数据
        regionData.value.streets[areaId] = streets
        regionArray.value[3] = streets
      }
    }
  } catch (error) {
    console.error('加载街道数据失败:', error)
    regionArray.value[3] = []
  }
}

/**
 * 处理区域选择器列变化事件
 * 当用户选择某一列的值后，更新下一列的选项
 * @param {Object} e - 列变化事件对象
 */
const regionColumnChange = async (e) => {
  const { column, value } = e.detail
  
  // 更新当前选中的索引
  regionIndex.value[column] = value
  
  // 根据当前列的选择，更新后续列的数据
  switch (column) {
    case 0: // 省份列变化
      if (regionArray.value[0].length > 0) {
        const provinceId = regionArray.value[0][value].id
        await loadCities(provinceId)
        // 重置后续列的选择
        regionIndex.value[1] = 0
        regionIndex.value[2] = 0
        regionIndex.value[3] = 0
      }
      break
      
    case 1: // 城市列变化
      if (regionArray.value[1].length > 0) {
        const cityId = regionArray.value[1][value].id
        await loadAreas(cityId)
        // 重置后续列的选择
        regionIndex.value[2] = 0
        regionIndex.value[3] = 0
      }
      break
      
    case 2: // 区域列变化
      if (regionArray.value[2].length > 0) {
        const areaId = regionArray.value[2][value].id
        await loadStreets(areaId)
        // 重置后续列的选择
        regionIndex.value[3] = 0
      }
      break
  }
}

/**
 * 处理区域选择器确认事件
 * 当用户点击确认按钮后，组合完整的地址文本
 * @param {Object} e - 确认事件对象
 */
const regionChange = (e) => {
  const indexes = e.detail.value
  
  // 获取各级选中的数据
  const province = regionArray.value[0][indexes[0]] || {}
  const city = regionArray.value[1][indexes[1]] || {}
  const area = regionArray.value[2][indexes[2]] || {}
  const street = regionArray.value[3][indexes[3]] || {}
  
  // 组合完整地址，过滤掉空值
  regionSelected.value = [
    province.name,
    city.name,
    area.name,
    street.name
  ].filter(Boolean).join(' ')
  
  // 更新表单数据
  formData.location = regionSelected.value
}

// 生命周期钩子
onMounted(() => {
  const newUserInfo = uni.getStorageSync('userInfo'); // 获取存储的 userInfo 对象
  formData.username=newUserInfo.username
  formData.nickname=newUserInfo.name
  formData.avatar=newUserInfo.avatar
  securityData.email=newUserInfo.email
  securityData.phone=newUserInfo.phone
  
  // 初始化区域数据
  initRegionData()
})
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
