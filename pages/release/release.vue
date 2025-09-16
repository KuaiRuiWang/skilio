<template>
  <view class="container">
      <!-- 顶部导航栏 -->
      <view class="navbar">
        <view class="navbar-content">
          <text class="logo">学链<text class="highlight">引擎</text></text>
        </view>
      </view>
      <br><br>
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
      <view 
        class="nav-item" 
        :class="{ active: activeIndex === 2 }"
        @click="switchTab(2)"
      >
        草稿箱
        <view class="underline" v-if="activeIndex === 2"></view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- "我能教"表单 -->
      <view v-show="activeIndex === 0">
        <uni-section class="mb-10" title="基本信息" type="line">
          <view class="flex-row">
            <text class="input-title">标题<text style="color: red;">(必填)</text></text>
          </view>
          <input class="uni-input" v-model="from.title" maxlength="999" placeholder="请输入标题" />
          
          <view class="flex-row">
            <text class="input-title">分类<text style="color: red;">(必填)</text></text>
          </view>
          <uni-data-select
            v-model="from.type"
            :localdata="range"
            @change="handleTeachTypeChange"
            :clear="false"
            placeholder="请选择分类"
          ></uni-data-select>
        </uni-section>
        
        <uni-section class="mb-10" title="详细信息" type="line">
          <view class="flex-row">
            <text class="input-title">技能描述<text style="color: red;">(必填)</text></text>
            <view class="polish-btn" @click="polishDescription(0)">一键润色</view>
          </view>
          <textarea 
            class="textarea-input" 
            placeholder="请详细描述您的技能内容、教学方式等" 
            v-model="from.description"
            maxlength="500"
          ></textarea>
          <view class="word-count">{{ from.description.length }}/500</view>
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
                v-if="from.images.length < 1"
                @click="chooseImage"
              >
                <text class="upload-icon">+</text>
                <text class="upload-text">上传封面图片</text>
              </view>
            </view>
            <view class="upload-tip">上传一张封面图片，支持jpg、png格式</view>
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
        
        <!-- 底部操作按钮 -->
        <view class="bottom-actions">
          <button class="btn btn-draft" @click="saveDraft">保存为草稿</button>
          <button class="btn btn-publish" @click="publishSkill">立即发布</button>
        </view>
      </view>
      
      <!-- "想学习"表单 -->
      <view v-show="activeIndex === 1">
        <uni-section class="mb-10" title="基本信息" type="line">
          <view class="flex-row">
            <text class="input-title">学习需求标题<text style="color: red;">(必填)</text></text>
          </view>
          <input class="uni-input" v-model="learnForm.title" maxlength="999" placeholder="例如：想学习吉他弹唱入门" />
          <view class="form-hint">清晰的标题能帮助找到合适的老师</view>
          
          <view class="flex-row">
            <text class="input-title">技能分类<text style="color: red;">(必填)</text></text>
          </view>
          <uni-data-select
            v-model="learnForm.type"
            :localdata="range"
            @change="handleLearnTypeChange"
            :clear="false"
            placeholder="请选择分类"
          ></uni-data-select>
        </uni-section>
        
        <uni-section class="mb-10" title="详细描述" type="line">
          <view class="flex-row">
            <text class="input-title">学习需求描述<text style="color: red;">(必填)</text></text>
            <view class="polish-btn" @click="polishDescription(1)">一键润色</view>
          </view>
          <textarea 
            class="textarea-input" 
            placeholder="详细描述你想学习的内容、目标、当前基础等" 
            v-model="learnForm.description"
            maxlength="500"
          ></textarea>
          <view class="word-count">{{ learnForm.description.length }}/500</view>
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
        
        <!-- 底部操作按钮 -->
        <view class="bottom-actions">
          <button class="btn btn-draft" @click="saveLearnDraft">保存为草稿</button>
          <button class="btn btn-publish" @click="publishLearn">立即发布</button>
        </view>
      </view>
      
      <!-- 草稿箱 -->
      <view v-show="activeIndex === 2">
        <view class="draft-header">
          <text class="draft-title">草稿列表</text>
          <text class="clear-all" @click="clearAllDrafts">清空草稿箱</text>
        </view>
        
        <view v-if="draftList.length === 0" class="empty-drafts">
          <text class="empty-text">暂无草稿</text>
        </view>
        
        <view v-else class="draft-list">
          <view 
            v-for="(draft, index) in draftList" 
            :key="index"
            class="draft-item"
            @click="loadDraft(draft)"
          >
            <view class="draft-info">
              <text class="draft-item-title">{{ draft.courseName || '无标题' }}</text>
              <text class="draft-type">{{ getDraftTypeName(draft.type) }} | {{ getCategoryName(draft.categoryId) }}</text>
              <text class="draft-desc">{{ draft.description ? (draft.description.slice(0, 50) + (draft.description.length > 50 ? '...' : '')) : '无描述' }}</text>
              <text class="draft-time">{{ formatTime(draft.saveTime) }}</text>
            </view>
            <view class="draft-actions">
              <text class="delete-draft" @click.stop="deleteDraft(index)">删除</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import {ref, onMounted, computed} from 'vue'
