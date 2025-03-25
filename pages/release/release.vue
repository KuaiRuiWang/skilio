<template>
  <view class="container">
      <!-- 顶部导航栏 -->
      <view class="navbar">
        <view class="navbar-content">
          <text class="logo">Skil<text class="highlight">io</text></text>
        </view>
      </view>
    
    <text class="logo">Skil<text class="highlight">io</text></text>
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view 
        class="nav-item" 
        :class="{ active: activeIndex === 0 }"
        @click="switchTab(0)"
      >
        我能教
        <view class="underline" v-if="activeIndex === 0"></view>
      </view>
      <view 
        class="nav-item" 
        :class="{ active: activeIndex === 1 }"
        @click="switchTab(1)"
      >
        想学习
        <view class="underline" v-if="activeIndex === 1"></view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <view v-show="activeIndex === 0">
        <uni-section class="mb-10" title="基本信息" type="line">
          <view class="flex-row">
            
            <text class="input-title">标题<text style="color: red;">(必填)</text></text>
          </view>
          <input class="uni-input" maxlength="999" @input="onKeyInput" placeholder="请输入标题" />
          <view class="flex-row">
            
            <text class="input-title">分类<text style="color: red;">(必填)</text></text>
          </view>
          <uni-data-select
                  v-model="value"
                  :localdata="range"
                  @change="change"
                ></uni-data-select>
          <view class="flex-row">
            <text class="input-title">标签</text>
          </view>
          
          <!-- 标签选择区域 -->
          <view class="tags-container">
            <!-- 已选标签展示区域 -->
            <view class="selected-tags">
              <view v-for="(tag, index) in selectedTags" :key="index" class="selected-tag">
                <text>{{ tag }}</text>
                <text class="tag-delete" @click="removeTag(index)">×</text>
              </view>
              
              <!-- 自定义标签输入框 -->
              <input 
                class="tag-input" 
                v-model="customTag" 
                
                @confirm="addCustomTag"
                @blur="addCustomTag"
              />
            </view>
            
            <!-- 预设标签列表 -->
            <view class="preset-tags">
              <view 
                v-for="(tag, index) in presetTags" 
                :key="index" 
                class="preset-tag"
                :class="{ 'tag-selected': selectedTags.includes(tag) }"
                @click="toggleTag(tag)"
              >
                {{ tag }}
              </view>
            </view>
          </view>
        </uni-section>
        
        <uni-section class="mb-10" title="详细信息" type="line">
          <view class="flex-row">
            <text class="input-title">技能描述<text style="color: red;">(必填)</text></text>
          </view>
          <textarea 
            class="textarea-input" 
            placeholder="请详细描述您的技能内容、教学方式等" 
            v-model="from.description"
            maxlength="500"
          ></textarea>
          <view class="word-count">{{ from.description.length }}/500</view>
          
          <view class="flex-row">
            <text class="input-title">经验与资质</text>
          </view>
          <textarea 
            class="textarea-input" 
            placeholder="请描述您在该领域的经验、资质或相关背景" 
            v-model="from.experience"
            maxlength="300"
          ></textarea>
          <view class="word-count">{{ from.experience.length }}/300</view>
        </uni-section>
        
        
        <uni-section class="mb-10" title="技能展示" type="line">
          <view class="image-upload-container">
            <!-- 已上传图片预览区域 -->
            <view class="image-preview-list">
              <view 
                v-for="(image, index) in from.images" 
                :key="index" 
                class="image-preview-item"
              >
                <image :src="image" mode="aspectFill" class="preview-image"></image>
                <text class="delete-icon" @click="deleteImage(index)">×</text>
              </view>
              
              <!-- 上传按钮 -->
              <view 
                class="upload-button" 
                v-if="from.images.length < 5"
                @click="chooseImage"
              >
                <text class="upload-icon">+</text>
                <text class="upload-text">上传图片</text>
              </view>
            </view>
            <view class="upload-tip">最多上传5张图片，支持jpg、png格式</view>
          </view>
        </uni-section>
        
        <uni-section class="mb-10" title="价格设置" type="line">
          <view class="flex-row">
            <text class="input-title">每小时价格<text style="color: red;">(必填)</text></text>
          </view>
          <view class="price-input-container">
            <input 
              type="number" 
              class="price-input" 
              placeholder="设置每小时教学价格" 
              v-model="from.price"
            />
            <view class="price-unit">技能币/小时</view>
          </view>
          <view class="form-hint">合理的价格更容易获得匹配</view>
        </uni-section>
        
        <uni-section class="mb-10" title="可教授时间段" type="line">
          <view class="flex-row">
            <text class="input-title">可教授时段<text style="color: red;">(必填)</text></text>
          </view>
          <view class="time-slots-container">
            <view 
              v-for="(slot, index) in timeSlots" 
              :key="index"
              class="time-slot"
              :class="{ 'time-slot-selected': selectedTimeSlots.includes(slot) }"
              @click="toggleTimeSlot(slot)"
            >
              {{ slot }}
            </view>
          </view>
          <view class="form-hint">请至少选择一个可教授时间段</view>
        </uni-section>
        
        <!-- 底部操作按钮 -->
        <view class="bottom-actions">
          <button class="btn btn-draft" @click="saveDraft">保存为草稿</button>
          <button class="btn btn-publish" @click="publishSkill">立即发布</button>
        </view>
      </view>
      <view v-show="activeIndex === 1">
        <uni-section class="mb-10" title="基本信息" type="line">
          <view class="flex-row">
            <text class="input-title">学习需求标题<text style="color: red;">(必填)</text></text>
          </view>
          <input class="uni-input" maxlength="999" @input="onLearnTitleInput" placeholder="例如：想学习吉他弹唱入门" />
          <view class="form-hint">清晰的标题能帮助找到合适的老师</view>
          
          <view class="flex-row">
            <text class="input-title">技能分类<text style="color: red;">(必填)</text></text>
          </view>
          <uni-data-select
            v-model="learnForm.type"
            :localdata="range"
            @change="learnTypeChange"
          ></uni-data-select>
          
          <view class="flex-row">
            <text class="input-title">技能标签</text>
          </view>
          
          <!-- 标签选择区域 -->
          <view class="tags-container">
            <!-- 已选标签展示区域 -->
            <view class="selected-tags">
              <view v-for="(tag, index) in learnSelectedTags" :key="index" class="selected-tag">
                <text>{{ tag }}</text>
                <text class="tag-delete" @click="removeLearnTag(index)">×</text>
              </view>
              
              <!-- 自定义标签输入框 -->
              <input 
                class="tag-input" 
                v-model="learnCustomTag" 
                @confirm="addLearnCustomTag"
                @blur="addLearnCustomTag"
              />
            </view>
            
            <!-- 预设标签列表 -->
            <view class="preset-tags">
              <view 
                v-for="(tag, index) in presetTags" 
                :key="index" 
                class="preset-tag"
                :class="{ 'tag-selected': learnSelectedTags.includes(tag) }"
                @click="toggleLearnTag(tag)"
              >
                {{ tag }}
              </view>
            </view>
          </view>
        </uni-section>
        
        <uni-section class="mb-10" title="详细描述" type="line">
          <view class="flex-row">
            <text class="input-title">学习需求描述<text style="color: red;">(必填)</text></text>
          </view>
          <textarea 
            class="textarea-input" 
            placeholder="详细描述你想学习的内容、目标、当前基础等" 
            v-model="learnForm.description"
            maxlength="500"
          ></textarea>
          <view class="word-count">{{ learnForm.description.length }}/500</view>
          
          <view class="flex-row">
            <text class="input-title">对老师的期望</text>
          </view>
          <textarea 
            class="textarea-input" 
            placeholder="描述你对老师的期望，如教学经验、风格等" 
            v-model="learnForm.expectation"
            maxlength="300"
          ></textarea>
          <view class="word-count">{{ learnForm.expectation.length }}/300</view>
        </uni-section>
        
        <uni-section class="mb-10" title="价格设置" type="line">
          <view class="flex-row">
            <text class="input-title">每小时价格<text style="color: red;">(必填)</text></text>
          </view>
          <view class="price-input-container">
            <input 
              type="number" 
              class="price-input" 
              placeholder="设置每小时学习价格" 
              v-model="learnForm.price"
            />
            <view class="price-unit">技能币/小时</view>
          </view>
          <view class="form-hint">合理的价格更容易获得匹配</view>
        </uni-section>
        
        <uni-section class="mb-10" title="可学习时间段" type="line">
          <view class="flex-row">
            <text class="input-title">可学习时段<text style="color: red;">(必填)</text></text>
          </view>
          <view class="time-slots-container">
            <view 
              v-for="(slot, index) in timeSlots" 
              :key="index"
              class="time-slot"
              :class="{ 'time-slot-selected': learnSelectedTimeSlots.includes(slot) }"
              @click="toggleLearnTimeSlot(slot)"
            >
              {{ slot }}
            </view>
          </view>
          <view class="form-hint">请至少选择一个可学习时间段</view>
        </uni-section>
        
        <!-- 底部操作按钮 -->
        <view class="bottom-actions">
          <button class="btn btn-draft" @click="saveLearnDraft">保存为草稿</button>
          <button class="btn btn-publish" @click="publishLearn">立即发布</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import {ref} from 'vue'
