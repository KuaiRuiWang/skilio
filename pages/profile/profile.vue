<template>
  <view class="container">
    <!-- 个人信息卡片 -->
    <view class="profile-header">
      <view class="profile-avatar">
        <image :src="userInfo.avatarUrl || '/static/profile/user.png'" mode="aspectFill"></image>
      </view>
      <view class="profile-info">
        <text class="profile-name">{{ userInfo.name || '未命名' }}</text>
        <text class="profile-bio">{{ userInfo.bio || '无' }}</text>
        <view class="profile-stats">
          <view class="stat-item">
            <image class="icon-image" src="/static/icons/time_b.png"></image>
            <text class="stat-value">{{ currentValues.teachCount || 0 }}</text>
            <text class="stat-label">教授时长</text>
          </view>
          <view class="stat-item">
            <image class="icon-image" src="/static/icons/AccumulationDuration.png"></image>
            <text class="stat-value">{{ currentValues.learnCount || 0 }}</text>
            <text class="stat-label">学习时长</text>
          </view>
          <view class="stat-item">
            <image class="icon-image" src="/static/icons/SkillsNumber.png"></image>
            <text class="stat-value">{{ currentValues.skillCount || 0 }}</text>
            <text class="stat-label">技能数</text>
          </view>
          <view class="stat-item">
            <image class="icon-image" src="/static/icons/score.png"></image>
            <text class="stat-value">{{ currentValues.skillScore || 0 }}</text>
            <text class="stat-label">评分</text>
          </view>
        </view>
        <view class="profile-actions">
          <button class="btn btn-primary" @click="navigateTo('/pages/settings/settings')">
            <image class="icon-image" style="margin-right: 20rpx;" src="/static/icons/editorialMaterial.png"></image>
            <text>编辑资料</text>
          </button>
          <button class="btn btn-outline" @click="shareProfile">
            <image class="icon-image" style="margin-right: 20rpx;" src="/static/icons/ShareHomepage.png"></image>
            <text>分享主页</text>
          </button>
        </view>
      </view>
    </view>
    
    <!-- 技能币卡片 -->
    <view class="skill-coin-card">
      <view class="coin-header">
        <text class="coin-title">
          <image class="icon-image" src="/static/profile/skilio.png"></image>
          我的技能币
        </text>
        <text class="coin-balance">{{ currentValues.skillcoinBalance || 0 }}</text>
      </view>
      <view class="coin-actions">
        <view class="coin-btn" @click="navigateTo('/pages/wallet/wallet')">
          <image class="icon-image" src="/static/icons/wallet.png"></image>
          <text>钱包总览</text>
        </view>
        <view class="coin-btn" @click="showRechargeModal">
          <image class="icon-image" src="/static/icons/Recharge.png"></image>
          <text>充值</text>
        </view>
        <view class="coin-btn" @click="showWithdrawModal">
          <image class="icon-image" src="/static/icons/Withdrawal.png"></image>
          <text>提现</text>
        </view>
      </view>
    </view>
    
    <!-- 成就卡片 -->
    <view class="achievements-card">
      <view class="card-header">
        <text class="card-title">我的成就</text>
        <text class="card-link" @click="navigateTo('/pages/achievements/achievements')">查看全部</text>
      </view>
      
      <!-- 成就概览 -->
      <view class="achievement-stats">
        <view class="stats-item">
          <text class="stats-value">{{ achievementStats.totalUnlocked }}</text>
          <text class="stats-label">已解锁成就</text>
        </view>
        <view class="stats-item">
          <text class="stats-value">{{ achievementStats.achievementLevel }}</text>
          <text class="stats-label">成就等级</text>
        </view>
        <view class="stats-item">
          <text class="stats-value">{{ achievementStats.totalRewards }}</text>
          <text class="stats-label">累计奖励技能币</text>
        </view>
      </view>
      
      <view class="achievements-list">
        <view class="achievement-item" v-for="(item, index) in displayAchievements" :key="index">
          <view class="achievement-icon">
            <image v-if="item.icon && item.icon.startsWith('http')" :src="item.icon" mode="aspectFit"></image>
            <text v-else-if="item.icon" class="iconfont" :class="item.icon"></text>
            <text v-else class="iconfont icon-medal"></text>
          </view>
          <text class="achievement-name">{{ item.name }}</text>
          <text class="achievement-progress">{{ item.progress }}</text>
        </view>
      </view>
      
      <!-- 查看排行榜按钮 -->
      <view class="leaderboard-btn-container">
        <button class="btn btn-outline leaderboard-btn" @click="navigateToLeaderboard">
          <image class="icon-image" src="/static/icons/排行榜 (2).png" style="margin-right: 20rpx;"></image>
          <text>查看技能排行榜</text>
        </button>
      </view>
    </view>
    
    <!-- 技能标签页 -->
    <view class="skills-tabs">
      <view 
        class="tab" 
        v-for="(tab, index) in tabs" 
        :key="index" 
        :class="{ active: currentTab === tab.id }"
        @click="switchTab(tab.id)"
      >
        {{ tab.name }}
      </view>
    </view>
    
    <!-- 技能内容 -->
    <view class="skills-content">
      <view class="skill-list" v-if="currentTab === 'teach'">
        <view class="skill-wrapper" v-for="(skill, index) in teachSkills" :key="index">
          <view class="skill-item"
            @touchstart="touchStart($event, index, 'teach')"
            @touchmove="touchMove($event, index, 'teach')"
            @touchend="touchEnd($event, index, 'teach')"
            @tap="navigateToSkillDetail(skill, 'teach')"
            :style="{ transform: `translateX(${skill.x || 0}rpx)` }">
            <view class="skill-header">
              <text class="skill-type type-teach">我能教</text>
              <text class="skill-status">{{ skill.status }}</text>
            </view>
            <view class="skill-content">
              <view class="skill-image" v-if="skill.imageUrl">
                <image :src="skill.imageUrl" mode="aspectFill"></image>
              </view>
              <view class="skill-info">
                <text class="skill-title">{{ skill.title }}</text>
                <text class="skill-description">{{ skill.description }}</text>
                <view class="skill-footer">
                  <text class="skill-price">{{ skill.price }}币/小时</text>
                  <text class="skill-matches">{{ skill.matches }}</text>
                </view>
              </view>
            </view>
          </view>
          <view class="delete-btn" @tap.stop="confirmDeleteSkill(skill, 'teach')">删除</view>
        </view>
      </view>
      
      <view class="skill-list" v-if="currentTab === 'learn'">
        <view class="skill-wrapper" v-for="(skill, index) in learnSkills" :key="index">
          <view class="skill-item"
            @touchstart="touchStart($event, index, 'learn')"
            @touchmove="touchMove($event, index, 'learn')"
            @touchend="touchEnd($event, index, 'learn')"
            @tap="navigateToSkillDetail(skill, 'learn')"
            :style="{ transform: `translateX(${skill.x || 0}rpx)` }">
            <view class="skill-header">
              <text class="skill-type type-learn">想学习</text>
              <text class="skill-status">{{ skill.status }}</text>
            </view>
            <view class="skill-content">
              <view class="skill-image" v-if="skill.imageUrl">
                <image :src="skill.imageUrl" mode="aspectFill"></image>
              </view>
              <view class="skill-info">
                <text class="skill-title">{{ skill.title }}</text>
                <text class="skill-description">{{ skill.description }}</text>
                <view class="skill-footer">
                  <text class="skill-price">{{ skill.price }}币/小时</text>
                  <text class="skill-matches">{{ skill.matches }}</text>
                </view>
              </view>
            </view>
          </view>
          <view class="delete-btn" @tap.stop="confirmDeleteSkill(skill, 'learn')">删除</view>
        </view>
      </view>
      
      <view class="skill-list" v-if="currentTab === 'history'">
        <view class="skill-wrapper" v-for="(skill, index) in historySkills" :key="index">
          <view class="skill-item"
            @touchstart="touchStart($event, index, 'history')"
            @touchmove="touchMove($event, index, 'history')"
            @touchend="touchEnd($event, index, 'history')"
            @tap="navigateToSkillDetail(skill, skill.type)"
            :style="{ transform: `translateX(${skill.x || 0}rpx)` }">
            <view class="skill-header">
              <text class="skill-type" :class="'type-' + skill.type">{{ skill.type === 'teach' ? '我能教' : '想学习' }}</text>
              <text class="skill-status">{{ skill.status }}</text>
            </view>
            <view class="skill-content">
              <view class="skill-image" v-if="skill.imageUrl">
                <image :src="skill.imageUrl" mode="aspectFill"></image>
              </view>
              <view class="skill-info">
                <text class="skill-title">{{ skill.title }}</text>
                <text class="skill-description">{{ skill.description }}</text>
                <view class="skill-footer">
                  <text class="skill-price">{{ skill.price }}币/小时</text>
                  <text class="skill-matches">{{ skill.rating }}分评价</text>
                </view>
              </view>
            </view>
          </view>
          <view class="delete-btn" @tap.stop="confirmDeleteSkill(skill, 'history')">删除</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, computed } from 'vue';
