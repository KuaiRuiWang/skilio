<template>
  <view class="container">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="navbar-content">
        <text class="logo">学链<text class="highlight">引擎</text></text>
        <view class="user-actions">
          <navigator open-type="switchTab" url="/pages/profile/profile" class="avatar">
            <image :src="avatar" alt="用户头像"></image>
          </navigator>
          <navigator url="/pages/ai/ai" class="avatar">
            <image src="/static/icons/aislogo.png"></image>
          </navigator>
        </view>
      </view>
    </view>

    <!-- 主要内容区 -->
    <view class="main-content">
      <!-- 搜索区域 -->
      <view class="search-section">
        <view class="search-box">
          <image class="search-ai-icon" src="/static/icons/search.png"></image>
          <input 
            type="text" 
            v-model="searchInput" 
            placeholder="搜索你感兴趣的技能或者用户" 
            @confirm="goToSearch" 
          />
          <button class="search-btn" @click="goToSearch">搜索</button>
        </view>
      </view>

      <!-- 推荐技能 -->
      <view class="section-title">
        <text>为你推荐</text>
        <navigator url="/pages/matching/matching?tab=all&source=recommended">查看更多</navigator>
      </view>
      <view class="skill-cards">
        <view class="skill-card" v-for="(skill, index) in recommendedSkills" :key="index" @click="goToSkillDetail(skill)">
          <view class="card-image">
            <image :src="skill.image" :alt="skill.title"></image>
          </view>
          <view class="card-content">
            <text :class="['card-type', skill.type === 'teach' ? 'type-teach' : 'type-learn']">{{ skill.typeText }}</text>
            <text class="card-title">{{ skill.title }}</text>
            <text class="card-description">{{ skill.description }}</text>
            <view class="card-footer">
              <view class="user-info">
                <image :src="skill.userImage" alt="用户头像"></image>
                <text>{{ skill.userName }}</text>
              </view>
              <text class="skill-price">{{ skill.price }}币/小时</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 热门想学 -->
      <view class="section-title">
        <text>热门想学</text>
        <navigator url="/pages/matching/matching?tab=learn&source=popular">查看更多</navigator>
      </view>
      <view class="skill-cards">
        <view class="skill-card" v-for="(skill, index) in popularSkills" :key="index" @click="goToSkillDetail(skill)">
          <view class="card-image">
            <image :src="skill.image" :alt="skill.title"></image>
          </view>
          <view class="card-content">
            <text :class="['card-type', skill.type === 'teach' ? 'type-teach' : 'type-learn']">{{ skill.typeText }}</text>
            <text class="card-title">{{ skill.title }}</text>
            <text class="card-description">{{ skill.description }}</text>
            <view class="card-footer">
              <view class="user-info">
                <image :src="skill.userImage" alt="用户头像"></image>
                <text>{{ skill.userName }}</text>
              </view>
              <text class="skill-price">{{ skill.price }}币/小时</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from 'vue';
import { onLoad, onShow } from '@dcloudio/uni-app';
import { getAllCourses, getRecommendedCourses } from '@/api/course.js';

const avatar=ref('');
const searchInput = ref('');
const token = uni.getStorageSync('token')
const CategoriesList = ref([])
const recommendedSkills = ref([]);
const popularSkills = ref([]);

// 更新用户头像
const updateAvatar = () => {
  const userInfo = uni.getStorageSync('userInfo');
  if (userInfo && userInfo.avatarUrl) {
    avatar.value = userInfo.avatarUrl;
  }
};

// 获取课程数据
const fetchCourses = async () => {
  try {
    // 分别获取"我能教"(type=1)和"想学习"(type=0)的课程
    const [teachRes, learnRes] = await Promise.all([
      getRecommendedCourses(1), // 我能教
      getRecommendedCourses(0)  // 想学习
    ]);
    
    // 处理"我能教"课程数据
    if (teachRes && teachRes.code === 1 && teachRes.data) {
      recommendedSkills.value = teachRes.data.map(course => ({
        id: course.id,
        image: course.imageUrl || 'https://images.unsplash.com/photo-1587620962725-abab7fe55159',
        title: course.courseName,
        description: course.description || '暂无描述',
        type: 'teach',
        typeText: '我能教',
        userImage: course.avatarUrl,
        userName: course.userName,
        price: course.skillcoinPrice || 10,
        categoryId: course.categoryId,
        categoryName: course.categoryName
      }));
    } else {
      console.error('获取我能教课程列表失败', teachRes);
      // 仅为对应的数据使用默认值
      useDefaultTeachData();
    }
    
    // 处理"想学习"课程数据
    if (learnRes && learnRes.code === 1 && learnRes.data) {
      popularSkills.value = learnRes.data.map(course => ({
        id: course.id,
        image: course.imageUrl || 'https://images.unsplash.com/photo-1551033406-611cf9a28f67',
        title: course.courseName,
        description: course.description || '暂无描述',
        type: 'learn',
        typeText: '想学习',
        userImage: course.avatarUrl,
        userName: course.userName,
        price: course.skillcoinPrice || 10,
        categoryId: course.categoryId,
        categoryName: course.categoryName
      }));
    } else {
      console.error('获取想学习课程列表失败', learnRes);
      // 仅为对应的数据使用默认值
      useDefaultLearnData();
    }
  } catch (error) {
    console.error('获取课程列表请求失败', error);
    // 请求失败时使用模拟数据
    useDefaultData();
  }
};

// 使用默认我能教数据
const useDefaultTeachData = () => {
  recommendedSkills.value = [
    // 原先默认的"我能教"数据
    {
      image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      title: 'Vue.js前端开发入门到精通',
      description: '3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。',
      type: 'teach',
      typeText: '我能教',
      userImage: 'https://randomuser.me/api/portraits/men/42.jpg',
      userName: '张开发',
      price: 20
    },
    // ... 其他默认数据
  ];
};

