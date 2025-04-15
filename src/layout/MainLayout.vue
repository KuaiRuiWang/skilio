<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
  Menu as IconMenu, Document, User, Setting, Money, 
  Grid, Folder, Trophy, Warning, List, CreditCard,
  ArrowRight, Lock, SwitchButton, Avatar,
  ArrowDown, Close, Position
} from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useAdminStore } from '../stores/admin';
import { getEmployeeById } from '../api/admin';
import axios from 'axios';

const router = useRouter();
const adminStore = useAdminStore();

// 获取当前用户信息
const currentUser = ref({
  name: '管理员',
  role: '超级管理员',
});

// 在组件挂载时获取用户信息
onMounted(async () => {
  console.log('MainLayout组件挂载，开始获取用户信息');
  
  // 尝试多种方式获取用户信息和角色
  let hasUserInfo = false;
  
  // 1. 首先从localStorage获取基本信息
  const adminInfoStr = localStorage.getItem('adminInfo');
  let adminInfo = null;
  if (adminInfoStr) {
    try {
      adminInfo = JSON.parse(adminInfoStr);
      console.log('从localStorage获取到的用户信息:', adminInfo);
      
      // 先设置基本信息，确保至少有显示
      currentUser.value = {
        name: adminInfo.name || '管理员',
        role: getRoleName(adminInfo.permissionLevel) || '超级管理员',
      };
      hasUserInfo = true;
    } catch (e) {
      console.error('解析localStorage中的用户信息失败:', e);
    }
  }
  
  // 2. 然后从API获取更详细的信息
  if (adminInfo && adminInfo.id) {
    try {
      console.log('尝试从API获取最新用户信息,ID:', adminInfo.id);
      // 调用后端接口获取最新的员工信息
      const response = await getEmployeeById(String(adminInfo.id));
      console.log('API返回的用户详细信息:', response);
      
      if (response && response.data && response.data.data) {
        const userData = response.data.data;
        console.log('处理后的用户数据:', userData);
        
        // 更新用户信息
        currentUser.value = {
          name: userData.name || adminInfo.name || '管理员',
          role: getRoleName(userData.permissionLevel) || getRoleName(adminInfo.permissionLevel) || '超级管理员',
        };
        console.log('更新后的用户信息:', currentUser.value);
        
        // 同时更新localStorage中的信息
        const updatedInfo = {
          ...adminInfo,
          name: userData.name || adminInfo.name,
          permissionLevel: userData.permissionLevel !== undefined ? userData.permissionLevel : adminInfo.permissionLevel
        };
        localStorage.setItem('adminInfo', JSON.stringify(updatedInfo));
        console.log('更新localStorage中的用户信息:', updatedInfo);
        
        hasUserInfo = true;
      }
    } catch (error) {
      console.error('从API获取用户信息失败:', error);
    }
  }
  
  // 3. 如果上述方法都失败，使用默认值
  if (!hasUserInfo) {
    console.warn('无法获取用户信息，使用默认值');
    currentUser.value = {
      name: '管理员',
      role: '超级管理员',
    };
    
    // 如果store中有token但没有完整信息，尝试设置默认权限
    if (adminStore.adminInfo && adminStore.adminInfo.token) {
      const defaultInfo = {
        ...adminStore.adminInfo,
        permissionLevel: 0, // 默认超级管理员
        name: adminStore.adminInfo.name || '管理员'
      };
      adminStore.setAdminInfo(defaultInfo);
      console.log('设置默认用户信息到store:', defaultInfo);
    }
  }
  
  console.log('用户信息获取完成:', currentUser.value);
});

// 获取角色名称
const getRoleName = (permissionLevel: number | undefined | null) => {
  console.log('获取角色名称, 权限级别:', permissionLevel, '类型:', typeof permissionLevel);
  
  // 如果权限级别是undefined或null，默认为超级管理员
  if (permissionLevel === undefined || permissionLevel === null) {
    console.warn('权限级别为空,默认为超级管理员');
    return '超级管理员';
  }
  
  // 确保permissionLevel是数字
  const level = Number(permissionLevel);
  if (isNaN(level)) {
    console.warn('权限级别不是有效数字,默认为超级管理员');
    return '超级管理员';
  }
  
  const roleMap: { [key: number]: string } = {
    0: '超级管理员',
    1: '普通管理员', 
    2: '员工',
    3: '实习员工'
  };
  
  // 如果在映射表中找不到对应的角色名称，返回默认值
  const roleName = roleMap[level];
  if (!roleName) {
    console.warn('未知的权限级别:', level, '使用默认值');
    return '未知角色(超级管理员)';
  }
  
  return roleName;
};