import { onLoad, onShow } from '@dcloudio/uni-app';
import { getCurrentValues } from '@/api/leaderboard.js'
import { getCurrentUserAchievements, getAllAchievements } from '@/api/achievement.js';
import { getTeachableCourses, getLearningCourses, deleteCourse } from '@/api/course.js';
import { getUserSkillcoinBalance } from '@/api/skillcoin.js';

// 用户信息
const userInfo = reactive({});
// 用户排行榜信息
const currentValues = reactive({})

// 成就列表
const achievements = reactive([]);
// 成就统计
const achievementStats = reactive({
  totalUnlocked: '0/0',
  achievementLevel: 0,
  totalRewards: 0
});

// 标签页设置
const tabs = [
  { id: 'teach', name: '我能教' },
  { id: 'learn', name: '想学习' },
  { id: 'history', name: '历史记录' }
];
const currentTab = ref('teach');

// 我能教技能列表
const teachSkills = reactive([]);

// 想学习技能列表
const learnSkills = reactive([]);

// 历史记录技能列表
const historySkills = reactive([
  {
    title: 'HTML/CSS基础教学',
    description: '教授了网页开发的基础知识，包括HTML标签、CSS样式和简单的页面布局。',
    price: 15,
    rating: '4.9',
    status: '已完成',
    type: 'teach',
    x: 0
  },
  {
    title: 'Java基础编程',
    description: '学习了Java语言基础、面向对象编程概念和简单的算法实现。',
    price: 20,
    rating: '4.7',
    status: '已完成',
    type: 'learn',
    x: 0
  }
]);