const from = ref({
  title:'',
  type:'',
  tags: [],
  description: '',
  experience: '',
  images: [],
  price: '',
  timeSlots: []
})

const onKeyInput = (event) =>{
  from.value.title=event.target.value
}

// 标签相关
const presetTags = ref(['编程', '设计', '语言', '音乐', '运动', '烹饪', '摄影', '绘画', '手工', '写作'])
const selectedTags = ref([])
const customTag = ref('')

// 切换标签选中状态
const toggleTag = (tag) => {
  const index = selectedTags.value.indexOf(tag)
  if (index === -1) {
    // 如果标签不在已选列表中，添加它
    if (selectedTags.value.length < 5) { // 限制最多5个标签
      selectedTags.value.push(tag)
      from.value.tags = [...selectedTags.value] // 更新表单数据
    } else {
      uni.showToast({
        title: '最多选择5个标签',
        icon: 'none'
      })
    }
  } else {
    // 如果标签已在列表中，移除它
    removeTag(index)
  }
}

// 移除标签
const removeTag = (index) => {
  selectedTags.value.splice(index, 1)
  from.value.tags = [...selectedTags.value] // 更新表单数据
}

// 添加自定义标签
const addCustomTag = () => {
  if (customTag.value.trim()) {
    if (selectedTags.value.length < 5) { // 限制最多5个标签
      if (!selectedTags.value.includes(customTag.value.trim())) {
        selectedTags.value.push(customTag.value.trim())
        from.value.tags = [...selectedTags.value] // 更新表单数据
      }
      customTag.value = '' // 清空输入框
    } else {
      uni.showToast({
        title: '最多选择5个标签',
        icon: 'none'
      })
      customTag.value = '' // 清空输入框
    }
  }
}