// 菜单分组和项数据
const menuGroups = [
  {
    title: '主要功能',
    items: [
      { 
        index: '/admin/dashboard', 
        title: '仪表盘', 
        icon: Document
      },
      { 
        index: '/admin/users', 
        title: '用户管理', 
        icon: User
      },
      { 
        index: '/admin/skills', 
        title: '技能管理', 
        icon: List
      },
      { 
        index: '/admin/transactions', 
        title: '交易管理', 
        icon: CreditCard
      },
      { 
        index: '/admin/finance', 
        title: '财务管理', 
        icon: Money
      }
    ]
  },
  {
    title: '内容管理',
    items: [
      { 
        index: '/admin/categories', 
        title: '分类管理', 
        icon: Folder
      },
      { 
        index: '/admin/achievements', 
        title: '成就管理', 
        icon: Trophy
      }
    ]
  },
  {
    title: '系统管理',
    items: [
      { 
        index: '/admin/settings', 
        title: '系统设置', 
        icon: Setting
      },
      { 
        index: '/admin/admins', 
        title: '管理员账号', 
        icon: User
      },
      { 
        index: '/admin/logs', 
        title: '操作日志', 
        icon: Document
      }
    ]
  }
];

// 用户下拉菜单处理
const handleCommand = async (command: string) => {
  if (command === 'profile') {
    router.push('/admin/admin-profile');
  } else if (command === 'logout') {
    ElMessageBox.confirm('确定要退出系统吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        try {
          await adminStore.logoutAdmin();
          ElMessage({
            type: 'success',
            message: '已安全退出系统',
          });
          // 跳转到登录页
          router.push('/login');
        } catch (error: any) {
          ElMessage.error(error.message || '退出过程中出现错误，已强制退出');
          // 即使API调用失败，也跳转到登录页
          router.push('/login');
        }
      })
      .catch(() => {
        // 取消退出
      });
  }
};

// 打开AI助手
const openAIAssistant = () => {
  aiDialogVisible.value = true;
  // 如果有历史消息，滚动到底部
  setTimeout(() => {
    scrollToBottom();
  }, 100);
};

// AI对话相关
const aiDialogVisible = ref(false);
const aiInput = ref('');
const aiMessages = ref<Array<{content: string, type: 'user' | 'assistant', time: string}>>([
  { content: '你好，我是Skilio智能助手，有什么可以帮助你的吗？', type: 'assistant', time: formatTime(new Date()) }
]);
const aiLoading = ref(false);
const chatContainerRef = ref<HTMLElement | null>(null);

// 格式化时间
function formatTime(date: Date): string {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

// 发送消息给AI
const sendMessageToAI = async () => {
  if (!aiInput.value.trim()) return;
  
  // 添加用户消息
  const userMessage = {
    content: aiInput.value,
    type: 'user' as const,
    time: formatTime(new Date())
  };
  aiMessages.value.push(userMessage);
  
  // 清空输入框
  const userInput = aiInput.value;
  aiInput.value = '';
  
  // 滚动到底部
  scrollToBottom();
  
  // 显示加载状态
  aiLoading.value = true;
  
  try {
    // 调用后端API
    const response = await axios.post('/api/ai/getMessage', {
      userInput: userInput,
      userId: adminStore.adminInfo?.id || 'admin',
      model: 'qwen-turbo'
    });
    
    // 添加AI回复
    if (response.data && response.data.code === 1) {
      aiMessages.value.push({
        content: response.data.data || '抱歉，我暂时无法回答这个问题。',
        type: 'assistant',
        time: formatTime(new Date())
      });
    } else {
      // 错误处理
      aiMessages.value.push({
        content: '抱歉，系统出现错误，请稍后再试。',
        type: 'assistant',
        time: formatTime(new Date())
      });
    }
  } catch (error) {
    console.error('调用AI助手接口出错:', error);
    // 错误处理
    aiMessages.value.push({
      content: '网络错误，请检查网络连接后重试。',
      type: 'assistant',
      time: formatTime(new Date())
    });
  } finally {
    // 关闭加载状态
    aiLoading.value = false;
    // 滚动到底部
    scrollToBottom();
  }
};

// 滚动到底部
const scrollToBottom = () => {
  setTimeout(() => {
    if (chatContainerRef.value) {
      chatContainerRef.value.scrollTop = chatContainerRef.value.scrollHeight;
    }
  }, 50);
};

// 按Enter键发送消息
const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessageToAI();
  }
};
</script>