import { publishCourse, uploadImage, getCategories } from '@/utils/release.js'
import { COURSE_TYPES, CATEGORY, RESPONSE_CODES } from '@/utils/constants.js'
import { retouchDescription } from '@/api/ai.js'

// 表单数据结构更新为只包含接口所需字段
const from = ref({
  title: '',       // courseName
  type: '',        // categoryId
  description: '', // description
  images: [],      // 第一张图片将作为 imageUrl
  price: ''        // skillcoinPrice
})

const activeIndex = ref(0)
const switchTab = (index) => {
  activeIndex.value = index;
  
  // 如果切换到"想学习"标签且分类数据还未加载，则加载分类数据
  if (index === 1 && range.value.length <= 1) {
    fetchCategories();
  }
  
  // 如果切换到草稿箱，加载草稿数据
  if (index === 2) {
    loadDrafts();
  }
}

// 分类相关
const range = ref([
  { value: CATEGORY.DEFAULT_ID, text: CATEGORY.DEFAULT_TEXT }
])

// 获取分类数据
const fetchCategories = () => {
  uni.showLoading({
    title: '加载中...'
  })
  
  getCategories()
    .then(res => {
      uni.hideLoading()
      console.log('API返回的分类数据:', res)
      if (res.code === RESPONSE_CODES.SUCCESS && res.data && res.data.length > 0) {
        // 将从API获取的分类数据转换为下拉框所需的格式
        const categories = res.data.map(item => {
          // 安全处理ID值，确保即使是null也能正确处理
          let id = '0';
          if (item.id !== null && item.id !== undefined) {
            id = typeof item.id === 'object' ? String(item.id) : item.id;
          }
          return {
            value: id,
            text: item.categoryName || '未命名分类'
          }
        }).filter(item => item.value !== '0'); // 过滤掉无效的分类
        
        console.log('处理后的分类数据:', categories)
        
        // 保留"请选择分类"选项，但确保值类型与API返回一致
        range.value = [
          { value: CATEGORY.DEFAULT_ID, text: CATEGORY.DEFAULT_TEXT },
          ...categories
        ]
      } else {
        console.error('获取分类失败, 响应数据:', res)
        uni.showToast({
          title: '获取分类失败',
          icon: 'none'
        })
      }
    })
    .catch(err => {
      uni.hideLoading()
      console.error('获取分类失败, 错误:', err)
      uni.showToast({
        title: '获取分类失败',
        icon: 'none'
      })
    })
}

// 页面加载时获取分类数据
onMounted(() => {
  fetchCategories()
})

