<template>
  <div class="publish-page">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-title">
        <h1>发布技能</h1>
        <p>分享你的技能，或者寻找想学习的技能</p>
      </div>

      <!-- 发布类型选择 -->
      <div class="publish-type">
        <div class="type-selector">
          <div :class="['type-option', publishType === 'teach' ? 'active' : '']" @click="publishType = 'teach'">我能教
          </div>
          <div :class="['type-option', publishType === 'learn' ? 'active' : '']" @click="publishType = 'learn'">想学习
          </div>
        </div>
      </div>

      <!-- 我能教表单 -->
      <div v-show="publishType === 'teach'" class="form-card">
        <div class="form-section">
          <h3>
            <el-icon>
              <InfoFilled />
            </el-icon> 基本信息
          </h3>
          <div class="form-group">
            <label class="form-label">技能标题<span>*</span></label>
            <el-input v-model="teachForm.title" placeholder="例如：Vue.js前端开发入门到精通" />
            <div class="form-hint">简洁明了的标题能吸引更多学习者</div>
          </div>
          <div class="form-group">
            <label class="form-label">技能分类<span>*</span></label>
            <el-select v-model="teachForm.category" placeholder="请选择分类" class="form-select" :loading="categoriesLoading"
              @focus="fetchCategories">
              <el-option v-for="item in categories" :key="item.id" :label="item.label" :value="item.value" />
            </el-select>
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Document />
            </el-icon> 详细描述
          </h3>
          <div class="form-group">
            <div class="label-container">
              <label class="form-label">技能描述<span>*</span></label>
              <el-button class="retouch-btn" type="primary" :loading="teachRetouchLoading" @click="handleRetouchDescription('teach')">
                <el-icon><Magic /></el-icon> AI润色
              </el-button>
            </div>
            <el-input v-model="teachForm.description" type="textarea" :rows="4" placeholder="详细描述你的技能内容、教学方式、适合人群等"
              class="form-textarea" />
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Picture />
            </el-icon> 课程封面
          </h3>
          <div class="form-group">
            <div class="cover-upload">
              <el-upload class="upload-container" action="/api/common/upload/image" :show-file-list="false"
                :headers="uploadHeaders" name="file" method="post" :on-success="handleCoverSuccess"
                :before-upload="beforeCoverUpload" :on-error="handleCoverError">
                <div v-if="!coverUrl" class="upload-placeholder">
                  <el-icon class="upload-icon">
                    <Plus />
                  </el-icon>
                  <div class="upload-text">点击上传课程封面图</div>
                  <div class="upload-tip">支持 JPG、PNG 格式，建议尺寸 800x600px</div>
                </div>
                <img v-else :src="coverUrl" class="cover-preview">
              </el-upload>
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Money />
            </el-icon> 价格设置
          </h3>
          <div class="form-group">
            <label class="form-label">总价格<span>*</span></label>
            <div class="price-input">
              <el-input-number v-model="teachForm.price" :min="0" :max="10000" :precision="0"
                :controls-position="'right'" :step="1" @change="handleTeachPriceChange" />
              <div class="price-unit">技能币</div>
            </div>
            <div class="form-hint">合理的价格更容易获得匹配</div>
          </div>
        </div>

        <div class="form-actions">
          <el-button class="btn-outline" @click="saveAsDraft('teach')">保存草稿</el-button>
          <el-button class="btn-danger" @click="handleClearDraft('teach')">清除草稿</el-button>
          <el-button type="primary" class="btn-primary" @click="publishSkill('teach')">立即发布</el-button>
        </div>
        <!-- 草稿状态提示 -->
        <div v-if="hasDraft.teach" class="draft-status">
          <el-icon>
            <InfoFilled />
          </el-icon>
          <span>有未发布的草稿 ({{ formatDraftTime(draftTimestamps.teach) }})</span>
        </div>
      </div>

      <!-- 想学习表单 -->
      <div v-show="publishType === 'learn'" class="form-card">
        <div class="form-section">
          <h3>
            <el-icon>
              <InfoFilled />
            </el-icon> 基本信息
          </h3>
          <div class="form-group">
            <label class="form-label">学习需求标题<span>*</span></label>
            <el-input v-model="learnForm.title" placeholder="例如：想学习吉他弹唱入门" />
            <div class="form-hint">清晰的标题能帮助找到合适的老师</div>
          </div>
          <div class="form-group">
            <label class="form-label">技能分类<span>*</span></label>
            <el-select v-model="learnForm.category" placeholder="请选择分类" class="form-select" :loading="categoriesLoading"
              @focus="fetchCategories">
              <el-option v-for="item in categories" :key="item.id" :label="item.label" :value="item.value" />
            </el-select>
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Document />
            </el-icon> 详细描述
          </h3>
          <div class="form-group">
            <div class="label-container">
              <label class="form-label">学习需求描述<span>*</span></label>
              <el-button class="retouch-btn" type="primary" :loading="learnRetouchLoading" @click="handleRetouchDescription('learn')">
                <el-icon><Magic /></el-icon> AI润色
              </el-button>
            </div>
            <el-input v-model="learnForm.description" type="textarea" :rows="4" placeholder="详细描述你想学习的内容、目标、当前基础等"
              class="form-textarea" />
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Picture />
            </el-icon> 课程封面
          </h3>
          <div class="form-group">
            <div class="cover-upload">
              <el-upload class="upload-container" action="/api/common/upload/image" :show-file-list="false"
                :headers="uploadHeaders" name="file" method="post" :on-success="handleLearnCoverSuccess"
                :before-upload="beforeCoverUpload" :on-error="handleCoverError">
                <div v-if="!learnCoverUrl" class="upload-placeholder">
                  <el-icon class="upload-icon">
                    <Plus />
                  </el-icon>
                  <div class="upload-text">点击上传课程封面图</div>
                  <div class="upload-tip">支持 JPG、PNG 格式，建议尺寸 800x600px</div>
                </div>
                <img v-else :src="learnCoverUrl" class="cover-preview">
              </el-upload>
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Money />
            </el-icon> 价格设置
          </h3>
          <div class="form-group">
            <label class="form-label">总价格<span>*</span></label>
            <div class="price-input">
              <el-input-number v-model="learnForm.price" :min="0" :max="10000" :precision="0"
                :controls-position="'right'" :step="1" @change="handleLearnPriceChange" />
              <div class="price-unit">技能币</div>
            </div>
            <div class="form-hint">合理的价格更容易获得匹配</div>
          </div>
        </div>

        <div class="form-actions">
          <el-button class="btn-outline" @click="saveAsDraft('learn')">保存草稿</el-button>
          <el-button class="btn-danger" @click="handleClearDraft('learn')">清除草稿</el-button>
          <el-button type="primary" class="btn-primary" @click="publishSkill('learn')">立即发布</el-button>
        </div>
        <!-- 草稿状态提示 -->
        <div v-if="hasDraft.learn" class="draft-status">
          <el-icon>
            <InfoFilled />
          </el-icon>
          <span>有未发布的草稿 ({{ formatDraftTime(draftTimestamps.learn) }})</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import { publishTeachSkill, publishLearnSkill, listCategories, retouchDescription } from '../api/course'