<template>
  <div class="main-layout">
    <!-- 侧边栏 -->
    <div class="sidebar">
      <!-- Logo -->
      <div class="logo-container">
        <div class="logo">
          Skilio<span class="dot">.</span>
          <span class="logo-badge">管理端</span>
        </div>
      </div>
      
      <!-- 菜单区域 -->
      <div class="menu-container">
        <el-scrollbar>
          <el-menu
            :default-active="$route.path"
            class="menu"
            router
            unique-opened
            background-color="#fff"
            text-color="#555"
            active-text-color="#4a6bff"
          >
            <div v-for="(group, groupIndex) in menuGroups" :key="groupIndex">
              <!-- 菜单分组标题 -->
              <div class="menu-section-title">
                {{ group.title }}
              </div>
              
              <!-- 菜单项 -->
              <el-menu-item 
                v-for="item in group.items" 
                :key="item.index" 
                :index="item.index"
                :class="{ 'active': $route.path === item.index }"
              >
                <el-icon><component :is="item.icon" /></el-icon>
                <template #title>
                  <div class="menu-item-content">
                    <span>{{ item.title }}</span>
                  </div>
                </template>
              </el-menu-item>
            </div>
          </el-menu>
        </el-scrollbar>
      </div>
      
      <!-- 用户信息和操作 -->
      <div class="sidebar-footer">
        <el-dropdown trigger="click" @command="handleCommand" placement="top">
          <div class="user-info">
            <div class="user-initial-avatar" v-if="currentUser.name">
              {{ currentUser.name.charAt(0).toUpperCase() }}
            </div>
            <div class="user-initial-avatar" v-else>
              管
            </div>
            <div class="user-detail">
              <div class="user-name">{{ currentUser.name || '管理员' }}</div>
              <div class="user-role" v-if="currentUser.role">{{ currentUser.role }}</div>
              <div class="user-role" v-else>超级管理员</div>
            </div>
            <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
          </div>
          
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">
                <el-icon><User /></el-icon> 个人资料
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <el-icon><SwitchButton /></el-icon> 退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
    
    <!-- 主内容区域 -->
    <div class="main-content">
      <!-- 顶部操作栏 -->
      <div class="top-actions-bar">
        <div class="page-breadcrumb">
          <span class="current-page">{{ $route.meta.title || '首页' }}</span>
        </div>
        <div class="action-buttons">
          <el-button 
            type="primary" 
            size="small" 
            @click="openAIAssistant"
            class="ai-assistant-btn"
          >
            <i class="ai-icon">AI</i>
            智能助手
          </el-button>
        </div>
      </div>
      <router-view />
    </div>
    
    <!-- AI助手对话框 -->
    <el-dialog
      v-model="aiDialogVisible"
      title="Skilio智能助手"
      width="650px"
      class="ai-dialog"
      :close-on-click-modal="false"
      :show-close="false"
      destroy-on-close
    >
      <template #header>
        <div class="ai-dialog-header">
          <div class="ai-logo">
            <span class="ai-icon-large">AI</span>
            <span class="ai-title">Skilio智能助手</span>
          </div>
          <el-tooltip content="关闭" placement="top">
            <el-button 
              class="close-btn" 
              @click="aiDialogVisible = false" 
              circle 
              plain
            >
              <el-icon><Close /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
      </template>
      <div class="ai-dialog-content">
        <!-- 聊天记录 -->
        <div class="ai-chat-container" ref="chatContainerRef">
          <div 
            v-for="(message, index) in aiMessages" 
            :key="index" 
            :class="['message-item', message.type === 'user' ? 'message-user' : 'message-assistant']"
          >
            <div class="message-avatar">
              <el-avatar 
                :size="40" 
                :src="message.type === 'user' ? '' : '/ai-avatar.png'"
                :class="message.type === 'assistant' ? 'ai-assistant-avatar' : ''"
              >
                {{ message.type === 'user' ? currentUser.name.charAt(0).toUpperCase() : 'AI' }}
              </el-avatar>
            </div>
            <div class="message-content">
              <div class="message-header">
                <span class="message-sender">{{ message.type === 'user' ? currentUser.name : 'Skilio AI' }}</span>
                <span class="message-time">{{ message.time }}</span>
              </div>
              <div class="message-text" v-html="message.content.replace(/\n/g, '<br>')"></div>
            </div>
          </div>
        </div>
        
        <!-- 加载提示 -->
        <div class="ai-loading" v-if="aiLoading">
          <span class="loading-dot"></span>
          <span class="loading-dot"></span>
          <span class="loading-dot"></span>
        </div>
        
        <!-- 输入框 -->
        <div class="ai-input-container">
          <el-input
            v-model="aiInput"
            type="textarea"
            :rows="3"
            placeholder="输入您的问题..."
            resize="none"
            @keydown="handleKeyDown"
            class="ai-input"
          ></el-input>
          <el-button 
            type="primary" 
            @click="sendMessageToAI" 
            :disabled="!aiInput.trim() || aiLoading"
            class="send-button"
            :loading="aiLoading"
            round
          >
            <el-icon class="send-icon"><Position /></el-icon>
            发送
          </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