// 所有可用成就
const allAchievements = ref([]);
// 用户已有成就
const userAchievements = ref([]);

// 显示成就（按已解锁优先排序）
const displayAchievements = computed(() => {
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
      return {
        name: achievement.name || '未命名成就',
        progress: userAchievement.isCompleted === 1 ? 
          '已完成' : 
          `${userAchievement.completionProgress || 0}/${achievement.unlockConditions || 1}`,
        icon: generateAchievementIconUrl(achievement.iconUrl || achievement.name),
        isCompleted: userAchievement.isCompleted || 0,
        current: userAchievement.completionProgress || 0
      };
    } 
    // 用户没有此成就，视为未解锁
    else {
      return {
        name: achievement.name || '未命名成就',
        progress: `0/${achievement.unlockConditions || 1}`,
        icon: generateAchievementIconUrl(achievement.iconUrl || achievement.name),
        isCompleted: 0,
        current: 0
      };
    }
  })
  .sort((a, b) => {
    // 已完成的排在前面
    if (a.isCompleted !== b.isCompleted) {
      return b.isCompleted - a.isCompleted;
    }
    // 进行中的按进度排序
    if (a.current !== b.current) {
      return b.current - a.current;
    }
    return 0;
  })
  .slice(0, 12); // 最多显示12个成就（3行4列）
});

// 生成成就图标URL
function generateAchievementIconUrl(nameOrUrl) {
  if (!nameOrUrl) return 'http://8.134.185.186:9000/skilio/achievement/default.png';
  
  // 如果已经是完整URL
  if (nameOrUrl.startsWith('http')) {
    return nameOrUrl;
  }
  
  // 尝试从名称生成图标
  const iconNameMap = {
    '初入江湖': 'beginner',
    '社交达人': 'social',
    '知识启蒙': 'knowledge',
    '备受好评': 'rating',
    '技能传授者': 'teacher',
    '坚持不懈': 'calendar',
    '热心评价': 'chat',
    '技能多面手': 'versatile',
    '学习先锋': 'learning',
    '超级导师': 'mentor',
    '终身学习者': 'lifetime',
    '推广大使': 'ambassador'
  };
  
  // 先尝试直接匹配
  if (iconNameMap[nameOrUrl]) {
    return `http://8.134.185.186:9000/skilio/achievement/${iconNameMap[nameOrUrl]}.png`;
  }
  
  // 如果nameOrUrl可能是图标名
  if (Object.values(iconNameMap).includes(nameOrUrl)) {
    return `http://8.134.185.186:9000/skilio/achievement/${nameOrUrl}.png`;
  }
  
  // 默认使用原名转小写无空格作为图标名
  const iconName = nameOrUrl.replace(/\s+/g, '').toLowerCase();
  return `http://8.134.185.186:9000/skilio/achievement/${iconName}.png`;
}

// 重置所有滑动状态
const resetAllSwipeItems = () => {
  // 重置教学技能
  teachSkills.forEach(skill => {
    skill.x = 0;
  });
  
  // 重置学习技能
  learnSkills.forEach(skill => {
    skill.x = 0;
  });
  
  // 重置历史记录
  historySkills.forEach(skill => {
    skill.x = 0;
  });
};

