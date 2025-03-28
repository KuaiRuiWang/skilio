<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <text class="page-title">我的成就</text>
      <text class="page-subtitle">记录你的技能成长历程</text>
    </view>
    
    <!-- 加载中状态 -->
    <view v-if="loading" class="loading-container">
      <text class="loading-text">加载成就中...</text>
    </view>
    
    <!-- 错误状态 -->
    <view v-else-if="error" class="error-container">
      <text class="error-text">获取成就数据失败</text>
      <button class="retry-btn" @click="refreshAchievements">重试</button>
    </view>
    
    <!-- 成就内容 -->
    <view v-else>
      <!-- 成就概览卡片 -->
      <view class="overview-card">
        <text class="card-title">成就概览</text>
        <view class="stats-summary">
          <view class="stats-item">
            <text class="stats-value">{{ stats.totalUnlocked }}</text>
            <text class="stats-label">已解锁成就</text>
          </view>
          <view class="stats-item">
            <text class="stats-value">{{ stats.achievementLevel }}</text>
            <text class="stats-label">成就等级</text>
          </view>
          <view class="stats-item">
            <text class="stats-value">{{ stats.totalRewards }}</text>
            <text class="stats-label">累计奖励技能币</text>
          </view>
        </view>
      </view>
      
      <!-- 已完成成就 -->
      <view v-if="completedAchievements.length > 0" class="achievement-section">
        <text class="section-title">已完成成就</text>
        <view class="achievement-list">
          <view class="achievement-item" v-for="(item, index) in completedAchievements" :key="index">
            <view class="achievement-icon">
              <!-- 使用后端图片地址 -->
              <image v-if="isValidUrl(item.icon) && !item.iconLoadFailed" class="icon-image" :src="item.icon" mode="aspectFit" @error="handleIconError($event, item)"></image>
              <!-- 备用文本图标 -->
              <text v-else class="icon-text">{{ getIconText(item.icon) }}</text>
            </view>
            <text class="achievement-title">{{ item.title || '未命名成就' }}</text>
            <text class="achievement-desc">{{ item.description || '暂无描述' }}</text>
            <view class="achievement-progress">
              <view class="progress-bar" :style="{ width: '100%' }"></view>
            </view>
            <text class="achievement-status">已完成</text>
            <text class="achievement-date">获得于 {{ item.date || '未知日期' }}</text>
            <text class="achievement-reward">奖励: {{ item.reward || 0 }} 技能币</text>
          </view>
        </view>
      </view>
      
      <!-- 进行中成就 -->
      <view v-if="inProgressAchievements.length > 0" class="achievement-section">
        <text class="section-title">进行中成就</text>
        <view class="achievement-list">
          <view class="achievement-item" v-for="(item, index) in inProgressAchievements" :key="index">
            <view class="achievement-icon">
              <!-- 使用后端图片地址 -->
              <image v-if="isValidUrl(item.icon) && !item.iconLoadFailed" class="icon-image" :src="item.icon" mode="aspectFit" @error="handleIconError($event, item)"></image>
              <!-- 备用文本图标 -->
              <text v-else class="icon-text">{{ getIconText(item.icon) }}</text>
            </view>
            <text class="achievement-title">{{ item.title }}</text>
            <text class="achievement-desc">{{ item.description }}</text>
            <view class="achievement-progress">
              <view class="progress-bar" :style="{ width: item.progressPercent + '%' }"></view>
            </view>
            <text class="achievement-status">进行中 ({{ item.current }}/{{ item.total }})</text>
            <text class="achievement-reward">奖励: {{ item.reward }} 技能币</text>
          </view>
        </view>
      </view>
      
      <!-- 未解锁成就 -->
      <view v-if="lockedAchievements.length > 0" class="achievement-section">
        <text class="section-title">未解锁成就</text>
        <view class="achievement-list">
          <view class="achievement-item" v-for="(item, index) in lockedAchievements" :key="index">
            <view class="achievement-icon locked">
              <!-- 未解锁成就统一使用锁图标 -->
              <text class="icon-text">🔒</text>
            </view>
            <text class="achievement-title">{{ item.title }}</text>
            <text class="achievement-desc">{{ item.description }}</text>
            <view class="achievement-progress">
              <view class="progress-bar" :style="{ width: item.progressPercent + '%' }"></view>
            </view>
            <text class="achievement-status">{{ item.status }}</text>
            <text class="achievement-reward">奖励: {{ item.reward }} 技能币</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, reactive, computed } from 'vue';