.main-layout {
  display: flex;
  min-height: 100vh;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.sidebar {
  width: 240px;
  background-color: #fff;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  z-index: 100;
  height: 100vh;
  overflow: hidden;
}

.logo-container {
  padding: 0 20px;
  border-bottom: 1px solid #eee;
  height: 64px;
  display: flex;
  align-items: center;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: #4a6bff;
  display: flex;
  align-items: center;
  white-space: nowrap;
  overflow: hidden;
}

.dot {
  color: #ff6b4a;
}

.logo-badge {
  background-color: #4a6bff;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 8px;
}

.menu-container {
  flex: 1;
  overflow: hidden;
}

.menu {
  border-right: none;
}

.menu-section-title {
  padding: 15px 20px 5px;
  font-size: 12px;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.menu-item-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.menu-badge {
  margin-left: 5px;
}

.sidebar-footer {
  margin-top: auto;
  border-top: 1px solid #eee;
  padding: 15px 0;
  height: 80px;
}

.user-info {
  padding: 12px 20px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.3s;
  height: 100%;
}

.user-initial-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #4a6bff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 500;
  flex-shrink: 0;
}

.user-detail {
  margin-left: 12px;
  flex: 1;
  min-width: 0;
}

.user-name {
  font-weight: 500;
  font-size: 15px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.4;
}

.user-role {
  font-size: 13px;
  color: #666;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.4;
}

.dropdown-icon {
  margin-left: 10px;
  color: #909399;
  font-size: 16px;
}

.el-dropdown-menu {
  padding: 5px 0;
}

.el-dropdown-item {
  display: flex;
  align-items: center;
  padding: 10px 20px;
}

.el-dropdown-item .el-icon {
  margin-right: 10px;
  font-size: 16px;
}

.el-menu-item.active {
  background-color: #f0f3ff;
  color: #4a6bff;
  border-right: 3px solid #4a6bff;
}

.main-content {
  flex: 1;
  padding: 20px;
  margin-left: 0;
  background-color: #f5f7fa;
  height: 100vh;
  overflow-y: auto;
}

.logout-button-wrapper {
  display: none;
}

.logout-button {
  display: none;
}

.top-actions-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  margin-bottom: 20px;
}

.page-breadcrumb {
  display: flex;
  align-items: center;
}