// 修改 switchTab 方法
const switchTab = (tabId) => {
  currentTab.value = tabId;
  // 切换标签页时重置所有滑动状态
  resetAllSwipeItems();
  
  // 切换标签页时加载相应数据
  if (tabId === 'teach' && teachSkills.length === 0) {
    loadTeachableCourses();
  } else if (tabId === 'learn' && learnSkills.length === 0) {
    loadLearningCourses();
  }
};

const navigateTo = (url) => {
  uni.navigateTo({
    url: url
  });
};

const shareProfile = () => {
  uni.showToast({
    title: '分享功能开发中',
    icon: 'none'
  });
};

const showRechargeModal = () => {
  uni.showToast({
    title: '充值功能开发中',
    icon: 'none'
  });
};

const showWithdrawModal = () => {
  uni.showToast({
    title: '提现功能开发中',
    icon: 'none'
  });
};

const navigateToSkillDetail = (skill, type) => {
  // 重置所有滑动状态，防止返回时还保持滑动状态
  resetAllSwipeItems();
  
  // 将课程对象转换为查询字符串参数
  const params = {
    id: skill.id || `${type}-${skill.title}`,
    type: type,
    title: skill.title,
    description: skill.description,
    price: skill.price,
    categoryId: skill.categoryId,
    categoryName: skill.categoryName,
    imageUrl: skill.imageUrl
  };
  
  // 构建查询字符串
  const queryString = Object.entries(params)
    .filter(([_, value]) => value !== undefined)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');
  
  uni.navigateTo({
    url: `/pages/item/item?${queryString}`
  });
};

const navigateToLeaderboard = () => {
  uni.switchTab({
    url: '/pages/leaderboard/leaderboard'
  });
};

// 更新用户信息
const updateUserInfo = () => {
  const storedUserInfo = uni.getStorageSync('userInfo');
  if (storedUserInfo) {
    Object.assign(userInfo, storedUserInfo);
  }
};

// 加载成就数据
const loadAchievements = async () => {
  try {
    // 并行获取所有数据
    const [allRes, userRes] = await Promise.all([
      getAllAchievements(),
      getCurrentUserAchievements()
    ]);
    
    // 处理系统所有成就
    if (allRes && allRes.code === 1 && allRes.data) {
      allAchievements.value = allRes.data;
    } else {
      console.error('获取系统成就列表失败');
      // 使用默认数据
      useDefaultAchievements();
      return;
    }
    
    // 处理用户成就
    if (userRes && userRes.code === 1 && userRes.data) {
      userAchievements.value = userRes.data;
    } else {
      console.error('获取用户成就数据失败');
      // 使用默认数据，但保留系统成就信息
      useDefaultUserAchievements();
    }
    
    // 计算统计数据
    calculateAchievementStats();
  } catch (err) {
    console.error('加载成就数据失败:', err);
    // 出错时使用默认数据
    useDefaultAchievements();
  }
};

// 计算成就统计数据
function calculateAchievementStats() {
  // 计算完成的成就数量
  const completed = userAchievements.value.filter(item => item.isCompleted === 1).length;
  // 总成就数量
  const total = allAchievements.value.length || userAchievements.value.length || 1;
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
  
  // 更新成就统计
  achievementStats.totalUnlocked = `${completed}/${total}`;
  achievementStats.achievementLevel = level;
  achievementStats.totalRewards = totalRewards;
}

// 使用默认成就数据
const useDefaultAchievements = () => {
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
      name: '热心评价',
      description: '给 5 个技能交换评分',
      iconUrl: 'chat',
      unlockConditions: 5,
      skillcoinReward: 15,
      status: 1
    },
    {
      id: 5,
      name: '备受好评',
      description: '获得 10 个五星评价',
      iconUrl: 'rating',
      unlockConditions: 10,
      skillcoinReward: 50,
      status: 1
    },
    {
      id: 6,
      name: '技能传授者',
      description: '完成 5 次技能教学',
      iconUrl: 'teacher',
      unlockConditions: 5,
      skillcoinReward: 60,
      status: 1
    },
    {
      id: 7,
      name: '坚持不懈',
      description: '连续登录 7 天',
      iconUrl: 'calendar',
      unlockConditions: 7,
      skillcoinReward: 15,
      status: 1
    },
    {
      id: 8,
      name: '技能多面手',
      description: '在 3 个不同领域发布技能',
      iconUrl: 'versatile',
      unlockConditions: 3,
      skillcoinReward: 40,
      status: 1
    },
    {
      id: 9,
      name: '学习先锋',
      description: '学习 10 种不同技能',
      iconUrl: 'learning',
      unlockConditions: 10,
      skillcoinReward: 80,
      status: 1
    },
    {
      id: 10,
      name: '超级导师',
      description: '累计教授超过 50 小时',
      iconUrl: 'mentor',
      unlockConditions: 50,
      skillcoinReward: 100,
      status: 1
    },
    {
      id: 11,
      name: '终身学习者',
      description: '累计学习超过 100 小时',
      iconUrl: 'lifetime',
      unlockConditions: 100,
      skillcoinReward: 150,
      status: 1
    },
    {
      id: 12,
      name: '推广大使',
      description: '成功邀请 5 名好友注册平台',
      iconUrl: 'ambassador',
      unlockConditions: 5,
      skillcoinReward: 200,
      status: 1
    }
  ];
  
  // 设置默认的用户成就
  useDefaultUserAchievements();
};