// 图片上传相关方法
const chooseImage = () => {
  if (from.value.images.length >= 1) {
    uni.showToast({
      title: '最多上传1张图片',
      icon: 'none'
    })
    return
  }
  
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      // 上传图片到服务器
      const tempFilePaths = res.tempFilePaths
      
      // 显示加载中
      uni.showLoading({
        title: '上传中...'
      })
      
      // 上传图片
      uploadImage(tempFilePaths[0])
        .then(imageUrl => {
          // 上传成功，将图片URL添加到图片数组中
          from.value.images = [imageUrl]
          uni.hideLoading()
        })
        .catch(err => {
          uni.hideLoading()
          uni.showToast({
            title: '图片上传失败',
            icon: 'none'
          })
          console.error('图片上传失败:', err)
        })
    }
  })
}

// 删除图片
const deleteImage = (index) => {
  from.value.images.splice(index, 1)
}

// 构建课程数据
const buildCourseData = () => {
  // 确保所有字段都有有效值，特别是分类ID
  let categoryId = '';
  if (from.value.type && from.value.type !== CATEGORY.DEFAULT_ID) {
    categoryId = from.value.type;
  }
  
  const courseData = {
    categoryId: categoryId,
    type: COURSE_TYPES.TEACH, // 1: 想教
    courseName: from.value.title || '',
    imageUrl: from.value.images && from.value.images.length > 0 ? from.value.images[0] : '',
    description: from.value.description || '',
    skillcoinPrice: from.value.price ? parseFloat(from.value.price) : 0
  }
  
  console.log('发布课程数据:', courseData) // 添加日志帮助调试
  return courseData
}

// 草稿列表
const draftList = ref([])

// 加载本地草稿
const loadDrafts = () => {
  try {
    const draftsStr = uni.getStorageSync('skilio_drafts')
    if (draftsStr) {
      draftList.value = JSON.parse(draftsStr)
    } else {
      draftList.value = []
    }
  } catch (e) {
    console.error('加载草稿失败:', e)
    draftList.value = []
  }
}

// 保存草稿到本地
const saveDraftsToLocal = (drafts) => {
  try {
    uni.setStorageSync('skilio_drafts', JSON.stringify(drafts))
    return true
  } catch (e) {
    console.error('保存草稿失败:', e)
    return false
  }
}

// 保存为草稿
const saveDraft = () => {
  // 构建课程数据
  const courseData = buildCourseData()
  
  // 添加保存时间
  courseData.saveTime = new Date().getTime()
  
  // 加载当前草稿列表
  loadDrafts()
  
  // 添加到草稿列表
  draftList.value.unshift(courseData)
  
  // 保存到本地
  if (saveDraftsToLocal(draftList.value)) {
    uni.showToast({
      title: '已保存为草稿',
      icon: 'success'
    })
  } else {
    uni.showToast({
      title: '保存失败',
      icon: 'none'
    })
  }
}

// 立即发布
const publishSkill = () => {
  // 验证必填字段
  if (!validateForm()) {
    return
  }
  
  // 构建课程数据
  const courseData = buildCourseData()
  
  // 显示加载中
  uni.showLoading({
    title: '发布中...'
  })
  
  // 发布课程
  publishCourse(courseData)
    .then(res => {
      uni.hideLoading()
      if (res.code === RESPONSE_CODES.SUCCESS) {
        uni.showToast({
          title: '发布成功',
          icon: 'success',
          success: () => {
            // 发布成功后可以跳转到其他页面
            setTimeout(() => {
              uni.switchTab({ url: '/pages/index/index' })
            }, 1500)
          }
        })
      } else {
        uni.showToast({
          title: res.msg || '发布失败',
          icon: 'none'
        })
      }
    })
    .catch(err => {
      uni.hideLoading()
      uni.showToast({
        title: '发布失败',
        icon: 'none'
      })
      console.error('发布课程失败:', err)
    })
}