import { 
  getAllAchievements, 
  getCurrentUserAchievements
} from '@/api/achievement.js';

// 成就统计数据
const stats = reactive({
  totalUnlocked: '0/0',
  achievementLevel: 0,
  totalRewards: 0
});

// 成就数据
const allAchievements = ref([]); // 所有可用成就
const userAchievements = ref([]); // 用户已有成就

// 合并成就数据并进行分类显示
const mergedAchievements = computed(() => {
  // 创建成就ID到用户成就的映射
  const userAchievementMap = {};
  userAchievements.value.forEach(ua => {
    userAchievementMap[ua.achievementId] = ua;
  });

  // 合并系统成就与用户成就
  return allAchievements.value.map(achievement => {
    const userAchievement = userAchievementMap[achievement.id];
    
    // 如果用户有此成就，合并数据
    if (userAchievement) {
      // 获取图标URL，优先使用系统成就的图标URL，如果没有则使用用户成就的图标URL
      let iconUrl = achievement.iconUrl || userAchievement.iconUrl;
      
      // 如果iconUrl不是http开头的完整URL，尝试补全基础URL
      if (iconUrl && typeof iconUrl === 'string' && !iconUrl.startsWith('http')) {
        // 根据实际API域名调整
        const baseUrl = '';  // 使用相对路径，由系统自动补全域名
        if (iconUrl.startsWith('/')) {
          iconUrl = baseUrl + iconUrl;
        } else {
          iconUrl = baseUrl + '/' + iconUrl;
        }
      }
      
      console.log(`处理成就图标: ${achievement.name}, 图标URL: ${iconUrl}`);
      
      return {
        id: achievement.id,
        title: achievement.name,
        description: achievement.description,
        icon: iconUrl || getDefaultIconForType(achievement.type),
        isCompleted: userAchievement.isCompleted || 0,
        current: userAchievement.completionProgress || 0,
        total: achievement.unlockConditions || 100,
        progressPercent: userAchievement.isCompleted === 1 ? 100 : 
          Math.min(Math.round((userAchievement.completionProgress || 0) / (achievement.unlockConditions || 100) * 100), 99),
        reward: achievement.skillcoinReward || 0,
        date: userAchievement.isCompleted === 1 ? 
          (new Date().toISOString().split('T')[0]) : undefined, // 使用当前日期作为完成日期
        status: userAchievement.isCompleted === 1 ? 
          '已完成' : 
          `进行中 (${userAchievement.completionProgress || 0}/${achievement.unlockConditions || 100})`
      };
    } 
    // 用户没有此成就，视为未解锁
    else {
      return {
        id: achievement.id,
        title: achievement.name,
        description: achievement.description,
        icon: 'lock', // 锁定图标
        isCompleted: 0,
        current: 0,
        total: achievement.unlockConditions || 100,
        progressPercent: 0,
        reward: achievement.skillcoinReward || 0,
        status: `未开始 (0/${achievement.unlockConditions || 100})`
      };
    }
  }).sort((a, b) => {
    // 已完成的排在最前面
    if (a.isCompleted !== b.isCompleted) {
      return b.isCompleted - a.isCompleted;
    }
    // 进行中的按进度排序
    if (a.current !== b.current) {
      return b.current - a.current;
    }
    // 最后按ID排序
    return a.id - b.id;
  });
});

// 根据成就类型获取默认图标
function getDefaultIconForType(type) {
  if (!type) return 'star-filled';
  
  const typeLower = typeof type === 'string' ? type.toLowerCase() : '';
  
  // 根据类型返回不同的默认图标
  const typeIconMap = {
    'beginner': 'beginner',
    'social': 'social',
    'knowledge': 'knowledge',
    'rating': 'rating',
    'teacher': 'teacher',
    'learning': 'learning'
  };
  
  return typeIconMap[typeLower] || 'star-filled';
}

// 计算已完成的成就
const completedAchievements = computed(() => {
  return mergedAchievements.value.filter(item => item.isCompleted === 1);
});

// 计算进行中的成就
const inProgressAchievements = computed(() => {
  return mergedAchievements.value.filter(item => item.isCompleted === 0 && item.current > 0);
});

// 计算未开始的成就
const lockedAchievements = computed(() => {
  return mergedAchievements.value.filter(item => item.isCompleted === 0 && item.current === 0);
});