// 使用默认用户成就数据
const useDefaultUserAchievements = () => {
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
      achievementName: '热心评价',
      iconUrl: 'chat',
      description: '给 5 个技能交换评分',
      isCompleted: 1,
      completionProgress: 5,
      unlockConditions: 5
    },
    {
      id: 5,
      userId: 1,
      achievementId: 5,
      achievementName: '备受好评',
      iconUrl: 'rating',
      description: '获得 10 个五星评价',
      isCompleted: 0,
      completionProgress: 7,
      unlockConditions: 10
    },
    {
      id: 6,
      userId: 1,
      achievementId: 6,
      achievementName: '技能传授者',
      iconUrl: 'teacher',
      description: '完成 5 次技能教学',
      isCompleted: 0,
      completionProgress: 3,
      unlockConditions: 5
    }
  ];
  
  // 计算统计数据
  calculateAchievementStats();
};

// 加载可教授课程
const loadTeachableCourses = async () => {
  try {
    const res = await getTeachableCourses();
    if (res && res.code === 1 && res.data) {
      // 将API返回的数据转换为UI需要的格式
      teachSkills.length = 0; // 清空数组
      res.data.forEach(course => {
        teachSkills.push({
          id: course.id,
          title: course.courseName,
          description: course.description,
          price: course.skillcoinPrice,
          matches: course.categoryName ? `分类: ${course.categoryName}` : '未分类',
          status: '已发布',
          categoryId: course.categoryId,
          categoryName: course.categoryName,
          imageUrl: course.imageUrl,
          x: 0 // 初始化滑动位置
        });
      });
    } else {
      // 如果API调用失败，使用默认数据
      useDefaultTeachSkills();
    }
  } catch (error) {
    console.error('获取可教授课程失败:', error);
    useDefaultTeachSkills();
  }
};

// 加载想学习课程
const loadLearningCourses = async () => {
  try {
    const res = await getLearningCourses();
    if (res && res.code === 1 && res.data) {
      // 将API返回的数据转换为UI需要的格式
      learnSkills.length = 0; // 清空数组
      res.data.forEach(course => {
        learnSkills.push({
          id: course.id,
          title: course.courseName,
          description: course.description,
          price: course.skillcoinPrice,
          matches: course.categoryName ? `分类: ${course.categoryName}` : '未分类',
          status: '已发布',
          categoryId: course.categoryId,
          categoryName: course.categoryName,
          imageUrl: course.imageUrl,
          x: 0 // 初始化滑动位置
        });
      });
    } else {
      // 如果API调用失败，使用默认数据
      useDefaultLearnSkills();
    }
  } catch (error) {
    console.error('获取想学习课程失败:', error);
    useDefaultLearnSkills();
  }
};

// 使用默认教授技能数据
const useDefaultTeachSkills = () => {
  teachSkills.length = 0;
  teachSkills.push(
    {
      title: 'Vue.js前端开发入门到精通',
      description: '3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。',
      price: 20,
      matches: '5人想学',
      status: '已发布',
      x: 0
    },
    {
      title: 'UI设计基础与实战',
      description: '熟悉Figma、Sketch等设计工具，可教授界面设计原则、交互设计和原型制作，有实际项目经验。',
      price: 25,
      matches: '3人想学',
      status: '已发布',
      x: 0
    },
    {
      title: 'Python数据分析入门',
      description: '可教授Python基础、Pandas数据处理、Matplotlib数据可视化等内容，适合数据分析初学者。',
      price: 15,
      matches: '-',
      status: '草稿',
      x: 0
    }
  );
};

// 使用默认学习技能数据
const useDefaultLearnSkills = () => {
  learnSkills.length = 0;
  learnSkills.push(
    {
      title: '吉他弹唱入门',
      description: '想学习基础的吉他弹唱技巧，希望能够自弹自唱简单的民谣歌曲，完全零基础。',
      price: 15,
      matches: '2人能教',
      status: '已发布',
      x: 0
    },
    {
      title: '摄影构图与后期',
      description: '想学习摄影的基本构图技巧和Lightroom后期处理，提升照片质量，有一定基础。',
      price: 20,
      matches: '4人能教',
      status: '已发布',
      x: 0
    }
  );
};

