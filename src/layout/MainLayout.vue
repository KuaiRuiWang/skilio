<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { 
  Menu as IconMenu, Document, User, Setting, Money, 
  Grid, Folder, Trophy, Warning, List, CreditCard,
  ArrowRight, Bell, Lock, SwitchButton, Avatar,
  ArrowDown
} from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useAdminStore } from '../stores/admin';

const router = useRouter();
const adminStore = useAdminStore();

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
            <el-avatar 
              class="user-avatar" 
              :size="36" 
              src="https://pic3.zhimg.com/v2-8be5b48fd2da4a40addb43ccecfbac26_r.jpg"
            />
            <div class="user-detail">
              <div class="user-name">管理员</div>
              <div class="user-role">超级管理员</div>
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
      <router-view />
    </div>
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
}

.user-info {
  padding: 15px 20px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.3s;
}

.user-info:hover {
  background-color: #f5f7fa;
}

.user-avatar {
  flex-shrink: 0;
}

.user-detail {
  margin-left: 10px;
  flex: 1;
  min-width: 0; /* 防止内容溢出 */
}

.user-name {
  font-weight: 500;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-role {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dropdown-icon {
  margin-left: 10px;
  color: #909399;
  transition: transform 0.3s;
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
</style> 