import type { TeachSkillRequest, LearnSkillRequest, RetouchDescriptionDTO } from '../api/course'
import Cookies from 'js-cookie'
import { MagicStick as Magic } from '@element-plus/icons-vue'

// 分类选项类型
interface CategoryOption {
  id: number
  value: string
  label: string
  categoryName: string
  status: boolean
}

defineOptions({
  name: 'PublishPage'
})

const router = useRouter()

// 发布类型
const publishType = ref('teach')

// 上传请求头
const uploadHeaders = reactive({
  Authorization: Cookies.get('wx_token') || Cookies.get('token') || '',
  // 如果后端需要其他头信息，可以在这里添加
})

// 技能分类列表
const categories = ref<CategoryOption[]>([])
const categoriesLoading = ref(false)

// 获取技能分类
const fetchCategories = async () => {
  categoriesLoading.value = true
  try {
    const result = await listCategories()
    categories.value = result.map(item => ({
      ...item,
      value: item.id.toString(),
      label: item.categoryName
    }))
    console.log('分类数据获取成功:', categories.value)
  } catch (error) {
    console.error('获取分类数据失败:', error)
    ElMessage.error('获取分类数据失败，请刷新页面重试')
  } finally {
    categoriesLoading.value = false
  }
}

// 我能教表单数据
const teachForm = reactive({
  title: '',
  category: '',
  description: '',
  price: 0,
})

// 想学习表单数据
const learnForm = reactive({
  title: '',
  category: '',
  description: '',
  price: 0,
})