// 测试方法
const getCurrentValuesTest = async () => {
  const res = await getCurrentValues();
  console.log(res);
  Object.assign(currentValues, res.data);
  
  // 测试加载成就数据
  await loadAchievements();
  console.log('成就数据已刷新', achievements, achievementStats);
};

// 初始化页面时加载用户信息
onLoad(async () => {
  updateUserInfo();
  const res = await getCurrentValues()
  console.log(res)
  Object.assign(currentValues, res.data)
  
  // 获取技能币余额
  await fetchSkillcoinBalance();
  
  // 加载成就数据
  await loadAchievements();
  
  // 加载默认显示的"我能教"课程数据
  await loadTeachableCourses();
  
  // 监听用户信息更新事件
  uni.$on('userInfoUpdated', (newUserInfo) => {
    console.log('Profile页面接收到用户信息更新事件', newUserInfo);
    // 直接使用新的用户信息更新
    if (newUserInfo) {
      Object.assign(userInfo, newUserInfo);
    } else {
      // 如果没有传递新的用户信息，则从缓存获取
      updateUserInfo();
    }
  });
});

// 页面显示时刷新数据
onShow(() => {
  updateUserInfo();
  fetchSkillcoinBalance(); // 每次显示页面时刷新技能币余额
  loadAchievements(); // 每次显示页面时刷新成就数据
  
  // 根据当前显示的标签页刷新相应数据
  if (currentTab.value === 'teach') {
    loadTeachableCourses();
  } else if (currentTab.value === 'learn') {
    loadLearningCourses();
  }
});

// 页面卸载时移除事件监听
onUnmounted(() => {
  uni.$off('userInfoUpdated');
});

// 添加获取技能币余额的方法
const fetchSkillcoinBalance = async () => {
  try {
    const res = await getUserSkillcoinBalance();
    if (res && res.code === 1 && res.data !== undefined) {
      // 更新技能币余额
      currentValues.skillcoinBalance = res.data;
    } else {
      console.error('获取技能币余额失败:', res);
    }
  } catch (error) {
    console.error('获取技能币余额出错:', error);
  }
};

// 触摸处理相关变量
const touchStartX = ref(0);
const touchStartY = ref(0);
const deleteButtonWidth = 160; // rpx

// 关闭除当前项外的所有滑动项
const closeOtherSwipeItems = (currentIndex, type) => {
  const currentList = type === 'teach' ? teachSkills : 
                      type === 'learn' ? learnSkills : 
                      historySkills;
  
  // 在同一列表中关闭其他项
  currentList.forEach((item, index) => {
    if (index !== currentIndex && item.x !== 0) {
      item.x = 0;
    }
  });
  
  // 在其他列表中关闭所有项
  if (type !== 'teach') {
    teachSkills.forEach(item => { item.x = 0; });
  }
  if (type !== 'learn') {
    learnSkills.forEach(item => { item.x = 0; });
  }
  if (type !== 'history') {
    historySkills.forEach(item => { item.x = 0; });
  }
};

// 修改触摸开始方法，在开始触摸时关闭其他滑动项
const touchStart = (e, index, type) => {
  touchStartX.value = e.touches[0].clientX;
  touchStartY.value = e.touches[0].clientY;
  
  // 关闭其他滑动项
  closeOtherSwipeItems(index, type);
};

// 触摸移动
const touchMove = (e, index, type) => {
  if (!e.touches[0]) return;
  
  const moveX = e.touches[0].clientX - touchStartX.value;
  const moveY = e.touches[0].clientY - touchStartY.value;
  
  // 如果是上下滑动，不处理
  if (Math.abs(moveY) > Math.abs(moveX)) return;
  
  // 获取对应的技能列表
  let skillList;
  if (type === 'teach') {
    skillList = teachSkills;
  } else if (type === 'learn') {
    skillList = learnSkills;
  } else {
    skillList = historySkills;
  }
  
  // 计算当前x位置，左滑为负值
  let x = moveX;
  
  // 只允许左滑（负值）
  if (x > 0) x = 0;
  
  // 限制最大滑动距离
  if (x < -deleteButtonWidth) x = -deleteButtonWidth;
  
  // 更新样式
  skillList[index].x = x;
};

// 触摸结束
const touchEnd = (e, index, type) => {
  // 获取对应的技能列表
  let skillList;
  if (type === 'teach') {
    skillList = teachSkills;
  } else if (type === 'learn') {
    skillList = learnSkills;
  } else {
    skillList = historySkills;
  }
  
  const x = skillList[index].x;
  
  // 如果滑动距离超过删除按钮宽度的一半，则展示删除按钮
  if (x < -deleteButtonWidth / 2) {
    skillList[index].x = -deleteButtonWidth;
  } else {
    skillList[index].x = 0;
  }
};

