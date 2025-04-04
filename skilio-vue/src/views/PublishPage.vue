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
            <el-select v-model="teachForm.category" placeholder="请选择分类" class="form-select">
              <el-option v-for="item in categories" :key="item.value" :label="item.label" :value="item.value" />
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
            <label class="form-label">技能描述<span>*</span></label>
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
              <el-upload class="upload-container" action="/api/upload" :show-file-list="false"
                :on-success="handleCoverSuccess" :before-upload="beforeCoverUpload" :on-error="handleCoverError">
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
              <el-input-number v-model="teachForm.price" :min="1" :max="10000" />
              <div class="price-unit">技能币</div>
            </div>
            <div class="form-hint">合理的价格更容易获得匹配</div>
          </div>
        </div>

        <div class="form-actions">
          <el-button class="btn-outline" @click="saveAsDraft('teach')">保存草稿</el-button>
          <el-button type="primary" class="btn-primary" @click="publishSkill('teach')">立即发布</el-button>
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
            <el-select v-model="learnForm.category" placeholder="请选择分类" class="form-select">
              <el-option v-for="item in categories" :key="item.value" :label="item.label" :value="item.value" />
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
            <label class="form-label">学习需求描述<span>*</span></label>
            <el-input v-model="learnForm.description" type="textarea" :rows="4" placeholder="详细描述你想学习的内容、目标、当前基础等"
              class="form-textarea" />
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
              <el-input-number v-model="learnForm.price" :min="1" :max="10000" />
              <div class="price-unit">技能币</div>
            </div>
            <div class="form-hint">合理的价格更容易获得匹配</div>
          </div>
        </div>

        <div class="form-actions">
          <el-button class="btn-outline" @click="saveAsDraft('learn')">保存草稿</el-button>
          <el-button type="primary" class="btn-primary" @click="publishSkill('learn')">立即发布</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  InfoFilled, Document, Picture, Money, Plus
} from '@element-plus/icons-vue'

defineOptions({
  name: 'PublishPage'
})

// 发布类型
const publishType = ref('teach')

// 技能分类
const categories = [
  { value: 'programming', label: '编程开发' },
  { value: 'design', label: '设计创意' },
  { value: 'language', label: '语言学习' },
  { value: 'music', label: '音乐艺术' },
  { value: 'sports', label: '运动健身' },
  { value: 'career', label: '职场技能' },
  { value: 'life', label: '生活技巧' }
]

// 我能教表单数据
const teachForm = reactive({
  title: '',
  category: '',
  description: '',
  price: 20,
})

// 想学习表单数据
const learnForm = reactive({
  title: '',
  category: '',
  description: '',
  price: 15,
})

const coverUrl = ref('')

// 保存为草稿
const saveAsDraft = (formType: 'teach' | 'learn') => {
  const form = formType === 'teach' ? teachForm : learnForm
  console.log('保存草稿:', form)
  ElMessage.success('已保存为草稿')
}

// 发布技能
const publishSkill = (formType: 'teach' | 'learn') => {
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

  console.log('发布技能:', form)
  ElMessage.success('发布成功！')
}

// 上传前验证
const beforeCoverUpload = (file: File) => {
  const isImage = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt5M = file.size / 1024 / 1024 < 5

  if (!isImage) {
    ElMessage.error('封面图片只能是 JPG 或 PNG 格式!')
    return false
  }
  if (!isLt5M) {
    ElMessage.error('封面图片大小不能超过 5MB!')
    return false
  }
  return true
}

// 上传成功回调
const handleCoverSuccess = (res: any) => {
  coverUrl.value = res.url
  ElMessage.success('封面上传成功')
}

// 上传失败回调
const handleCoverError = () => {
  ElMessage.error('封面上传失败，请重试')
}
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
  height: 300px;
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
</style>