// 加载状态
const loading = ref(true);
const error = ref(false);

// 从URL提取图标名称
function iconNameFromUrl(url) {
  if (!url) return 'star-filled';
  
  try {
    // 如果是以http或https开头的URL，直接返回完整URL用于图片展示
    if (typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://'))) {
      return url;
    }
    
    // 否则返回原始值作为图标标识符
    return url;
  } catch (e) {
    console.error('处理图标URL失败:', e);
    return 'star-filled';
  }
}

// 计算成就统计
function calculateStats() {
  // 计算完成的成就数量
  const completed = userAchievements.value.filter(item => item.isCompleted === 1).length;
  // 总成就数量
  const total = allAchievements.value.length || 1;
  // 计算成就等级 (每完成3个成就升一级)
  const level = Math.max(1, Math.floor(completed / 3));
  // 计算总奖励
  const totalRewards = userAchievements.value
    .filter(item => item.isCompleted === 1)
    .reduce((sum, item) => {
      // 尝试从系统成就中找到对应的奖励
      const achievement = allAchievements.value.find(a => a.id === item.achievementId);
      return sum + (achievement ? achievement.skillcoinReward : 0);
    }, 0);
  
  // 更新统计数据
  stats.totalUnlocked = `${completed}/${total}`;
  stats.achievementLevel = level;
  stats.totalRewards = totalRewards;
}

// 加载成就数据
const loadAchievements = async () => {
  try {
    loading.value = true;
    error.value = false;
    
    // 并行获取所有数据
    const [allRes, userRes] = await Promise.all([
      getAllAchievements(),
      getCurrentUserAchievements()
    ]);
    
    // 处理系统所有成就
    if (allRes && allRes.code === 1 && allRes.data) {
      allAchievements.value = allRes.data;
      console.log('获取到系统成就列表:', allAchievements.value);
      
      // 检查每个成就是否有iconUrl
      allAchievements.value.forEach(achievement => {
        console.log(`成就 ${achievement.name} 的iconUrl:`, achievement.iconUrl);
      });
    } else {
      console.error('获取系统成就列表失败', allRes);
      // 使用默认数据
      useDefaultData();
      return;
    }
    
    // 处理用户成就
    if (userRes && userRes.code === 1 && userRes.data) {
      userAchievements.value = userRes.data;
      console.log('获取到用户成就:', userAchievements.value);
      
      // 检查用户成就的iconUrl
      userAchievements.value.forEach(achievement => {
        console.log(`用户成就 ID:${achievement.achievementId} 的iconUrl:`, achievement.iconUrl);
      });
    } else {
      console.error('获取用户成就数据失败', userRes);
      // 使用默认数据，但保留系统成就信息
      useDefaultUserData();
    }
    
    // 计算统计数据
    calculateStats();
    
    // 打印合并后的成就数据以便调试
    console.log('合并后的成就数据:', mergedAchievements.value);
  } catch (err) {
    console.error('加载成就数据失败:', err);
    error.value = true;
    // 使用默认数据
    useDefaultData();
  } finally {
    loading.value = false;
  }
};

// 使用默认系统成就数据
function useDefaultData() {
  // 设置默认的系统成就
  allAchievements.value = [
    {
      id: 1,
      name: '初入江湖',
      description: '完成第一次技能交换',
      iconUrl: 'beginner',
      unlockConditions: 1,
      skillcoinReward: 20,
      status: 1
    },
    {
      id: 2, 
      name: '社交达人',
      description: '关注 10 位用户',
      iconUrl: 'social',
      unlockConditions: 10,
      skillcoinReward: 30,
      status: 1
    },
    {
      id: 3,
      name: '知识启蒙',
      description: '发布第一个技能教学',
      iconUrl: 'knowledge',
      unlockConditions: 1,
      skillcoinReward: 50,
      status: 1
    },
    {
      id: 4,
      name: '备受好评',
      description: '获得 10 个五星评价',
      iconUrl: 'rating',
      unlockConditions: 10,
      skillcoinReward: 50,
      status: 1
    },
    {
      id: 5,
      name: '技能传授者',
      description: '完成 5 次技能教学',
      iconUrl: 'teacher',
      unlockConditions: 5,
      skillcoinReward: 60,
      status: 1
    },
    {
      id: 6,
      name: '超级导师',
      description: '累计教授超过 50 小时',
      iconUrl: 'mentor',
      unlockConditions: 50,
      skillcoinReward: 100,
      status: 1
    },
    {
      id: 7,
      name: '终身学习者',
      description: '累计学习超过 100 小时',
      iconUrl: 'lifetime',
      unlockConditions: 100,
      skillcoinReward: 150,
      status: 1
    }
  ];
  
  // 设置默认的用户成就
  useDefaultUserData();
}

