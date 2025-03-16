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
          <div class="form-group">
            <label class="form-label">技能标签</label>
            <el-input v-model="tagInput" placeholder="输入标签并按回车添加" @keyup.enter="addTag('teach')" />
            <div class="tags-container">
              <el-tag v-for="(tag, index) in teachForm.tags" :key="index" class="tag selected" closable
                @close="removeTag('teach', index)">
                {{ tag }}
              </el-tag>
            </div>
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
          <div class="form-group">
            <label class="form-label">你的经验与资质</label>
            <el-input v-model="teachForm.experience" type="textarea" :rows="4" placeholder="描述你在这个领域的经验、资质或成就"
              class="form-textarea" />
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Picture />
            </el-icon> 技能展示
          </h3>
          <div class="form-group">
            <label class="form-label">上传图片</label>
            <el-upload class="upload-container" action="#" :auto-upload="false" :on-change="handleFileChange"
              :on-remove="handleFileRemove" :file-list="teachForm.fileList" list-type="picture-card" :limit="5"
              multiple>
              <el-icon class="upload-icon">
                <Plus />
              </el-icon>
              <div class="upload-text">点击或拖拽上传图片</div>
              <div class="upload-hint">支持 JPG、PNG 格式，最多上传 5 张</div>
            </el-upload>
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Money />
            </el-icon> 价格设置
          </h3>
          <div class="form-group">
            <label class="form-label">每小时价格<span>*</span></label>
            <div class="price-input">
              <el-input-number v-model="teachForm.price" :min="1" :max="1000" />
              <div class="price-unit">技能币/小时</div>
            </div>
            <div class="form-hint">合理的价格更容易获得匹配</div>
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Calendar />
            </el-icon> 可教授时间
          </h3>
          <div class="form-group">
            <label class="form-label">可教授时段<span>*</span></label>
            <div class="tags-container">
              <el-tag v-for="(time, index) in availableTimes" :key="index"
                :class="['tag', teachForm.availableTimes.includes(time) ? 'selected' : '']"
                @click="toggleTimeTag('teach', time)">
                {{ time }}
              </el-tag>
            </div>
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
          <div class="form-group">
            <label class="form-label">技能标签</label>
            <el-input v-model="tagInput" placeholder="输入标签并按回车添加" @keyup.enter="addTag('learn')" />
            <div class="tags-container">
              <el-tag v-for="(tag, index) in learnForm.tags" :key="index" class="tag selected" closable
                @close="removeTag('learn', index)">
                {{ tag }}
              </el-tag>
            </div>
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
          <div class="form-group">
            <label class="form-label">对老师的期望</label>
            <el-input v-model="learnForm.expectations" type="textarea" :rows="4" placeholder="描述你对老师的期望，如教学经验、风格等"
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
            <label class="form-label">每小时价格<span>*</span></label>
            <div class="price-input">
              <el-input-number v-model="learnForm.price" :min="1" :max="1000" />
              <div class="price-unit">技能币/小时</div>
            </div>
            <div class="form-hint">合理的价格更容易获得匹配</div>
          </div>
        </div>

        <div class="form-section">
          <h3>
            <el-icon>
              <Calendar />
            </el-icon> 可学习时间
          </h3>
          <div class="form-group">
            <label class="form-label">可学习时段<span>*</span></label>
            <div class="tags-container">
              <el-tag v-for="(time, index) in availableTimes" :key="index"
                :class="['tag', learnForm.availableTimes.includes(time) ? 'selected' : '']"
                @click="toggleTimeTag('learn', time)">
                {{ time }}
              </el-tag>
            </div>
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
  InfoFilled, Document, Picture, Money, Calendar, Plus
} from '@element-plus/icons-vue'

defineOptions({
  name: 'PublishPage'
})

// 发布类型
const publishType = ref('teach')

// 标签输入
const tagInput = ref('')

// 可选时间段
const availableTimes = ['工作日白天', '工作日晚上', '周末全天']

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
  tags: ['前端开发', 'Vue.js', 'JavaScript'],
  description: '',
  experience: '',
  fileList: [],
  price: 20,
  availableTimes: ['工作日晚上', '周末全天']
})

// 想学习表单数据
const learnForm = reactive({
  title: '',
  category: '',
  tags: ['吉他', '民谣', '弹唱'],
  description: '',
  expectations: '',
  price: 15,
  availableTimes: ['工作日晚上', '周末全天']
})

// 添加标签
const addTag = (formType: 'teach' | 'learn') => {
  if (tagInput.value.trim()) {
    const form = formType === 'teach' ? teachForm : learnForm
    if (!form.tags.includes(tagInput.value.trim())) {
      form.tags.push(tagInput.value.trim())
    }
    tagInput.value = ''
  }
}

// 移除标签
const removeTag = (formType: 'teach' | 'learn', index: number) => {
  const form = formType === 'teach' ? teachForm : learnForm
  form.tags.splice(index, 1)
}

// 切换时间标签
const toggleTimeTag = (formType: 'teach' | 'learn', time: string) => {
  const form = formType === 'teach' ? teachForm : learnForm
  const index = form.availableTimes.indexOf(time)
  if (index === -1) {
    form.availableTimes.push(time)
  } else {
    form.availableTimes.splice(index, 1)
  }
}

// 处理文件变更
const handleFileChange = (file: any) => {
  console.log('File changed:', file)
}

// 处理文件移除
const handleFileRemove = (file: any) => {
  console.log('File removed:', file)
}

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

  if (form.availableTimes.length === 0) {
    ElMessage.error('请选择可用时间')
    return
  }

  console.log('发布技能:', form)
  ElMessage.success('发布成功！')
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

/* 标签选择 */
.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
}

.tag {
  cursor: pointer;
  transition: all 0.3s;
}

.tag:hover {
  background-color: #dce4ff;
}

.tag.selected {
  background-color: #4a6bff;
  color: white;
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
</style>