// 确认删除技能
const confirmDeleteSkill = (skill, type) => {
  if (!skill.id) {
    uni.showToast({
      title: '无法删除没有ID的课程',
      icon: 'none'
    });
    return;
  }
  
  uni.showModal({
    title: '确认删除',
    content: `确定要删除课程"${skill.title}"吗？此操作不可撤销。`,
    success: res => {
      if (res.confirm) {
        deleteSkill(skill, type);
      }
    }
  });
};

// 删除技能实现
const deleteSkill = async (skill, type) => {
  try {
    uni.showLoading({
      title: '删除中...'
    });
    
    const res = await deleteCourse(skill.id);
    
    if (res && res.code === 1) {
      uni.showToast({
        title: '删除成功',
        icon: 'success'
      });
      
      // 从列表中移除
      let skillList;
      if (type === 'teach') {
        skillList = teachSkills;
      } else if (type === 'learn') {
        skillList = learnSkills;
      } else {
        skillList = historySkills;
      }
      
      const index = skillList.findIndex(item => item.id === skill.id);
      if (index !== -1) {
        skillList.splice(index, 1);
      }
      
      // 更新技能数量统计
      if (type === 'teach' || type === 'learn') {
        currentValues.skillCount = (currentValues.skillCount || 0) - 1;
      }
    } else {
      uni.showToast({
        title: res?.msg || '删除失败',
        icon: 'none'
      });
    }
  } catch (error) {
    console.error('删除课程出错:', error);
    uni.showToast({
      title: '删除失败，请重试',
      icon: 'none'
    });
  } finally {
    uni.hideLoading();
  }
};
</script>

<style lang="scss">
.container {
  padding: 20rpx;
  background-color: #f5f7fa;
}