// 使用默认想学习数据
const useDefaultLearnData = () => {
  popularSkills.value = [
    // 原先默认的"想学习"数据
    {
      image: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      title: '手机摄影入门技巧',
      description: '想学习如何用手机拍出好看的照片，包括构图、光线运用和后期修图等基础知识。',
      type: 'learn',
      typeText: '想学习',
      userImage: 'https://randomuser.me/api/portraits/men/62.jpg',
      userName: '陈同学',
      price: 10
    },
    // ... 其他默认数据
  ];
};

// 使用默认模拟数据（同时包括两种类型）
const useDefaultData = () => {
  useDefaultTeachData();
  useDefaultLearnData();
};

// 页面加载生命周期
onLoad(() => {
  // 添加鉴权判断
  if (!token) {
    uni.redirectTo({ url: 'pages/launch/launch' })
    return
  }
  updateAvatar();
  
  // 监听用户信息更新事件
  uni.$on('userInfoUpdated', (newUserInfo) => {
    console.log('Home页面接收到用户信息更新事件', newUserInfo);
    updateAvatar();
  });
  
  // 获取课程数据
  fetchCourses();
})

// 页面显示时刷新数据
onShow(() => {
  updateAvatar();
  fetchCourses();
})

// 页面卸载时移除事件监听
onUnmounted(() => {
  uni.$off('userInfoUpdated');
})

// 跳转到技能详情页面
function goToSkillDetail(skill) {
  // Ensure skill object exists
  if (!skill) {
    console.error('Cannot navigate to skill detail: skill object is undefined.');
    return;
  }

  const params = {
    id: skill.id,
    image: skill.imageUrl || skill.image, // Use imageUrl if available, fallback to image
    title: skill.courseName || skill.title, // Use courseName if available, fallback to title
    description: skill.description,
    type: skill.type === 1 ? 'teach' : (skill.type === 0 ? 'learn' : skill.type), // Handle numeric or string type
    userImage: skill.avatarUrl || skill.userImage, // Use avatarUrl if available, fallback to userImage
    userName: skill.userName,
    price: skill.skillcoinPrice || skill.price, // Use skillcoinPrice if available, fallback to price
    categoryId: skill.categoryId, // Add categoryId
    categoryName: skill.categoryName // Add categoryName
  };
  
  // Build query string
  const queryString = Object.entries(params)
    .filter(([_, value]) => value !== undefined && value !== null && value !== '' && value !== 'undefined')
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

  uni.navigateTo({
    url: `/pages/item/item?${queryString}`
  });
}

// 跳转到搜索页面
function goToSearch() {
  if (!searchInput.value.trim()) {
    uni.showToast({
      title: '请输入搜索内容',
      icon: 'none'
    });
    return;
  }
  
  console.log('Searching for:', searchInput.value);
  uni.navigateTo({
    url: `/pages/search/search?query=${encodeURIComponent(searchInput.value)}`
  });
}
</script>

<style scoped>
/* 样式代码与原HTML中的CSS类似，适当调整为uni-app的样式 */
.container {
  max-width: 100%;
  margin: 0 auto;
  padding: 0 15px;
}
.navbar {
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 10px 15px;
}
.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-size: 24px;
  font-weight: bold;
  color: #4a6bff;
}
.highlight {
  color: #ff6b4a;
}
.user-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.skill-coin {
  background-color: #ffe9d6;
  color: #ff6b4a;
  padding: 5px 10px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 14px;
}
.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  
  overflow: hidden;
  cursor: pointer;
}
.avatar image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.settings-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background-color: #f0f3ff;
  color: #4a6bff;
  border-radius: 50%;
  text-decoration: none;
  transition: all 0.3s;
}
.settings-link:hover {
  background-color: #4a6bff;
  color: white;
}
.main-content {
  margin-top: 80px;
  padding-bottom: 70px;
}
.search-section {
  margin: 15px 0 25px;
  padding: 0 5px;
}
.search-box {
  display: flex;
  align-items: center;
  background: #f5f7fa;
  border-radius: 8px;
  padding: 0 15px;
  height: 45px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
}
.search-ai-icon {
  width: 20px;
  height: 20px;
  margin-right: 10px;
  border-radius: 50%;
}
.search-box input {
  flex: 1;
  height: 100%;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #333;
}
.search-btn {
  background: #4a6bff;
  color: white;
  border: none;
  height: 32px;
  padding: 0 15px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
}
.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 20px 0;
}
.skill-tag {
  background-color: #eef1ff;
  color: #4a6bff;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}
.skill-tag:hover, .skill-tag.active {
  background-color: #4a6bff;
  color: white;
}
.section-title {
  font-size: 20px;
  margin: 30px 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.section-title navigator {
  font-size: 14px;
  color: #4a6bff;
  text-decoration: none;
}
.skill-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
.skill-card {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}
.skill-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}
.card-image {
  height: 160px;
  background-color: #eee;
  overflow: hidden;
}
.card-image image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.card-content {
  padding: 15px;
}
.card-type {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 15px;
  font-size: 12px;
  margin-bottom: 10px;
}
.type-teach {
  background-color: #e6f7ff;
  color: #1890ff;
}
.type-learn {
  background-color: #f6ffed;
  color: #52c41a;
}
.card-title {
  font-size: 18px;
  margin-bottom: 10px;
  font-weight: 600;
}
.card-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
  display: -webkit-box;
  
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #f0f0f0;
  padding-top: 10px;
  font-size: 13px;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}
.user-info image {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
}
.skill-price {
  color: #ff6b4a;
  font-weight: bold;
}
</style>
