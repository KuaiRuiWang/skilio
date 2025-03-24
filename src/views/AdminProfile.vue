<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { User, Lock, Edit, Upload, Check, Key } from '@element-plus/icons-vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';

// 用户个人资料数据
const userProfile = reactive({
  username: 'admin',
  name: '管理员',
  avatar: 'https://pic3.zhimg.com/v2-8be5b48fd2da4a40addb43ccecfbac26_r.jpg',
  email: 'admin@skilio.com',
  role: '超级管理员',
});

// 表单引用
const profileFormRef = ref<FormInstance | null>(null);
const passwordFormRef = ref<FormInstance | null>(null);

// 个人信息表单
const profileForm = reactive({
  name: userProfile.name,
  email: userProfile.email,
  avatar: userProfile.avatar,
});

// 密码表单
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
});

// 表单验证规则
const profileRules = reactive<FormRules>({
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    { min: 2, max: 20, message: '长度应在 2 到 20 个字符', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
  ],
});

const passwordRules = reactive<FormRules>({
  oldPassword: [
    { required: true, message: '请输入当前密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6个字符', trigger: 'blur' },
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6个字符', trigger: 'blur' },
  ],
  confirmPassword: [
    { required: true, message: '请再次输入新密码', trigger: 'blur' },
    {
      validator: (rule: any, value: string, callback: any) => {
        if (value !== passwordForm.newPassword) {
          callback(new Error('两次输入密码不一致'));
        } else {
          callback();
        }
      },
      trigger: 'blur',
    },
  ],
});

// 当前活动标签
const activeTab = ref('profile');

// 提交个人信息表单
const submitProfileForm = async (formEl: FormInstance | null) => {
  if (!formEl) return;
  await formEl.validate((valid) => {
    if (valid) {
      ElMessage.success('个人信息更新成功');
      // 更新用户信息
      userProfile.name = profileForm.name;
      userProfile.email = profileForm.email;
    }
  });
};

// 提交密码修改表单
const submitPasswordForm = async (formEl: FormInstance | null) => {
  if (!formEl) return;
  await formEl.validate((valid) => {
    if (valid) {
      ElMessage.success('密码修改成功，下次登录请使用新密码');
      passwordForm.oldPassword = '';
      passwordForm.newPassword = '';
      passwordForm.confirmPassword = '';
    }
  });
};

// 定义上传选项接口
interface UploadRequestOptions {
  file: File;
  [key: string]: any;
}

// 模拟头像上传
const handleAvatarSuccess = (response: any) => {
  profileForm.avatar = URL.createObjectURL(response.raw);
  ElMessage.success('头像上传成功');
};

// 自定义上传请求
const customUploadRequest = (options: UploadRequestOptions) => {
  handleAvatarSuccess({ raw: options.file });
};

// 上传前校验
const beforeAvatarUpload = (file: any) => {
  const isJPG = file.type === 'image/jpeg' || file.type === 'image/png';
  const isLt2M = file.size / 1024 / 1024 < 2;

  if (!isJPG) {
    ElMessage.error('头像图片只能是 JPG 或 PNG 格式!');
  }
  if (!isLt2M) {
    ElMessage.error('头像图片大小不能超过 2MB!');
  }
  return isJPG && isLt2M;
};
</script>

<template>
  <div class="profile-container">
    <div class="page-header">
      <h2 class="page-title">个人资料</h2>
    </div>

    <el-card class="profile-card">
      <el-tabs v-model="activeTab">
        <!-- 个人信息选项卡 -->
        <el-tab-pane name="profile" label="个人资料">
          <div class="profile-content">
            <div class="avatar-section">
              <el-upload
                class="avatar-uploader"
                action="#"
                :show-file-list="false"
                :on-success="handleAvatarSuccess"
                :before-upload="beforeAvatarUpload"
                :http-request="customUploadRequest"
              >
                <img v-if="profileForm.avatar" :src="profileForm.avatar" class="avatar" />
                <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
              </el-upload>
              <p class="upload-hint">点击更换头像</p>
            </div>

            <el-form 
              ref="profileFormRef"
              :model="profileForm"
              :rules="profileRules"
              label-width="80px"
              class="profile-form"
            >
              <el-form-item label="用户名">
                <el-input v-model="userProfile.username" disabled />
              </el-form-item>

              <el-form-item label="姓名" prop="name">
                <el-input v-model="profileForm.name" />
              </el-form-item>

              <el-form-item label="邮箱" prop="email">
                <el-input v-model="profileForm.email" />
              </el-form-item>

              <el-form-item label="角色">
                <el-input v-model="userProfile.role" disabled />
              </el-form-item>

              <el-form-item>
                <el-button type="primary" @click="submitProfileForm(profileFormRef)">
                  保存修改
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>

        <!-- 密码修改选项卡 -->
        <el-tab-pane name="security" label="修改密码">
          <div class="security-content">
            <el-form 
              ref="passwordFormRef"
              :model="passwordForm"
              :rules="passwordRules"
              label-width="100px"
            >
              <el-form-item label="当前密码" prop="oldPassword">
                <el-input 
                  v-model="passwordForm.oldPassword"
                  type="password"
                  placeholder="请输入当前密码"
                  show-password
                />
              </el-form-item>

              <el-form-item label="新密码" prop="newPassword">
                <el-input 
                  v-model="passwordForm.newPassword"
                  type="password"
                  placeholder="请输入新密码"
                  show-password
                />
              </el-form-item>

              <el-form-item label="确认新密码" prop="confirmPassword">
                <el-input 
                  v-model="passwordForm.confirmPassword"
                  type="password"
                  placeholder="请再次输入新密码"
                  show-password
                />
              </el-form-item>

              <el-form-item>
                <el-button type="primary" @click="submitPasswordForm(passwordFormRef)">
                  修改密码
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<style scoped>
.profile-container {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  font-size: 22px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.profile-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.profile-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
}

.avatar-section {
  text-align: center;
  margin-bottom: 20px;
}

.avatar-uploader {
  margin: 0 auto;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 50%;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 100px;
  height: 100px;
  line-height: 100px;
  text-align: center;
}

.avatar {
  width: 100px;
  height: 100px;
  display: block;
  object-fit: cover;
  border-radius: 50%;
}

.upload-hint {
  font-size: 13px;
  color: #909399;
  margin-top: 8px;
}

.profile-form {
  width: 100%;
  max-width: 460px;
}

.security-content {
  max-width: 460px;
  margin: 20px auto;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .profile-container {
    padding: 10px;
  }
}
</style> 