.current-page {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.action-buttons {
  display: flex;
  align-items: center;
}

.ai-assistant-btn {
  margin-right: 10px;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #4a6bff 0%, #6a8cff 100%);
  border: none;
  box-shadow: 0 2px 8px rgba(74, 107, 255, 0.3);
  transition: all 0.3s ease;
}

.ai-assistant-btn:hover {
  background: linear-gradient(135deg, #3a5bff 0%, #5a7cff 100%);
  box-shadow: 0 4px 12px rgba(74, 107, 255, 0.5);
  transform: translateY(-1px);
}

.ai-icon {
  margin-right: 5px;
  font-style: normal;
  font-weight: bold;
  color: white;
}

.ai-dialog :deep(.el-dialog) {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.08);
}

.ai-dialog :deep(.el-dialog__header) {
  margin: 0;
  padding: 0;
}

.ai-dialog :deep(.el-dialog__body) {
  padding: 0;
}

.ai-dialog-content {
  display: flex;
  flex-direction: column;
  height: 550px;
}

.ai-chat-container {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background-color: #f9f9f9;
  background-image: linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px);
  background-size: 20px 20px;
}

.message-item {
  display: flex;
  margin-bottom: 25px;
  position: relative;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}

.message-user {
  flex-direction: row-reverse;
}

.message-avatar {
  flex-shrink: 0;
  margin: 0 10px;
}

.ai-assistant-avatar {
  background: linear-gradient(135deg, #4a6bff 0%, #6a8cff 100%);
  color: white;
  box-shadow: 0 2px 8px rgba(74, 107, 255, 0.3);
}

.message-content {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 12px;
  position: relative;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.message-user .message-content {
  background-color: #e1efff;
  border-top-right-radius: 0;
  text-align: right;
}

.message-assistant .message-content {
  background-color: #ffffff;
  border-top-left-radius: 0;
  border: 1px solid #eaeaea;
}

.message-header {
  display: flex;
  align-items: center;
  margin-bottom: 6px;
  font-size: 12px;
}

.message-user .message-header {
  justify-content: flex-end;
}

.message-sender {
  font-weight: 600;
  color: #333;
}

.message-time {
  color: #999;
  margin-left: 10px;
  font-size: 11px;
}

.message-text {
  line-height: 1.6;
  word-break: break-word;
  font-size: 14px;
}

.ai-loading {
  display: flex;
  justify-content: center;
  padding: 15px 0;
}

.loading-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #4a6bff;
  margin: 0 3px;
  animation: bounce 1.4s infinite ease-in-out both;
}

.loading-dot:nth-child(1) {
  animation-delay: -0.32s;
}

.loading-dot:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes bounce {
  0%, 80%, 100% { 
    transform: scale(0);
  } 40% { 
    transform: scale(1.0);
  }
}

.ai-input-container {
  display: flex;
  padding: 15px;
  border-top: 1px solid #eaeaea;
  background-color: #fff;
  align-items: flex-end;
}

.ai-input {
  flex: 1;
}

.ai-input :deep(.el-textarea__inner) {
  border-radius: 8px;
  resize: none;
  padding: 12px;
  height: 100%;
  box-sizing: border-box;
  border: 1px solid #dcdfe6;
  transition: all 0.3s ease;
  font-size: 14px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05) inset;
}

.ai-input :deep(.el-textarea__inner:focus) {
  border-color: #4a6bff;
  box-shadow: 0 0 0 2px rgba(74, 107, 255, 0.2);
}

.send-button {
  margin-left: 10px;
  align-self: flex-end;
  height: 40px;
  padding: 0 20px;
  font-weight: bold;
  background: linear-gradient(135deg, #4a6bff 0%, #6a8cff 100%);
  border: none;
  box-shadow: 0 2px 8px rgba(74, 107, 255, 0.3);
  transition: all 0.3s ease;
}

.send-button:hover:not(:disabled) {
  background: linear-gradient(135deg, #3a5bff 0%, #5a7cff 100%);
  box-shadow: 0 4px 12px rgba(74, 107, 255, 0.5);
  transform: translateY(-1px);
}

.send-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.send-icon {
  margin-right: 5px;
}

.ai-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #f1f3f5 100%);
  border-bottom: 1px solid #eaeaea;
}

.ai-logo {
  display: flex;
  align-items: center;
}

.ai-icon-large {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4a6bff 0%, #6a8cff 100%);
  color: white;
  font-size: 18px;
  font-weight: bold;
  margin-right: 12px;
  box-shadow: 0 2px 8px rgba(74, 107, 255, 0.3);
}

.ai-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  background: linear-gradient(90deg, #333 0%, #666 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.close-btn {
  margin-left: auto;
}
</style> 