const activeIndex= ref(0)
const switchTab=(index)=>{
  activeIndex.value= index;
}

// 添加数据选择器所需的变量
const value = ref('')
const range = ref([
  { value: 0, text: '请选择分类' },
  { value: 1, text: '技能培训' },
  { value: 2, text: '学术辅导' },
  { value: 3, text: '生活技能' },
  { value: 4, text: '艺术创作' },
  { value: 5, text: '其他' }
])

const change = (e) => {
  from.value.type = e
}

// 图片上传相关方法
const chooseImage = () => {
  if (from.value.images.length >= 5) {
    uni.showToast({
      title: '最多上传5张图片',
      icon: 'none'
    })
    return
  }
  
  uni.chooseImage({
    count: 5 - from.value.images.length,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      // 将选择的图片添加到图片数组中
      from.value.images = [...from.value.images, ...res.tempFilePaths]
    }
  })
}

// 删除图片
const deleteImage = (index) => {
  from.value.images.splice(index, 1)
}

// 时间段相关
const timeSlots = ref(['工作日早上', '工作日下午', '工作日晚上', '周末早上', '周末下午', '周末晚上'])
const selectedTimeSlots = ref([])

// 切换时间段选中状态
const toggleTimeSlot = (slot) => {
  const index = selectedTimeSlots.value.indexOf(slot)
  if (index === -1) {
    // 如果时间段不在已选列表中，添加它
    selectedTimeSlots.value.push(slot)
  } else {
    // 如果时间段已在列表中，移除它
    selectedTimeSlots.value.splice(index, 1)
  }
  from.value.timeSlots = [...selectedTimeSlots.value] // 更新表单数据
}