// 确保价格始终为整数
const handlePriceChange = (value: any) => {
  if (value !== undefined && !Number.isInteger(Number(value))) {
    // 不自动转换为整数，而是提示用户
    ElMessage.warning({
      message: '请输入整数，小数价格将无法提交',
      duration: 3000
    })
    // 不重置价格，让用户自己修改
  }
}

// 处理教学价格变更
const handleTeachPriceChange = (value: any) => {
  handlePriceChange(value)
}

// 处理学习价格变更
const handleLearnPriceChange = (value: any) => {
  handlePriceChange(value)
}

const coverUrl = ref('')
// 为"想学习"添加封面URL
const learnCoverUrl = ref('')

// 本地存储键名
const TEACH_DRAFT_KEY = 'skillioTeachDraft'
const LEARN_DRAFT_KEY = 'skillioLearnDraft'
const COVER_URL_KEY = 'skillioCoverUrl'
const LEARN_COVER_URL_KEY = 'skillioLearnCoverUrl'

// 草稿状态
const hasDraft = reactive({
  teach: false,
  learn: false
})

// 草稿时间戳
const draftTimestamps = reactive({
  teach: '',
  learn: ''
})

// 格式化草稿保存时间
const formatDraftTime = (timestamp: string) => {
  if (!timestamp) return '刚刚'

  const draftDate = new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - draftDate.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))

  if (diffMins < 1) return '刚刚'
  if (diffMins < 60) return `${diffMins}分钟前`

  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}小时前`

  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 30) return `${diffDays}天前`

  const month = draftDate.getMonth() + 1
  const day = draftDate.getDate()
  return `${month}月${day}日`
}

// 保存为草稿（存储到localStorage）
const saveAsDraft = (formType: 'teach' | 'learn') => {
  try {
    const form = formType === 'teach' ? teachForm : learnForm

    if (!form.title && !form.category && !form.description) {
      ElMessage.warning('表单没有内容，无需保存')
      return
    }

    const now = new Date().toISOString()

    // 准备要保存的数据
    const draftData = formType === 'teach'
      ? {
        title: teachForm.title,
        category: teachForm.category,
        description: teachForm.description,
        price: teachForm.price,
        timestamp: now
      }
      : {
        title: learnForm.title,
        category: learnForm.category,
        description: learnForm.description,
        price: learnForm.price,
        timestamp: now
      };

    // 保存到localStorage
    localStorage.setItem(
      formType === 'teach' ? TEACH_DRAFT_KEY : LEARN_DRAFT_KEY,
      JSON.stringify(draftData)
    )

    // 如果是教学技能，还需要保存封面URL
    if (formType === 'teach' && coverUrl.value) {
      localStorage.setItem(COVER_URL_KEY, coverUrl.value)
    }

    // 如果是学习需求，也保存封面URL
    if (formType === 'learn' && learnCoverUrl.value) {
      localStorage.setItem(LEARN_COVER_URL_KEY, learnCoverUrl.value)
    }

    // 更新草稿状态
    hasDraft[formType] = true
    draftTimestamps[formType] = now

    ElMessage.success('已保存为草稿')
  } catch (error) {
    console.error('保存草稿失败:', error)
    ElMessage.error('保存草稿失败，请检查浏览器存储是否可用')
  }
}

// 加载草稿
const loadDraft = (formType: 'teach' | 'learn') => {
  try {
    const key = formType === 'teach' ? TEACH_DRAFT_KEY : LEARN_DRAFT_KEY
    const draftJson = localStorage.getItem(key)

    if (draftJson) {
      const draft = JSON.parse(draftJson)
      const form = formType === 'teach' ? teachForm : learnForm

      // 恢复表单数据
      form.title = draft.title || ''
      form.category = draft.category || ''
      form.description = draft.description || ''
      form.price = draft.price || (formType === 'teach' ? 0 : 0)

      // 更新草稿状态
      hasDraft[formType] = true
      draftTimestamps[formType] = draft.timestamp || ''

      // 如果是教学技能，还需要恢复封面URL
      if (formType === 'teach') {
        coverUrl.value = localStorage.getItem(COVER_URL_KEY) || ''
      }

      // 如果是学习需求，也恢复封面URL
      if (formType === 'learn') {
        learnCoverUrl.value = localStorage.getItem(LEARN_COVER_URL_KEY) || ''
      }

      ElMessage.success('已加载上次保存的草稿')
      return true
    }

    // 没有草稿，重置状态
    hasDraft[formType] = false
    draftTimestamps[formType] = ''

    return false
  } catch (error) {
    console.error('加载草稿失败:', error)
    return false
  }
}

// 清除草稿
const clearDraft = (formType: 'teach' | 'learn') => {
  const key = formType === 'teach' ? TEACH_DRAFT_KEY : LEARN_DRAFT_KEY
  localStorage.removeItem(key)
  if (formType === 'teach') {
    localStorage.removeItem(COVER_URL_KEY)
  }
  if (formType === 'learn') {
    localStorage.removeItem(LEARN_COVER_URL_KEY)
  }

  // 更新草稿状态
  hasDraft[formType] = false
  draftTimestamps[formType] = ''
}

// 处理清除草稿按钮点击
const handleClearDraft = (formType: 'teach' | 'learn') => {
  ElMessageBox.confirm(
    '确定要清除草稿吗？此操作不可恢复。',
    '清除草稿',
    {
      confirmButtonText: '确定清除',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(() => {
      // 清除草稿
      clearDraft(formType)

      // 重置表单
      const form = formType === 'teach' ? teachForm : learnForm
      form.title = ''
      form.category = ''
      form.description = ''
      form.price = formType === 'teach' ? 0 : 0

      // 如果是教学技能，还需要清除封面
      if (formType === 'teach') {
        coverUrl.value = ''
      }

      // 如果是学习需求，也清除封面
      if (formType === 'learn') {
        learnCoverUrl.value = ''
      }

      ElMessage.success('草稿已清除')
    })
    .catch(() => {
      // 用户取消操作
    })
}

// 发布技能
const publishSkill = async (formType: 'teach' | 'learn') => {
  try {
    const form = formType === 'teach' ? teachForm : learnForm

    // 表单验证
    if (!form.title) {
      ElMessage.error('请填写标题')
      return
    }

    if (!form.category) {
      ElMessage.error('请选择分类')
      return
    }

    if (!form.description) {
      ElMessage.error('请填写描述')
      return
    }

    // 检查价格是否为整数
    if (!Number.isInteger(form.price) || form.price !== Math.floor(form.price)) {
      ElMessageBox.alert('技能币必须为整数，请重新填写', '格式错误', {
        confirmButtonText: '确定',
        type: 'warning',
      })
      return
    }

    // 对于教授技能，需要验证封面
    if (formType === 'teach' && !coverUrl.value) {
      ElMessage.warning('建议上传课程封面，让你的技能更吸引人')
    }

    // 对于学习需求，也验证封面
    if (formType === 'learn' && !learnCoverUrl.value) {
      ElMessage.warning('建议上传课程封面，让你的需求更吸引人')
    }

    // 准备请求数据
    if (formType === 'teach') {
      const teachData: TeachSkillRequest = {
        courseName: teachForm.title,
        categoryId: Number(teachForm.category),
        description: teachForm.description,
        skillcoinPrice: teachForm.price,
        imageUrl: coverUrl.value
      }

      // 发布教授技能
      await publishTeachSkill(teachData)
      ElMessage.success('发布成功！')

      // 发布成功后清除草稿
      clearDraft('teach')

      // 重置表单而不是跳转
      teachForm.title = ''
      teachForm.category = ''
      teachForm.description = ''
      teachForm.price = 0
      coverUrl.value = ''
    } else {
      const learnData: LearnSkillRequest = {
        courseName: learnForm.title,
        categoryId: Number(learnForm.category),
        description: learnForm.description,
        skillcoinPrice: learnForm.price,
        imageUrl: learnCoverUrl.value // 添加学习需求封面URL
      }

      // 发布学习需求
      await publishLearnSkill(learnData)
      ElMessage.success('发布成功！')

      // 发布成功后清除草稿
      clearDraft('learn')

      // 重置表单而不是跳转
      learnForm.title = ''
      learnForm.category = ''
      learnForm.description = ''
      learnForm.price = 0
      learnCoverUrl.value = ''
    }
  } catch (error) {
    console.error('发布失败:', error)
    ElMessage.error('发布失败，请重试')
  }
}

// 上传前验证
const beforeCoverUpload = (file: File) => {
  console.log('准备上传文件:', file.name, file.type, file.size)

  // 检查文件类型
  const isImage = file.type === 'image/jpeg' ||
    file.type === 'image/png' ||
    file.type === 'image/jpg' ||
    file.type === 'image/gif'

  // 检查文件大小，限制为5MB
  const isLt5M = file.size / 1024 / 1024 < 5

  if (!isImage) {
    ElMessage.error('封面图片只能是 JPG、PNG 或 GIF 格式!')
    console.error('文件类型错误:', file.type)
    return false
  }
  if (!isLt5M) {
    ElMessage.error('封面图片大小不能超过 5MB!')
    console.error('文件过大:', file.size / 1024 / 1024, 'MB')
    return false
  }

  // 返回true允许上传
  console.log('文件验证通过，准备上传')
  return true
}

// 上传成功回调
const handleCoverSuccess = (res: any, file: File) => {
  console.log('上传成功，收到响应:', res)
  console.log('上传的文件:', file)

  try {
    // 尝试各种可能的响应格式
    let imageUrl = ''

    // 情况1: res直接就是URL字符串
    if (typeof res === 'string') {
      imageUrl = res
    }
    // 情况2: res是标准的Result<String>格式 {code: 1, data: "URL", msg: "成功"}
    else if (res && res.code === 1 && res.data) {
      imageUrl = res.data
    }
    // 情况3: res包含url属性
    else if (res && res.url) {
      imageUrl = res.url
    }
    // 情况4: 使用JSON解析尝试
    else if (typeof res === 'string' && res.includes('{')) {
      const parsedRes = JSON.parse(res)
      if (parsedRes.code === 1 && parsedRes.data) {
        imageUrl = parsedRes.data
      } else if (parsedRes.url) {
        imageUrl = parsedRes.url
      }
    }

    if (imageUrl) {
      coverUrl.value = imageUrl
      ElMessage.success('封面上传成功')
    } else {
      throw new Error('无法从响应中获取图片URL')
    }
  } catch (error) {
    console.error('处理上传响应失败:', error)
    ElMessage.error('上传响应处理失败，请重试')
  }
}

// 学习需求封面上传成功回调
const handleLearnCoverSuccess = (res: any, file: File) => {
  console.log('上传成功，收到响应:', res)
  console.log('上传的文件:', file)

  try {
    // 尝试各种可能的响应格式
    let imageUrl = ''

    // 情况1: res直接就是URL字符串
    if (typeof res === 'string') {
      imageUrl = res
    }
    // 情况2: res是标准的Result<String>格式 {code: 1, data: "URL", msg: "成功"}
    else if (res && res.code === 1 && res.data) {
      imageUrl = res.data
    }
    // 情况3: res包含url属性
    else if (res && res.url) {
      imageUrl = res.url
    }
    // 情况4: 使用JSON解析尝试
    else if (typeof res === 'string' && res.includes('{')) {
      const parsedRes = JSON.parse(res)
      if (parsedRes.code === 1 && parsedRes.data) {
        imageUrl = parsedRes.data
      } else if (parsedRes.url) {
        imageUrl = parsedRes.url
      }
    }

    if (imageUrl) {
      learnCoverUrl.value = imageUrl
      ElMessage.success('封面上传成功')
    } else {
      throw new Error('无法从响应中获取图片URL')
    }
  } catch (error) {
    console.error('处理上传响应失败:', error)
    ElMessage.error('上传响应处理失败，请重试')
  }
}

// 上传失败回调
const handleCoverError = (err: any, file: any, fileList: any) => {
  console.error('上传失败详情:', err)
  console.error('上传的文件:', file)
  console.error('文件列表:', fileList)

  let errorMessage = '封面上传失败，请重试'

  // 尝试从错误对象中提取更详细的信息
  if (err.message) {
    errorMessage += `: ${err.message}`
  } else if (err.status) {
    errorMessage += `: 服务器返回状态码 ${err.status}`
  }

  ElMessage.error(errorMessage)
}

// 润色加载状态
const teachRetouchLoading = ref(false)
const learnRetouchLoading = ref(false)

// 处理AI润色描述
const handleRetouchDescription = async (formType: 'teach' | 'learn') => {
  const form = formType === 'teach' ? teachForm : learnForm
  
  // 表单验证
  if (!form.title) {
    ElMessage.warning('请先填写技能标题')
    return
  }
  
  if (!form.category) {
    ElMessage.warning('请先选择技能分类')
    return
  }
  
  if (!form.description || form.description.trim() === '') {
    ElMessage.warning('请先填写描述内容，再进行AI润色')
    return
  }
  
  try {
    // 设置加载状态
    if (formType === 'teach') {
      teachRetouchLoading.value = true
    } else {
      learnRetouchLoading.value = true
    }
    
    // 获取分类名称
    const categoryObj = categories.value.find(c => c.value === form.category)
    const categoryName = categoryObj ? categoryObj.categoryName : ''
    
    // 准备请求数据
    const retouchData: RetouchDescriptionDTO = {
      courseName: form.title,
      categoryName: categoryName,
      description: form.description
    }
    
    // 调用润色API
    const result = await retouchDescription(retouchData)
    
    // 更新描述
    form.description = result
    
    ElMessage.success('AI润色成功')
  } catch (error) {
    console.error('AI润色失败:', error)
    ElMessage.error('AI润色失败，请重试')
  } finally {
    // 清除加载状态
    if (formType === 'teach') {
      teachRetouchLoading.value = false
    } else {
      learnRetouchLoading.value = false
    }
  }
}

// 组件挂载时自动加载草稿
onMounted(() => {
  // 获取分类数据
  fetchCategories()

  // 根据当前选中的类型加载对应的草稿
  loadDraft(publishType.value as 'teach' | 'learn')

  // 监听类型切换，加载对应草稿
  watch(publishType, (newType) => {
    loadDraft(newType as 'teach' | 'learn')
  })
})
</script>

<style scoped>
.publish-page {
  margin-top: 80px;
  padding-bottom: 70px;
}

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

/* 发布类型选择 */
.publish-type {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.type-selector {
  display: flex;
  background-color: #eef1ff;
  border-radius: 30px;
  padding: 5px;
  width: 300px;
}

.type-option {
  flex: 1;
  text-align: center;
  padding: 10px 0;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

.type-option.active {
  background-color: #4a6bff;
  color: white;
}

/* 表单卡片 */
.form-card {
  background-color: white;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.form-section {
  margin-bottom: 25px;
}

.form-section:last-child {
  margin-bottom: 0;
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

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.form-label span {
  color: #ff6b4a;
  margin-left: 4px;
}

.form-hint {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}

/* 图片上传 */
.upload-container {
  border: 2px dashed #ddd;
  border-radius: 8px;
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.upload-container:hover {
  border-color: #4a6bff;
  background-color: #f8faff;
}

.upload-icon {
  font-size: 40px;
  color: #4a6bff;
  margin-bottom: 15px;
}

.upload-text {
  color: #666;
  margin-bottom: 10px;
}

.upload-hint {
  font-size: 14px;
  color: #999;
}

/* 价格设置 */
.price-input {
  display: flex;
  align-items: center;
}

.price-unit {
  margin-left: 10px;
  font-weight: 500;
  color: #ff6b4a;
}

/* 草稿状态提示 */
.draft-status {
  margin-top: 15px;
  display: flex;
  align-items: center;
  color: #1890ff;
  font-size: 14px;
  padding: 10px 15px;
  background-color: #e6f7ff;
  border-radius: 8px;
}

.draft-status .el-icon {
  font-size: 16px;
  margin-right: 8px;
}

/* 按钮 */
.form-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 30px;
}

.btn-primary {
  background-color: #4a6bff;
  border-color: #4a6bff;
}

.btn-outline {
  color: #4a6bff;
  border-color: #4a6bff;
}

.btn-danger {
  color: #f56c6c;
  border-color: #f56c6c;
}

.btn-danger:hover {
  background-color: #f56c6c;
  color: white;
  border-color: #f56c6c;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .publish-page {
    margin-top: 70px;
  }

  .form-card {
    padding: 20px;
  }

  .page-title h1 {
    font-size: 24px;
  }

  .form-actions {
    flex-direction: column;
  }

  .form-actions .el-button {
    width: 100%;
  }
}

.cover-upload {
  width: 100%;
  margin-bottom: 20px;
}

.upload-placeholder {
  padding: 40px 20px;
  text-align: center;
}

.cover-preview {
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
}

:deep(.el-upload) {
  width: 100%;
}

:deep(.el-upload-dragger) {
  width: 100%;
  height: auto;
}

.description-container {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
}

.form-textarea {
  flex: 1;
}

.label-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.retouch-btn {
  height: 32px;
  min-width: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 0 12px;
  font-size: 13px;
  background-color: #4a6bff;
  border-color: #4a6bff;
  opacity: 0.9;
}

.retouch-btn:hover {
  opacity: 1;
}

@media (max-width: 768px) {
  .label-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .retouch-btn {
    width: 100%;
  }
}
</style>