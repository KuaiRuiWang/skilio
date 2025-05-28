<template>
  <div class="user-profile">
    <!-- 加载状态 -->
    <div v-if="loading" class="loading">
      <el-skeleton :rows="5" animated />
    </div>

    <!-- 用户信息展示 -->
    <div v-else-if="userProfile" class="profile-container">
      <!-- 用户头部信息 -->
      <div class="profile-header">
        <div class="avatar-section">
          <el-avatar :size="120" :src="userProfile.avatarUrl" :alt="userProfile.username">
            {{ userProfile.username?.charAt(0) || 'U' }}
          </el-avatar>
        </div>

        <div class="user-info">
          <h1 class="username">{{ userProfile.username }}</h1>
          <p v-if="userProfile.name" class="real-name">{{ userProfile.name }}</p>
          <p v-if="userProfile.bio" class="bio">{{ userProfile.bio }}</p>
          <div class="location-info">
            <el-icon v-if="userProfile.location">
              <LocationFilled />
            </el-icon>
            <span>{{ userProfile.location || '位置未设置' }}</span>
          </div>
        </div>
      </div>

      <!-- 统计信息 -->
      <div class="stats-section">
        <div class="stat-item">
          <div class="stat-number">{{ userProfile.taughtCourseCount }}</div>
          <div class="stat-label">已教课程</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">{{ userProfile.learnedCourseCount }}</div>
          <div class="stat-label">已学课程</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">{{ userProfile.skillCoinBalance }}</div>
          <div class="stat-label">技能币余额</div>
        </div>
      </div>

      <!-- 其他信息 -->
      <div class="additional-info">
        <div class="info-item">
          <span class="label">注册时间：</span>
          <span class="value">{{ formatDate(userProfile.createTime) }}</span>
        </div>
        <div class="info-item">
          <span class="label">账号状态：</span>
          <el-tag :type="getStatusType(userProfile.status)">{{ userProfile.status }}</el-tag>
        </div>
      </div>

      <!-- 个人主页链接 -->
      <div v-if="userProfile.personalUrl" class="personal-url">
        <el-link :href="userProfile.personalUrl" target="_blank" type="primary">
          访问个人主页
        </el-link>
      </div>
    </div>

    <!-- 错误状态 -->
    <div v-else class="error-state">
      <el-result icon="warning" title="获取用户信息失败" :sub-title="errorMessage">
        <template #extra>
          <el-button type="primary" @click="loadUserProfile">重试</el-button>
        </template>
      </el-result>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { LocationFilled } from '@element-plus/icons-vue'
import { getUserProfile, type UserProfileVO } from '../api/auth'

export default defineComponent({
  name: 'UserProfile',
  components: {
    LocationFilled
  },
  setup() {
    const route = useRoute()

    // 响应式数据
    const userProfile = ref<UserProfileVO | null>(null)
    const loading = ref(false)
    const errorMessage = ref('')

    // 获取用户ID（从路由参数或props）
    const userId = computed(() => {
      const id = route.params.userId as string
      return parseInt(id) || 0
    })

    /**
     * 加载用户主页信息
     */
    const loadUserProfile = async () => {
      if (!userId.value) {
        errorMessage.value = '用户ID无效'
        return
      }

      loading.value = true
      errorMessage.value = ''

      try {
        const profile = await getUserProfile(userId.value)
        userProfile.value = profile
      } catch (error: any) {
        console.error('获取用户主页信息失败:', error)
        errorMessage.value = error.message || '获取用户信息失败'
        ElMessage.error('获取用户信息失败')
      } finally {
        loading.value = false
      }
    }

    /**
     * 格式化日期
     */
    const formatDate = (dateString: string) => {
      if (!dateString) return '未知'

      try {
        const date = new Date(dateString)
        // 检查日期是否有效
        if (isNaN(date.getTime())) {
          return '日期格式错误'
        }

        return date.toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      } catch (error) {
        console.error('格式化日期失败:', error, 'dateString:', dateString)
        return '日期解析失败'
      }
    }

    /**
     * 格式化最后在线时间
     */
    const formatLastOnline = (timestamp: number) => {
      if (!timestamp) return '从未在线'

      try {
        const date = new Date(timestamp)
        // 检查日期是否有效
        if (isNaN(date.getTime())) {
          return '时间格式错误'
        }

        const now = new Date()
        const diff = now.getTime() - date.getTime()

        if (diff < 60000) return '刚刚在线'
        if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前在线`
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前在线`

        return formatDate(date.toISOString())
      } catch (error) {
        console.error('格式化最后在线时间失败:', error, 'timestamp:', timestamp)
        return '时间解析失败'
      }
    }

    /**
     * 获取状态标签类型
     */
    const getStatusType = (status: string) => {
      switch (status) {
        case '正常': return 'success'
        case '禁用': return 'danger'
        case '待审核': return 'warning'
        default: return 'info'
      }
    }

    // 组件挂载时加载数据
    onMounted(() => {
      loadUserProfile()
    })

    return {
      userProfile,
      loading,
      errorMessage,
      loadUserProfile,
      formatDate,
      formatLastOnline,
      getStatusType
    }
  }
})
</script>

<style scoped>
.user-profile {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.loading {
  padding: 40px;
}

.profile-container {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.profile-header {
  display: flex;
  align-items: center;
  padding: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.avatar-section {
  margin-right: 30px;
}

.user-info {
  flex: 1;
}

.username {
  margin: 0 0 8px 0;
  font-size: 2rem;
  font-weight: bold;
}

.real-name {
  margin: 0 0 8px 0;
  font-size: 1.1rem;
  opacity: 0.9;
}

.bio {
  margin: 0 0 12px 0;
  font-size: 1rem;
  opacity: 0.8;
  line-height: 1.4;
}

.location-info {
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0.8;
}

.stats-section {
  display: flex;
  justify-content: space-around;
  padding: 30px;
  border-bottom: 1px solid #eee;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #409eff;
  margin-bottom: 8px;
}

.stat-label {
  color: #666;
  font-size: 0.9rem;
}

.additional-info {
  padding: 30px;
  border-bottom: 1px solid #eee;
}

.info-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.label {
  color: #666;
  font-weight: 500;
}

.value {
  color: #333;
}

.personal-url {
  padding: 20px 30px;
  text-align: center;
}

.error-state {
  padding: 40px;
}

@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
  }

  .avatar-section {
    margin-right: 0;
    margin-bottom: 20px;
  }

  .stats-section {
    flex-direction: column;
    gap: 20px;
  }

  .info-item {
    flex-direction: column;
    gap: 4px;
  }
}
</style>