// 保存为草稿
const saveDraft = () => {
  // 保存表单数据为草稿
  console.log('保存草稿:', from.value)
  uni.showToast({
    title: '已保存为草稿',
    icon: 'success'
  })
}

// 立即发布
const publishSkill = () => {
  // 验证必填字段
  if (!validateForm()) {
    return
  }
  
  // 发布技能
  console.log('发布技能:', from.value)
  uni.showToast({
    title: '发布成功',
    icon: 'success',
    success: () => {
      // 发布成功后可以跳转到其他页面
      setTimeout(() => {
        // uni.navigateTo({ url: '/pages/index/index' })
      }, 1500)
    }
  })
}

// 表单验证
const validateForm = () => {
  if (!from.value.title.trim()) {
    uni.showToast({
      title: '请输入标题',
      icon: 'none'
    })
    return false
  }
  
  if (!from.value.type || from.value.type === 0) {
    uni.showToast({
      title: '请选择分类',
      icon: 'none'
    })
    return false
  }
  
  if (!from.value.description.trim()) {
    uni.showToast({
      title: '请输入技能描述',
      icon: 'none'
    })
    return false
  }
  
  if (!from.value.price) {
    uni.showToast({
      title: '请设置价格',
      icon: 'none'
    })
    return false
  }
  
  if (from.value.timeSlots.length === 0) {
    uni.showToast({
      title: '请选择可教授时间段',
      icon: 'none'
    })
    return false
  }
  
  return true
}

// 学习需求表单
const learnForm = ref({
  title: '',
  type: '',
  tags: [],
  description: '',
  expectation: '',
  price: '',
  timeSlots: []
})

// 学习需求标签相关
const learnSelectedTags = ref([])
const learnCustomTag = ref('')

// 学习需求标题输入
const onLearnTitleInput = (event) => {
  learnForm.value.title = event.target.value
}

// 学习需求分类选择
const learnTypeChange = (e) => {
  learnForm.value.type = e
}

// 切换学习需求标签选中状态
const toggleLearnTag = (tag) => {
  const index = learnSelectedTags.value.indexOf(tag)
  if (index === -1) {
    // 如果标签不在已选列表中，添加它
    if (learnSelectedTags.value.length < 5) { // 限制最多5个标签
      learnSelectedTags.value.push(tag)
      learnForm.value.tags = [...learnSelectedTags.value] // 更新表单数据
    } else {
      uni.showToast({
        title: '最多选择5个标签',
        icon: 'none'
      })
    }
  } else {
    // 如果标签已在列表中，移除它
    removeLearnTag(index)
  }
}

// 移除学习需求标签
const removeLearnTag = (index) => {
  learnSelectedTags.value.splice(index, 1)
  learnForm.value.tags = [...learnSelectedTags.value] // 更新表单数据
}

// 添加自定义学习需求标签
const addLearnCustomTag = () => {
  if (learnCustomTag.value.trim()) {
    if (learnSelectedTags.value.length < 5) { // 限制最多5个标签
      if (!learnSelectedTags.value.includes(learnCustomTag.value.trim())) {
        learnSelectedTags.value.push(learnCustomTag.value.trim())
        learnForm.value.tags = [...learnSelectedTags.value] // 更新表单数据
      }
      learnCustomTag.value = '' // 清空输入框
    } else {
      uni.showToast({
        title: '最多选择5个标签',
        icon: 'none'
      })
      learnCustomTag.value = '' // 清空输入框
    }
  }
}