// 使用默认用户成就数据
function useDefaultUserData() {
  userAchievements.value = [
    {
      id: 1,
      userId: 1,
      achievementId: 1,
      achievementName: '初入江湖',
      iconUrl: 'beginner',
      description: '完成第一次技能交换',
      isCompleted: 1,
      completionProgress: 1,
      unlockConditions: 1
    },
    {
      id: 2,
      userId: 1,
      achievementId: 2,
      achievementName: '社交达人',
      iconUrl: 'social',
      description: '关注 10 位用户',
      isCompleted: 1,
      completionProgress: 10,
      unlockConditions: 10
    },
    {
      id: 3,
      userId: 1,
      achievementId: 3,
      achievementName: '知识启蒙',
      iconUrl: 'knowledge',
      description: '发布第一个技能教学',
      isCompleted: 1,
      completionProgress: 1,
      unlockConditions: 1
    },
    {
      id: 4,
      userId: 1,
      achievementId: 4,
      achievementName: '备受好评',
      iconUrl: 'rating',
      description: '获得 10 个五星评价',
      isCompleted: 0,
      completionProgress: 7,
      unlockConditions: 10
    },
    {
      id: 5,
      userId: 1,
      achievementId: 5,
      achievementName: '技能传授者',
      iconUrl: 'teacher',
      description: '完成 5 次技能教学',
      isCompleted: 0,
      completionProgress: 3,
      unlockConditions: 5
    },
    {
      id: 6,
      userId: 1,
      achievementId: 6,
      achievementName: '超级导师',
      iconUrl: 'mentor',
      description: '累计教授超过 50 小时',
      isCompleted: 0,
      completionProgress: 0,
      unlockConditions: 50
    }
  ];
  
  // 计算统计数据
  calculateStats();
}

// 刷新成就数据
const refreshAchievements = () => {
  loadAchievements();
};

// 导航函数
const navigateTo = (url) => {
  uni.navigateTo({
    url
  });
};

// 页面加载时获取成就数据
onMounted(() => {
  loadAchievements();
});

// 获取图标文本显示
function getIconText(iconType) {
  if (!iconType) return '★';
  
  // 统一转为小写以提高匹配率
  const typeLower = typeof iconType === 'string' ? iconType.toLowerCase() : '';
  
  const textMap = {
    'beginner': '★',
    'social': '👥',
    'knowledge': '📚',
    'rating': '🏅',
    'teacher': '👨‍🏫',
    'versatile': '⭐',
    'learning': '📖',
    'mentor': '👤',
    'lifetime': '📅',
    'ambassador': '🏆',
    'lock': '🔒',
    'star-filled': '★',
    'personadd-filled': '👥',
    'book': '📚',
    'medal': '🏅',
    'staff': '👨‍🏫',
    'star': '⭐',
    'folder': '📁',
    'person': '👤',
    'calendar': '📅',
    'forward': '➡️',
    'person-filled': '👤'
  };
  
  // 尝试直接匹配
  if (textMap[typeLower]) {
    return textMap[typeLower];
  }
  
  // 尝试关键词匹配
  for (const [key, value] of Object.entries(textMap)) {
    if (typeLower.includes(key)) {
      return value;
    }
  }
  
  // 默认图标
  console.log('未找到匹配的图标类型:', iconType, '，使用默认★图标');
  return '★';
}

// 定义一个方法来生成图标URL
const getIconImageUrl = (iconType) => {
  if (!iconType) return '/static/icons/star.png';
  
  // 映射图标类型到静态图片路径
  const iconMap = {
    'beginner': '/static/icons/star.png',
    'social': '/static/icons/social.png',
    'knowledge': '/static/icons/book.png',
    'rating': '/static/icons/medal.png',
    'teacher': '/static/icons/teacher.png',
    'versatile': '/static/icons/star.png',
    'learning': '/static/icons/folder.png',
    'mentor': '/static/icons/person.png',
    'lifetime': '/static/icons/calendar.png',
    'ambassador': '/static/icons/ambassador.png',
    'lock': '/static/icons/lock.png',
    'star-filled': '/static/icons/star.png'
  };
  
  // 查找图标类型的映射，如果没有找到，返回默认图标
  return iconMap[iconType] || '/static/icons/star.png';
};

