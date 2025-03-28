<template>
  <view class="container">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="navbar-content">
        <text class="logo">Skil<text class="highlight">io</text></text>
        <view class="user-actions">
          <navigator url="/pages/wallet/wallet" class="skill-coin">
            <text>技能币 120</text>
          </navigator>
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
          <image class="search-ai-icon" src="/static/icons/搜索_填充.png"></image>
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
import { getAllCourses } from '@/api/course.js';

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
    const res = await getAllCourses();
    if (res && res.code === 1 && res.data) {
      const courses = res.data;
      
      // 过滤能教的课程作为推荐
      recommendedSkills.value = courses
        .filter(course => course.type === 1)
        .map(course => ({
          id: course.id,
          image: course.imageUrl || 'https://images.unsplash.com/photo-1587620962725-abab7fe55159',
          title: course.courseName,
          description: course.description,
          type: course.type === 1 ? 'teach' : 'learn',
          typeText: course.type === 1 ? '我能教' : '想学习',
          userImage: course.avatarUrl,
          userName: course.userName,
          price: course.skillcoinPrice
        }));

      // 过滤想学的课程作为热门
      popularSkills.value = courses
        .filter(course => course.type === 0)
        .map(course => ({
          id: course.id,
          image: course.imageUrl || 'https://images.unsplash.com/photo-1551033406-611cf9a28f67',
          title: course.courseName,
          description: course.description,
          type: course.type === 0 ? 'learn' : 'teach',
          typeText: course.type === 0 ? '想学习' : '我能教',
          userImage: course.avatarUrl,
          userName: course.userName,
          price: course.skillcoinPrice
        }));
    } else {
      console.error('获取课程列表失败', res);
      // 如果API调用失败，使用模拟数据
      useDefaultData();
    }
  } catch (error) {
    console.error('获取课程列表请求失败', error);
    // 请求失败时使用模拟数据
    useDefaultData();
  }
};

// 使用默认模拟数据
const useDefaultData = () => {
  recommendedSkills.value = [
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
    {
      image: 'https://images.unsplash.com/photo-1549213783-8284d0336c4f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      title: '民谣吉他弹唱教学',
      description: '5年吉他教学经验，可教授基础指法、和弦转换、节奏型，一个月让你能够自弹自唱。',
      type: 'teach',
      typeText: '我能教',
      userImage: 'https://randomuser.me/api/portraits/women/42.jpg',
      userName: '李音乐',
      price: 15
    },
    {
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      title: '商务英语口语提升',
      description: '即将进入外企工作，希望能提升商务英语口语能力，特别是会议发言和谈判技巧。',
      type: 'learn',
      typeText: '想学习',
      userImage: 'https://randomuser.me/api/portraits/women/22.jpg',
      userName: '王职场',
      price: 25
    },
    {
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      title: 'Python数据分析与可视化',
      description: '数据分析师，精通Pandas、Numpy、Matplotlib等库，可教授从数据清洗到可视化全流程。',
      type: 'teach',
      typeText: '我能教',
      userImage: 'https://randomuser.me/api/portraits/men/32.jpg',
      userName: '赵数据',
      price: 30
    }
  ];

  popularSkills.value = [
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
    {
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      title: 'Java后端开发基础',
      description: '计算机专业大二学生，想学习Java后端开发，希望能找到有实际项目经验的老师指导。',
      type: 'learn',
      typeText: '想学习',
      userImage: 'https://randomuser.me/api/portraits/women/62.jpg',
      userName: '林同学',
      price: 20
    },
    {
      image: 'https://images.unsplash.com/photo-1483058712412-4245e9b90334?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      title: '数字插画设计入门',
      description: '对插画设计很感兴趣，想学习Procreate或PS进行创作，希望能有系统的指导。',
      type: 'learn',
      typeText: '想学习',
      userImage: 'https://randomuser.me/api/portraits/women/32.jpg',
      userName: '黄同学',
      price: 15
    },
    {
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      title: '居家健身计划指导',
      description: '想学习科学的居家健身方法，希望能有专业教练指导制定适合自己的健身计划。',
      type: 'learn',
      typeText: '想学习',
      userImage: 'https://randomuser.me/api/portraits/men/22.jpg',
      userName: '刘同学',
      price: 25
    }
  ];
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
  uni.navigateTo({
    url: `/pages/item/item?id=${encodeURIComponent(skill.id || '1')}&image=${encodeURIComponent(skill.image)}&title=${encodeURIComponent(skill.title)}&description=${encodeURIComponent(skill.description)}&type=${skill.type}&userImage=${encodeURIComponent(skill.userImage)}&userName=${encodeURIComponent(skill.userName)}&price=${skill.price}`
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