// 学习时间段相关
const learnSelectedTimeSlots = ref([])

// 切换学习时间段选中状态
const toggleLearnTimeSlot = (slot) => {
  const index = learnSelectedTimeSlots.value.indexOf(slot)
  if (index === -1) {
    // 如果时间段不在已选列表中，添加它
    learnSelectedTimeSlots.value.push(slot)
  } else {
    // 如果时间段已在列表中，移除它
    learnSelectedTimeSlots.value.splice(index, 1)
  }
  learnForm.value.timeSlots = [...learnSelectedTimeSlots.value] // 更新表单数据
}

// 保存学习需求为草稿
const saveLearnDraft = () => {
  // 保存表单数据为草稿
  console.log('保存学习需求草稿:', learnForm.value)
  uni.showToast({
    title: '已保存为草稿',
    icon: 'success'
  })
}

// 发布学习需求
const publishLearn = () => {
  // 验证必填字段
  if (!validateLearnForm()) {
    return
  }
  
  // 发布学习需求
  console.log('发布学习需求:', learnForm.value)
  uni.showToast({
    title: '发布成功',
    icon: 'success',
    success: () => {
      // 发布成功后可以跳转到其他页面
      setTimeout(() => {
        // uni.navigateTo({ url: '/pages/index/index' })
      }, 1500)
    }
  })
}

// 学习需求表单验证
const validateLearnForm = () => {
  if (!learnForm.value.title.trim()) {
    uni.showToast({
      title: '请输入学习需求标题',
      icon: 'none'
    })
    return false
  }
  
  if (!learnForm.value.type || learnForm.value.type === 0) {
    uni.showToast({
      title: '请选择技能分类',
      icon: 'none'
    })
    return false
  }
  
  if (!learnForm.value.description.trim()) {
    uni.showToast({
      title: '请输入学习需求描述',
      icon: 'none'
    })
    return false
  }
  
  if (!learnForm.value.price) {
    uni.showToast({
      title: '请设置价格',
      icon: 'none'
    })
    return false
  }
  
  if (learnForm.value.timeSlots.length === 0) {
    uni.showToast({
      title: '请选择可学习时间段',
      icon: 'none'
    })
    return false
  }
  
  return true
}
</script>

<style lang="scss" scoped>
.required-icon {
  width: 32rpx;          /* 图标宽度 */
  height: 32rpx;         /* 图标高度 */
  object-fit: contain;   /* 保持原始比例 */
  vertical-align: middle;/* 与文字垂直对齐 */
}
.flex-row {
    display: flex;        /* 启用 Flex 布局 */
    align-items: center;  /* 垂直居中对齐 */
    gap: 10px;            /* 元素间间距 */
    margin-bottom: 8px;   /* 与下方分类的间隔 */
    width: 100%;          /* 确保宽度不超过父容器 */
    box-sizing: border-box; /* 包含内边距和边框 */
  }
.uni-input {
    margin-left: 10rpx;
    flex: 1;              /* 输入框自动填充剩余空间 */
    width: 100%;          /* 设置宽度为100% */
    box-sizing: border-box; /* 包含内边距和边框 */
}  
.input-title{
   margin-top: 5rpx;
   margin-bottom: 5rpx;
}
.container {
  padding-top: var(--status-bar-height);
}
.navbar {
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 10px 15px;
}
.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-size: 24px;
  font-weight: bold;
  color: #4a6bff;
}
.highlight {
  color: #ff6b4a;
}
.custom-navbar {
  display: flex;
  height: 88rpx;
  background-color: #ffffff;
  border-bottom: 1rpx solid #eee;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: #666;
  position: relative;
}

.nav-item.active {
  color: #007AFF;
  font-weight: bold;
}

.underline {
  position: absolute;
  bottom: 0;
  width: 80rpx;
  height: 6rpx;
  background-color: #007AFF;
  border-radius: 3rpx;
  animation: underlineSlide 0.3s ease;
}

