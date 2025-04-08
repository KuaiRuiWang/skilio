<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { User, Lock, Edit, Key } from '@element-plus/icons-vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';
import { getEmployeeById, updateEmployee, resetEmployeePasswordDirect } from '../api/admin';
import { useAdminStore } from '../stores/admin';

const adminStore = useAdminStore();

// 用户个人资料数据
const userProfile = reactive({
  id: '',
  username: '',
  name: '',
  email: '',
  role: '',
  permissionLevel: 0
});

// 表单引用
const profileFormRef = ref<FormInstance | null>(null);
const passwordFormRef = ref<FormInstance | null>(null);

// 个人信息表单
const profileForm = reactive({
  name: '',
  email: '',
});

// 密码表单
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
});

// 获取角色名称
const getRoleName = (permissionLevel: number) => {
  const roleMap: { [key: number]: string } = {
    0: '超级管理员',
    1: '普通管理员',
    2: '员工',
    3: '实习员工'
  };
  return roleMap[permissionLevel] || '未知角色';
};

// 在组件挂载时获取用户信息
onMounted(async () => {
  const adminInfoStr = localStorage.getItem('adminInfo');
  if (adminInfoStr) {
    const adminInfo = JSON.parse(adminInfoStr);
    try {
      // 调用后端接口获取最新的员工信息
      const response = await getEmployeeById(adminInfo.id);
      if (response.data) {
        const employeeData = response.data;
        userProfile.id = employeeData.id;
        userProfile.username = employeeData.username || '';
        userProfile.name = employeeData.name || '';
        userProfile.email = employeeData.email || '';
        userProfile.permissionLevel = employeeData.permissionLevel;
        userProfile.role = getRoleName(employeeData.permissionLevel);
        
        // 更新表单数据
        profileForm.name = employeeData.name || '';
        profileForm.email = employeeData.email || '';
      }
    } catch (error) {
      console.error('获取员工信息失败:', error);
      ElMessage.error('获取个人信息失败');
    }
  }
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
  await formEl.validate(async (valid) => {
    if (valid) {
      try {
        // 构造更新数据
        const updateData = {
          id: userProfile.id,
          name: profileForm.name,
          email: profileForm.email,
          username: userProfile.username,
          permissionLevel: userProfile.permissionLevel
        };
        
        // 调用更新接口
        await updateEmployee(updateData);
        
        // 更新本地显示的用户信息
        userProfile.name = profileForm.name;
        userProfile.email = profileForm.email;
        
        ElMessage.success('个人信息更新成功');
      } catch (error: any) {
        console.error('更新个人信息失败:', error);
        ElMessage.error(error.message || '更新个人信息失败');
      }
    }
  });
};

// 提交密码修改表单
const submitPasswordForm = async (formEl: FormInstance | null) => {
  if (!formEl) return;
  await formEl.validate(async (valid) => {
    if (valid) {
      try {
        // 调用重置密码接口
        await resetEmployeePasswordDirect(userProfile.id, passwordForm.newPassword);
        
        ElMessage.success('密码修改成功，下次登录请使用新密码');
        // 清空密码表单
        passwordForm.oldPassword = '';
        passwordForm.newPassword = '';
        passwordForm.confirmPassword = '';
      } catch (error: any) {
        console.error('修改密码失败:', error);
        ElMessage.error(error.message || '修改密码失败');
      }
    }
  });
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