/* 个人信息卡片 */
.profile-header {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.profile-avatar {
  width: 150rpx;
  height: 150rpx;
  border-radius: 50%;
  overflow: hidden;
  border: 6rpx solid #4a6bff;
  margin-bottom: 20rpx;
  
  image {
    width: 100%;
    height: 100%;
  }
}

.profile-info {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.profile-name {
  font-size: 40rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.profile-bio {
  color: #666;
  font-size: 28rpx;
  margin-bottom: 30rpx;
  text-align: center;
  line-height: 1.5;
}

.profile-stats {
  display: flex;
  justify-content: space-around;
  width: 100%;
  margin-bottom: 30rpx;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .iconfont {
    font-size: 40rpx;
    color: #4a6bff;
    margin-bottom: 10rpx;
  }
}

.stat-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #4a6bff;
}

.stat-label {
  font-size: 24rpx;
  color: #666;
}

.profile-actions {
  display: flex;
  gap: 20rpx;
  width: 100%;
}

.btn {
  flex: 1;
  padding: 20rpx 0;
  border-radius: 40rpx;
  font-size: 28rpx;
  font-weight: 500;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .iconfont {
    margin-right: 10rpx;
    font-size: 32rpx;
  }
}

.btn-primary {
  background-color: #4a6bff;
  color: white;
  border: none;
}

.btn-outline {
  background-color: transparent;
  color: #4a6bff;
  border: 2rpx solid #4a6bff;
}

/* 技能币卡片 */
.skill-coin-card {
  background: linear-gradient(135deg, #ff6b4a, #ff8f6c);
  border-radius: 20rpx;
  padding: 30rpx;
  color: white;
  box-shadow: 0 3rpx 15rpx rgba(255, 107, 74, 0.3);
  margin-bottom: 20rpx;
}

.coin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.coin-title {
  font-size: 32rpx;
  font-weight: 500;
  display: flex;
  align-items: center;
  
  .iconfont {
    margin-right: 10rpx;
    font-size: 36rpx;
  }
}

.coin-balance {
  font-size: 48rpx;
  font-weight: bold;
}

.coin-actions {
  display: flex;
  gap: 20rpx;
}

.coin-btn {
  flex: 1;
  padding: 20rpx 0;
  border-radius: 10rpx;
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
}

.coin-btn .iconfont {
  font-size: 36rpx;
  margin-bottom: 8rpx;
}

/* 成就卡片 */
.achievements-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: 600;
}

.card-link {
  color: #4a6bff;
  font-size: 26rpx;
}

.achievement-stats {
  display: flex;
  justify-content: space-around;
  text-align: center;
  margin-bottom: 30rpx;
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
}

.achievements-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
  margin-bottom: 20rpx;
}

.achievement-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.achievement-icon {
  width: 90rpx;
  height: 90rpx;
  background-color: #f0f3ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4a6bff;
  margin-bottom: 10rpx;
  overflow: hidden;
  
  .iconfont {
    font-size: 45rpx;
  }
  
  image {
    width: 60%;
    height: 60%;
    object-fit: contain;
  }
}

.achievement-name {
  font-size: 24rpx;
  color: #333;
  margin-bottom: 5rpx;
  text-align: center;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.achievement-progress {
  font-size: 20rpx;
  color: #666;
}

.leaderboard-btn-container {
  margin-top: 30rpx;
}

.leaderboard-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.leaderboard-btn .iconfont {
  margin-right: 10rpx;
}

/* 技能标签页 */
.skills-tabs {
  display: flex;
  background-color: white;
  border-radius: 20rpx 20rpx 0 0;
  overflow: hidden;
  margin-bottom: 0;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
}

.tab {
  flex: 1;
  padding: 20rpx 0;
  text-align: center;
  font-weight: 500;
  border-bottom: 4rpx solid transparent;
  font-size: 28rpx;
}

.tab.active {
  color: #4a6bff;
  border-bottom-color: #4a6bff;
  background-color: #f8faff;
}

/* 技能列表 */
.skills-content {
  background-color: white;
  border-radius: 0 0 20rpx 20rpx;
  padding: 20rpx;
  box-shadow: 0 3rpx 10rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 20rpx;
}

.skill-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.skill-wrapper {
  position: relative;
  width: 100%;
  height: auto;
  margin-bottom: 20rpx;
  border-radius: 16rpx;
  overflow: hidden;
}

.skill-item {
  border: 2rpx solid #eee;
  border-radius: 16rpx;
  padding: 20rpx;
  transition: transform 0.2s ease;
  background-color: #fff;
  z-index: 2;
  position: relative;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15rpx;
}

.skill-content {
  display: flex;
  gap: 15rpx;
}

.skill-image {
  width: 150rpx;
  height: 120rpx;
  border-radius: 10rpx;
  overflow: hidden;
  flex-shrink: 0;
}

.skill-image image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.skill-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.skill-type {
  display: inline-block;
  padding: 4rpx 16rpx;
  border-radius: 30rpx;
  font-size: 22rpx;
}

.type-teach {
  background-color: #e6f7ff;
  color: #1890ff;
}

.type-learn {
  background-color: #f6ffed;
  color: #52c41a;
}

.skill-status {
  font-size: 22rpx;
  color: #999;
}

.skill-title {
  font-size: 30rpx;
  font-weight: 600;
  margin-bottom: 10rpx;
}

.skill-description {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 15rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  flex: 1;
}

.skill-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 24rpx;
}

.skill-price {
  color: #ff6b4a;
  font-weight: bold;
}

.skill-matches {
  color: #4a6bff;
}

.delete-btn {
  position: absolute;
  top: 0;
  right: 0;
  width: 160rpx;
  height: 100%;
  background-color: #ff4a4a;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 28rpx;
  z-index: 1;
}

/* 图标字体 */
@font-face {
  font-family: 'iconfont';
  src: url('//at.alicdn.com/t/c/font_4456446_l2atrpqq0w.woff2?t=1710820747039') format('woff2'),
       url('//at.alicdn.com/t/c/font_4456446_l2atrpqq0w.woff?t=1710820747039') format('woff'),
       url('//at.alicdn.com/t/c/font_4456446_l2atrpqq0w.ttf?t=1710820747039') format('truetype');
}

.iconfont {
  font-family: "iconfont" !important;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.icon-wallet:before {
  content: "\e6e0";
}

.icon-plus-circle:before {
  content: "\e781";
}

.icon-exchange:before {
  content: "\e6af";
}

.icon-star:before {
  content: "\e68d";
}

.icon-users:before {
  content: "\e814";
}

.icon-book:before {
  content: "\e67c";
}

.icon-medal:before {
  content: "\e7f0";
}

.icon-teacher:before {
  content: "\e64e";
}

.icon-trophy:before {
  content: "\e648";
}

.icon-camera:before {
  content: "\e8c7";
}

.icon-share:before {
  content: "\e739";
}

.icon-edit:before {
  content: "\e66e";
}

.icon-forward:before {
  content: "\e8c5";
}

.icon-compass:before {
  content: "\e67d";
}

.icon-message:before {
  content: "\e78a";
}

.icon-user:before {
  content: "\e7ae";
}

.icon-crown:before {
  content: "\e842";
}

.icon-fire:before {
  content: "\e842";
}

.icon-time:before {
  content: "\e65f";
}

.icon-skill:before {
  content: "\e7e6";
}

.icon-rating:before {
  content: "\e7f1";
}

.icon-coin:before {
  content: "\e77f";
}

.icon-check:before {
  content: "\e82c";
}

.icon-close:before {
  content: "\e646";
}

.icon-image{
  width: 40rpx;
  height: 40rpx;
}
</style>
