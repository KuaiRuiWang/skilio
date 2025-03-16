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
          <navigator url="/pages/profile/profile" class="avatar">
            <image src="https://randomuser.me/api/portraits/men/32.jpg" alt="用户头像"></image>
          </navigator>
          <navigator url="/pages/settings/settings" class="settings-link" title="设置">
            <i class="fas fa-cog"></i>
          </navigator>
        </view>
      </view>
    </view>

    <!-- 主要内容区 -->
    <view class="main-content">
      <!-- 搜索区域 -->
      <view class="search-section">
        <view class="search-container">
          <text class="search-title">发现你感兴趣的技能</text>
          <view class="search-box">
            <i class="search-icon fas fa-search"></i>
            <input type="text" placeholder="搜索技能、兴趣或用户..." />
            <button>搜索</button>
          </view>
        </view>
      </view>

      <!-- 技能分类标签 -->
      <view class="skill-tags">
        <view class="skill-tag active">全部</view>
        <view class="skill-tag">编程开发</view>
        <view class="skill-tag">设计创意</view>
        <view class="skill-tag">语言学习</view>
        <view class="skill-tag">音乐艺术</view>
        <view class="skill-tag">运动健身</view>
        <view class="skill-tag">职场技能</view>
        <view class="skill-tag">生活技巧</view>
      </view>

      <!-- 推荐技能 -->
      <view class="section-title">
        <text>为你推荐</text>
        <navigator url="#">查看更多</navigator>
      </view>
      <view class="skill-cards">
        <view class="skill-card" v-for="(skill, index) in recommendedSkills" :key="index">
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
        <navigator url="#">查看更多</navigator>
      </view>
      <view class="skill-cards">
        <view class="skill-card" v-for="(skill, index) in popularSkills" :key="index">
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
import { ref } from 'vue';

const recommendedSkills = ref([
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
]);

const popularSkills = ref([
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
]);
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
  background-color: #ddd;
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
  background-color: #4a6bff;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 30px;
  color: white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.search-container {
  text-align: center;
}
.search-title {
  margin-bottom: 15px;
  font-size: 22px;
  font-weight: bold;
}
.search-box {
  display: flex;
  align-items: center;
  max-width: 100%;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
  transition: box-shadow 0.3s;
  padding: 5px 10px;
}
.search-icon {
  color: #aaa;
  margin-right: 10px;
  font-size: 18px;
}
.search-box input {
  flex: 1;
  padding: 10px;
  border: none;
  outline: none;
  font-size: 16px;
  background-color: transparent;
  transition: background-color 0.3s;
}
.search-box input:focus {
  background-color: rgba(255, 255, 255, 0.8);
}
.search-box button {
  background: #ff6b4a;
  color: white;
  border: none;
  padding: 0 20px;
  cursor: pointer;
  font-weight: bold;
  border-radius: 20px;
  transition: background 0.3s, transform 0.3s;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
.search-box button:hover {
  background: #e55a3d;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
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