// 检查URL是否看起来像有效的图片URL
function isValidUrl(url) {
  if (!url) return false;
  
  // 检查URL是否以http或https开头
  if (typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://'))) {
    // 检查URL是否以常见的图片扩展名结尾
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp'];
    const lowerUrl = url.toLowerCase();
    
    // 如果以图片扩展名结尾，或者包含/images/等路径，则认为是图片URL
    if (imageExtensions.some(ext => lowerUrl.endsWith(ext)) || 
        lowerUrl.includes('/images/') || 
        lowerUrl.includes('/img/') || 
        lowerUrl.includes('/icon/')) {
      return true;
    }
    
    // 没有特定扩展名，但仍然是http链接，也尝试显示
    return true;
  }
  
  return false;
}

// 处理图标加载错误
function handleIconError(event, item) {
  console.error('图标加载失败:', item.icon);
  // 在图片加载失败时，可以尝试设置为默认图片
  if (event && event.target) {
    // 标记为加载失败，使其显示备用文本图标
    item.iconLoadFailed = true;
  }
}
</script>

<style lang="scss">
page {
  background-color: #f5f7fa;
  color: #333;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

/* 全局图片样式 */
image {
  width: 40rpx;
  height: 40rpx;
}

.container {
  padding: 30rpx;
  padding-bottom: 100rpx;
}

/* 页面标题 */
.page-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 30rpx 0 40rpx;
}

.page-title {
  font-size: 40rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.page-subtitle {
  color: #666;
  font-size: 28rpx;
}

/* 卡片样式 */
.overview-card {
  background-color: white;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 30rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.stats-summary {
  display: flex;
  justify-content: space-around;
  text-align: center;
}

.stats-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stats-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #4a6bff;
}

.stats-label {
  font-size: 24rpx;
  color: #666;
  margin-top: 10rpx;
}

/* 导航按钮 */
.navigation-buttons {
  display: flex;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.btn {
  flex: 1;
  padding: 20rpx 0;
  border-radius: 40rpx;
  font-size: 28rpx;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-outline {
  background-color: transparent;
  color: #4a6bff;
  border: 1px solid #4a6bff;
}

.btn uni-icons {
  margin-right: 10rpx;
}

/* 成就部分 */
.achievement-section {
  margin-bottom: 40rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.achievement-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.achievement-item {
  background-color: white;
  border-radius: 20rpx;
  padding: 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
  transition: transform 0.3s, box-shadow 0.3s;
}

.achievement-item:active {
  transform: translateY(-2rpx);
  box-shadow: 0 5rpx 15rpx rgba(0, 0, 0, 0.1);
}

.achievement-icon {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: #f0f3ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20rpx;
  position: relative;
}

.achievement-icon.locked {
  background-color: #f5f5f5;
}

.achievement-icon.locked .icon-text {
  color: #ccc;
}

/* Emoji 备用图标样式 */
.icon-text {
  font-size: 60rpx;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.achievement-title {
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 10rpx;
}

.achievement-desc {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 20rpx;
}

.achievement-progress {
  width: 100%;
  height: 12rpx;
  background-color: #eee;
  border-radius: 6rpx;
  overflow: hidden;
  margin-bottom: 15rpx;
}

.progress-bar {
  height: 100%;
  background-color: #4a6bff;
  border-radius: 6rpx;
}

.achievement-status {
  font-size: 26rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.achievement-date {
  font-size: 22rpx;
  color: #999;
  margin-bottom: 20rpx;
}

.achievement-reward {
  display: inline-block;
  padding: 10rpx 20rpx;
  background-color: #ffe9d6;
  color: #ff6b4a;
  border-radius: 30rpx;
  font-size: 24rpx;
  font-weight: 500;
}

/* 加载和错误状态样式 */
.loading-container, .error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300rpx;
  margin: 50rpx 0;
}

.loading-text, .error-text {
  font-size: 30rpx;
  color: #666;
  margin-bottom: 20rpx;
}

.retry-btn {
  padding: 20rpx 50rpx;
  background-color: #4a6bff;
  color: white;
  border-radius: 40rpx;
  font-size: 28rpx;
}
</style>