@keyframes underlineSlide {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.content {
  padding: 32rpx;
}

.mb-10 {
		margin-bottom: 10px;
	}

.tags-container {
  margin-top: 10rpx;
}

.selected-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  padding: 16rpx;
  min-height: 60rpx;
  border: 1px solid #eee;
  border-radius: 8rpx;
  margin-bottom: 20rpx;
}

.selected-tag {
  display: flex;
  align-items: center;
  background-color: #e6f7ff;
  border: 1px solid #91d5ff;
  border-radius: 30rpx;
  padding: 6rpx 16rpx;
  font-size: 24rpx;
  color: #1890ff;
}

.tag-delete {
  margin-left: 8rpx;
  font-size: 28rpx;
  font-weight: bold;
  padding: 0 4rpx;
}

.tag-input {
  flex: 1;
  min-width: 120rpx;
  height: 60rpx;
  border: none;
  font-size: 28rpx;
}

.preset-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  margin-bottom: 20rpx;
}

.preset-tag {
  background-color: #f5f5f5;
  border-radius: 30rpx;
  padding: 10rpx 20rpx;
  font-size: 24rpx;
  color: #666;
}

.tag-selected {
  background-color: #e6f7ff;
  border: 1px solid #91d5ff;
  color: #1890ff;
}

.textarea-input {
  width: 100%;
  height: 200rpx;
  border: 1px solid #eee;
  border-radius: 8rpx;
  padding: 16rpx;
  font-size: 28rpx;
  margin-bottom: 10rpx;
  box-sizing: border-box; /* 添加这一行确保padding不会导致宽度溢出 */
}

.word-count {
  text-align: right;
  font-size: 24rpx;
  color: #999;
  margin-bottom: 20rpx;
}

.image-upload-container {
  margin-top: 10rpx;
}

.image-preview-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  margin-bottom: 10rpx;
}

.image-preview-item {
  position: relative;
  width: 160rpx;
  height: 160rpx;
  border-radius: 8rpx;
  overflow: hidden;
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.delete-icon {
  position: absolute;
  top: 0;
  right: 0;
  width: 40rpx;
  height: 40rpx;
  background-color: rgba(0, 0, 0, 0.5);
  color: #fff;
  font-size: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0 0 0 8rpx;
}

.upload-button {
  width: 160rpx;
  height: 160rpx;
  border: 1px dashed #ddd;
  border-radius: 8rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.upload-icon {
  font-size: 48rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.upload-text {
  font-size: 24rpx;
  color: #999;
}

.upload-tip {
  font-size: 24rpx;
  color: #999;
  margin-top: 10rpx;
}

.price-input-container {
  display: flex;
  align-items: center;
  margin-bottom: 10rpx;
  width: 100%;
  box-sizing: border-box;
}

.price-input {
  flex: 1;
  height: 80rpx;
  border: 1px solid #eee;
  border-radius: 8rpx;
  padding: 0 16rpx;
  font-size: 28rpx;
}

.price-unit {
  margin-left: 16rpx;
  font-size: 28rpx;
  color: #666;
  white-space: nowrap;
}

.form-hint {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 20rpx;
}

.time-slots-container {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  margin-bottom: 16rpx;
}

.time-slot {
  background-color: #f5f5f5;
  border-radius: 8rpx;
  padding: 16rpx 24rpx;
  font-size: 28rpx;
  color: #666;
  transition: all 0.3s;
}

.time-slot-selected {
  background-color: #e6f7ff;
  border: 1px solid #91d5ff;
  color: #1890ff;
}

.bottom-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 40rpx;
  margin-bottom: 60rpx;
  padding: 0 20rpx;
}

.btn {
  flex: 1;
  height: 88rpx;
  border-radius: 44rpx;
  font-size: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.btn-draft {
  background-color: #f5f5f5;
  color: #666;
  border: 1px solid #ddd;
}

.btn-draft:active {
  background-color: #e5e5e5;
  transform: translateY(2rpx);
}

.btn-publish {
  background-color: #007AFF;
  color: #fff;
  font-weight: 500;
}

.btn-publish:active {
  background-color: #0062cc;
  transform: translateY(2rpx);
}
</style>