// 表单验证
const validateForm = () => {
  console.log('验证表单数据:', from.value) // 添加日志记录

  if (!from.value.title || !from.value.title.trim()) {
    uni.showToast({
      title: '请输入标题',
      icon: 'none'
    })
    return false
  }
  
  // 改进类型验证逻辑，处理各种边界情况
  const validType = from.value.type && 
                     from.value.type !== CATEGORY.DEFAULT_ID && 
                     from.value.type !== '' && 
                     from.value.type !== 0 &&
                     from.value.type !== '0';
  
  if (!validType) {
    uni.showToast({
      title: '请选择分类',
      icon: 'none'
    })
    return false
  }
  
  if (!from.value.description || !from.value.description.trim()) {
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
  
  if (isNaN(parseFloat(from.value.price)) || parseFloat(from.value.price) <= 0) {
    uni.showToast({
      title: '请输入有效的价格',
      icon: 'none'
    })
    return false
  }
  
  return true
}

// 学习需求表单 - 简化为只包含接口所需字段
const learnForm = ref({
  title: '',       // courseName
  type: '',        // categoryId
  description: '', // description
  price: ''        // skillcoinPrice
})

// 构建学习需求数据
const buildLearnData = () => {
  // 确保所有字段都有有效值，特别是分类ID
  let categoryId = '';
  if (learnForm.value.type && learnForm.value.type !== CATEGORY.DEFAULT_ID) {
    categoryId = learnForm.value.type;
  }
  
  // 确保所有字段都有有效值
  const learnData = {
    categoryId: categoryId,
    type: COURSE_TYPES.LEARN, // 0: 想学
    courseName: learnForm.value.title || '',
    imageUrl: '', // 学习需求不需要图片
    description: learnForm.value.description || '',
    skillcoinPrice: learnForm.value.price ? parseFloat(learnForm.value.price) : 0
  }
  
  console.log('发布学习需求数据:', learnData) // 添加日志帮助调试
  return learnData
}

// 保存学习需求为草稿
const saveLearnDraft = () => {
  // 构建学习需求数据
  const learnData = buildLearnData()
  
  // 添加保存时间
  learnData.saveTime = new Date().getTime()
  
  // 加载当前草稿列表
  loadDrafts()
  
  // 添加到草稿列表
  draftList.value.unshift(learnData)
  
  // 保存到本地
  if (saveDraftsToLocal(draftList.value)) {
    uni.showToast({
      title: '已保存为草稿',
      icon: 'success'
    })
  } else {
    uni.showToast({
      title: '保存失败',
      icon: 'none'
    })
  }
}

// 发布学习需求
const publishLearn = () => {
  // 验证必填字段
  if (!validateLearnForm()) {
    return
  }
  
  // 构建学习需求数据
  const learnData = buildLearnData()
  
  // 显示加载中
  uni.showLoading({
    title: '发布中...'
  })
  
  // 发布学习需求
  publishCourse(learnData)
    .then(res => {
      uni.hideLoading()
      if (res.code === RESPONSE_CODES.SUCCESS) {
        uni.showToast({
          title: '发布成功',
          icon: 'success',
          success: () => {
            // 发布成功后可以跳转到其他页面
            setTimeout(() => {
              uni.switchTab({ url: '/pages/index/index' })
            }, 1500)
          }
        })
      } else {
        uni.showToast({
          title: res.msg || '发布失败',
          icon: 'none'
        })
      }
    })
    .catch(err => {
      uni.hideLoading()
      uni.showToast({
        title: '发布失败',
        icon: 'none'
      })
      console.error('发布学习需求失败:', err)
    })
}

// 学习需求表单验证
const validateLearnForm = () => {
  console.log('验证学习需求表单数据:', learnForm.value) // 添加日志记录
  
  if (!learnForm.value.title || !learnForm.value.title.trim()) {
    uni.showToast({
      title: '请输入学习需求标题',
      icon: 'none'
    })
    return false
  }
  
  // 改进类型验证逻辑，处理各种边界情况
  const validType = learnForm.value.type && 
                     learnForm.value.type !== CATEGORY.DEFAULT_ID && 
                     learnForm.value.type !== '' && 
                     learnForm.value.type !== 0 &&
                     learnForm.value.type !== '0';
  
  if (!validType) {
    uni.showToast({
      title: '请选择技能分类',
      icon: 'none'
    })
    return false
  }
  
  if (!learnForm.value.description || !learnForm.value.description.trim()) {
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
  
  if (isNaN(parseFloat(learnForm.value.price)) || parseFloat(learnForm.value.price) <= 0) {
    uni.showToast({
      title: '请输入有效的价格',
      icon: 'none'
    })
    return false
  }
  
  return true
}

// 添加显式的分类选择处理函数
const handleTeachTypeChange = (value) => {
  console.log('教授课程分类变更:', value)
  
  // 检查值是否有效
  if (!value || value === CATEGORY.DEFAULT_ID || value === 0 || value === '0') {
    console.log('选择了默认分类或无效分类')
    from.value.type = '';
    return;
  }
  
  // 确保类型是字符串，而不是对象
  if (typeof value === 'object' && value !== null) {
    from.value.type = String(value.value || '');
  } else {
    from.value.type = String(value);
  }
  
  console.log('设置教授课程分类ID为:', from.value.type)
}

const handleLearnTypeChange = (value) => {
  console.log('学习需求分类变更:', value)
  
  // 检查值是否有效
  if (!value || value === CATEGORY.DEFAULT_ID || value === 0 || value === '0') {
    console.log('选择了默认分类或无效分类')
    learnForm.value.type = '';
    return;
  }
  
  // 确保类型是字符串，而不是对象
  if (typeof value === 'object' && value !== null) {
    learnForm.value.type = String(value.value || '');
  } else {
    learnForm.value.type = String(value);
  }
  
  console.log('设置学习需求分类ID为:', learnForm.value.type)
}

// 添加润色功能
const polishDescription = (tabIndex) => {
  // 确定当前操作的表单和数据
  const currentForm = tabIndex === 0 ? from.value : learnForm.value;
  const currentDescription = currentForm.description;
  const courseName = currentForm.title;
  
  // 获取分类名称
  let categoryName = '';
  if (currentForm.type && currentForm.type !== CATEGORY.DEFAULT_ID) {
    const selectedCategory = range.value.find(item => item.value === currentForm.type);
    categoryName = selectedCategory ? selectedCategory.text : '';
  }
  
  // 验证所有必填参数
  if (!courseName || !courseName.trim()) {
    uni.showToast({
      title: tabIndex === 0 ? '请先填写标题' : '请先填写学习需求标题',
      icon: 'none'
    });
    return;
  }
  
  if (!categoryName) {
    uni.showToast({
      title: '请先选择分类',
      icon: 'none'
    });
    return;
  }
  
  // 检查描述是否为空
  if (!currentDescription || !currentDescription.trim()) {
    uni.showToast({
      title: '请先输入描述内容',
      icon: 'none'
    });
    return;
  }
  
  // 显示加载中
  uni.showLoading({
    title: '润色中...'
  });
  
  // 调用AI润色API
  retouchDescription({ 
    courseName: courseName,
    categoryName: categoryName,
    description: currentDescription 
  })
    .then(res => {
      uni.hideLoading();
      
      if (res.code === RESPONSE_CODES.SUCCESS && res.data) {
        // 更新描述文本
        if (tabIndex === 0) {
          from.value.description = res.data;
        } else {
          learnForm.value.description = res.data;
        }
        
        uni.showToast({
          title: '润色成功',
          icon: 'success'
        });
      } else {
        uni.showToast({
          title: res.msg || '润色失败',
          icon: 'none'
        });
      }
    })
    .catch(err => {
      uni.hideLoading();
      uni.showToast({
        title: '润色失败',
        icon: 'none'
      });
      console.error('润色描述失败:', err);
    });
};

// 草稿相关方法
// 删除草稿
const deleteDraft = (index) => {
  uni.showModal({
    title: '提示',
    content: '确定要删除此草稿吗？',
    success: function(res) {
      if (res.confirm) {
        draftList.value.splice(index, 1)
        saveDraftsToLocal(draftList.value)
        uni.showToast({
          title: '删除成功',
          icon: 'success'
        })
      }
    }
  })
}

// 清空所有草稿
const clearAllDrafts = () => {
  if (draftList.value.length === 0) {
    uni.showToast({
      title: '草稿箱已经是空的',
      icon: 'none'
    })
    return
  }
  
  uni.showModal({
    title: '提示',
    content: '确定要清空所有草稿吗？此操作不可恢复！',
    success: function(res) {
      if (res.confirm) {
        draftList.value = []
        saveDraftsToLocal(draftList.value)
        uni.showToast({
          title: '已清空草稿箱',
          icon: 'success'
        })
      }
    }
  })
}

// 加载草稿到表单
const loadDraft = (draft) => {
  // 根据草稿类型加载到不同表单
  if (draft.type === COURSE_TYPES.TEACH) {
    // 加载到教学表单
    from.value.title = draft.courseName || ''
    from.value.type = draft.categoryId || ''
    from.value.description = draft.description || ''
    from.value.price = draft.skillcoinPrice ? String(draft.skillcoinPrice) : ''
    from.value.images = draft.imageUrl ? [draft.imageUrl] : []
    
    // 切换到"我能教"标签
    activeIndex.value = 0
  } else {
    // 加载到学习表单
    learnForm.value.title = draft.courseName || ''
    learnForm.value.type = draft.categoryId || ''
    learnForm.value.description = draft.description || ''
    learnForm.value.price = draft.skillcoinPrice ? String(draft.skillcoinPrice) : ''
    
    // 切换到"想学习"标签
    activeIndex.value = 1
  }
  
  uni.showToast({
    title: '已加载草稿',
    icon: 'success'
  })
}

// 获取分类名称
const getCategoryName = (categoryId) => {
  if (!categoryId) return '未分类'
  
  const category = range.value.find(item => item.value === categoryId)
  return category ? category.text : '未知分类'
}

// 获取草稿类型名称
const getDraftTypeName = (type) => {
  return type === COURSE_TYPES.TEACH ? '我能教' : '想学习'
}

// 格式化时间
const formatTime = (timestamp) => {
  if (!timestamp) return '未知时间'
  
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const hour = date.getHours().toString().padStart(2, '0')
  const minute = date.getMinutes().toString().padStart(2, '0')
  
  return `${year}-${month}-${day} ${hour}:${minute}`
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
    justify-content: space-between; /* 在两端对齐，中间留空 */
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

.polish-btn {
  background-color: #007AFF;
  color: #fff;
  padding: 4rpx 20rpx;
  border-radius: 30rpx;
  font-size: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10rpx;
  box-shadow: 0 2rpx 6rpx rgba(0, 122, 255, 0.3);
  transition: all 0.2s ease;
}

.polish-btn:active {
  background-color: #0062cc;
  transform: scale(0.98);
}

/* 草稿箱样式 */
.draft-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  padding-bottom: 20rpx;
  border-bottom: 1px solid #eee;
}

.draft-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.clear-all {
  font-size: 28rpx;
  color: #f56c6c;
}

.empty-drafts {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 100rpx;
}

.empty-text {
  font-size: 30rpx;
  color: #999;
  margin-top: 20rpx;
}

.draft-list {
  margin-top: 20rpx;
}

.draft-item {
  display: flex;
  justify-content: space-between;
  padding: 30rpx;
  margin-bottom: 20rpx;
  background-color: #fff;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  position: relative;
}

.draft-info {
  flex: 1;
  overflow: hidden;
}

.draft-item-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.draft-type {
  font-size: 24rpx;
  color: #007AFF;
  background-color: rgba(0, 122, 255, 0.1);
  padding: 2rpx 10rpx;
  border-radius: 6rpx;
  display: inline-block;
  margin-bottom: 10rpx;
}

.draft-desc {
  font-size: 28rpx;
  color: #666;
  line-height: 1.4;
  margin-bottom: 10rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.draft-time {
  font-size: 24rpx;
  color: #999;
}

.draft-actions {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.delete-draft {
  font-size: 28rpx;
  color: #f56c6c;
  padding: 10rpx;
}
</style>