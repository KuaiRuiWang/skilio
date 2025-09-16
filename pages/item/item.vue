<template>
  <view class="container">
    <!-- 主要内容区 -->
    <view class="main-content">
      <!-- 技能详情卡片 -->
      <view class="skill-detail-card">
        <!-- 技能图片 -->
        <view class="skill-image">
          <image v-if="skillDetail.image && skillDetail.image !== 'undefined'" :src="skillDetail.image" mode="aspectFill"></image>
          <image v-else :src="getDefaultImage()" mode="aspectFill"></image>
          <view :class="['skill-type-badge', skillDetail.type === 'teach' ? 'teach-badge' : 'learn-badge']">
            {{ skillDetail.typeText }}
          </view>
          <view v-if="skillDetail.categoryName && skillDetail.categoryName !== 'undefined'" class="skill-category-badge">
            {{ skillDetail.categoryName }}
          </view>
        </view>
        
        <!-- 基本信息区 -->
        <view class="skill-info">
          <text class="skill-title">{{ skillDetail.title }}</text>
          <view class="skill-meta">
          </view>
          <view class="skill-price">
            {{ skillDetail.price }} <text class="price-unit">技能币</text>
          </view>
        </view>
        
        <!-- 技能详细描述 -->
        <view class="skill-description">
          <view class="section-title">
            <text class="uni-icon">📝</text>
            <text>技能描述</text>
          </view>
          <view class="description-text">
            <text v-if="skillDetail.type === 'teach' && skillDetail.description !== '无'">
              {{ skillDetail.description }}
            </text>
            <text v-else-if="skillDetail.type === 'teach'">
              欢迎来到{{ skillDetail.title }}课程！这门课程专为零基础或者有一些基础的学习者设计，将从基础概念开始，带你一步步掌握核心知识点和实战技能。
              
              课程内容包括但不限于：
              - 基础概念和安装配置
              - 实用技巧和方法
              - 实战项目：从设计到完成的全流程
              
              通过这门课程，你将能够独立应用所学技能，并且具备继续深入学习的能力。适合想要进入该领域或者提升技能的学习者。
            </text>
            <text v-else-if="skillDetail.type === 'learn' && skillDetail.description !== '无'">
              {{ skillDetail.description }}
            </text>
            <text v-else>
              我希望能学习{{ skillDetail.title }}的相关技能，从基础开始系统地学习。希望能找到有经验的老师指导，帮助我更快地掌握这项技能。
              
              我期望学习的内容包括：
              - 基础知识和入门技巧
              - 进阶方法和实用技能
              - 实际应用和案例分析
              
              希望通过学习，能够独立应用这项技能，并为今后的学习或工作打下良好基础。
            </text>
          </view>
          
          <view class="section-title" v-if="skillDetail.categoryName && skillDetail.categoryName !== 'undefined'">
            <text class="uni-icon">🔖</text>
            <text>技能分类</text>
          </view>
          <view class="description-text" v-if="skillDetail.categoryName && skillDetail.categoryName !== 'undefined'">
            <text>
              本{{ skillDetail.type === 'teach' ? '教学' : '学习' }}内容属于 <text class="category-highlight">{{ skillDetail.categoryName }}</text> 分类，是该领域内非常实用且受欢迎的技能。
            </text>
          </view>
        </view>
        
        <!-- 课程智能评估 -->
        <view class="assessment-section" v-if="skillDetail.type === 'teach'">
          <view class="section-title">
            <text class="uni-icon">🤖</text>
            <text>课程智能评估</text>
          </view>
          <button 
            class="assessment-button" 
            @click="handleAssessCourse" 
            :disabled="isAssessing"
            :loading="isAssessing"
          >
            {{ isAssessing ? '正在评估中...' : '获取评估报告' }}
          </button>
          <view v-if="assessmentError" class="assessment-error">
            评估失败: {{ assessmentError }}
          </view>
          <view v-if="assessmentResult" class="assessment-result">
            <text class="result-title">评估结果：</text>
            <text>{{ assessmentResult }}</text>
          </view>
        </view>
        
        <!-- 教师信息或学习者信息 -->
        <view class="user-info-section">
          <view class="user-avatar">
            <image v-if="skillDetail.userImage && skillDetail.userImage !== 'undefined'" :src="skillDetail.userImage" mode="aspectFill"></image>
            <image v-else src="/static/profile/user.png" mode="aspectFill"></image>
          </view>
          <view class="user-details">
            <text class="user-name">{{ skillDetail.userName || '用户' }}</text>
            <text class="user-bio">
              {{ skillDetail.type === 'teach' ? getFieldByTitle(skillDetail.title) + ' 专家' : '学习爱好者' }}
              <text v-if="courseUser.userId">| ID: {{ courseUser.userId }}</text>
            </text>
            <view class="user-stats" v-if="courseUser.userId">
              <view class="stat-item">教授课程：<text class="stat-value">{{ courseUser.teachCount || 0 }}</text></view>
              <view class="stat-item">学习课程：<text class="stat-value">{{ courseUser.learnCount || 0 }}</text></view>
            </view>
            <view class="user-stats" v-else-if="skillDetail.type === 'teach'">
              <view class="stat-item">教授时长：<text class="stat-value">{{ Math.floor(Math.random() * 50 + 10) }}小时</text></view>
              <view class="stat-item">学生数：<text class="stat-value">{{ Math.floor(Math.random() * 20 + 5) }}人</text></view>
              <view class="stat-item">平均评分：<text class="stat-value">{{ (4.5 + Math.random() * 0.5).toFixed(1) }}</text></view>
            </view>
          </view>
        </view>
        
        <!-- 预约部分 -->
        <view class="booking-section">
          <view class="section-title">
            <text class="uni-icon">🕒</text>
            <text>课程预约</text>
          </view>
          <view class="booking-description">
            <text>您可以直接点击下方按钮预约该课程，预约后交流具体时间。</text>
          </view>
        </view>
      </view>
      
      <!-- 相关技能推荐 -->
      <view class="related-skills">
        <view class="section-header">
          <text class="section-title-text">相关技能推荐</text>
        </view>
        <scroll-view scroll-x class="related-skills-scroll">
          <view class="related-skill-cards">
            <view class="related-skill-card" v-for="(skill, index) in relatedSkills" :key="index" @click="goToSkillDetail(skill)">
              <view class="related-card-image">
                <image :src="skill.image" mode="aspectFill"></image>
              </view>
              <view class="related-card-content">
                <text :class="['related-card-type', skill.type === 'teach' ? 'type-teach' : 'type-learn']">{{ skill.typeText }}</text>
                <text class="related-card-title">{{ skill.title }}</text>
                <view class="related-card-footer">
                  <view class="related-user-info">
                    <image :src="skill.userImage" mode="aspectFill"></image>
                    <text>{{ skill.userName }}</text>
                  </view>
                  <text class="related-skill-price">{{ skill.price }}币/小时</text>
                </view>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>

    <!-- 底部预约按钮 -->
    <view class="bottom-booking">
      <button class="booking-button" @click="confirmBooking">
        {{ skillDetail.type === 'teach' ? '确认预约' : '去收益' }} ({{ skillDetail.type === 'teach' ? '消费' : '收益' }}{{ skillDetail.price }}技能币)
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getUserByCourseId, getCoursesByCategoryId } from '@/api/course.js';
import { assessCourse } from '@/api/ai.js';

// 获取路由参数
const skillDetail = ref({
  id: '',
  image: '',
  title: '',
  description: '',
  type: 'teach',
  typeText: '我能教',
  userImage: '',
  userName: '',
  price: 0
});

// 课程创建者信息
const courseUser = ref({
  userId: null,
  userName: '',
  avatarUrl: '',
  courseType: 1, // 默认为教授课程
  teachCount: 0,
  learnCount: 0
});

// 加载用户信息
const loadUserInfo = async (courseId) => {
  if (!courseId || isNaN(Number(courseId))) {
    console.log('无效的课程ID，无法获取用户信息');
    return;
  }
  
  try {
    const res = await getUserByCourseId(courseId);
    console.log('获取用户信息成功:', res);
    
    if (res && res.code === 1 && res.data) {
      courseUser.value = res.data;
      
      // 更新技能详情中的用户信息，只有当返回值有效时才更新
      if (courseUser.value.avatarUrl && courseUser.value.avatarUrl !== 'undefined') {
        skillDetail.value.userImage = courseUser.value.avatarUrl;
      }
      
      if (courseUser.value.userName && courseUser.value.userName !== 'undefined') {
        skillDetail.value.userName = courseUser.value.userName;
      }
      
      console.log('更新后的用户信息:', {
        image: skillDetail.value.userImage,
        name: skillDetail.value.userName
      });
    } else {
      console.error('获取用户信息API返回错误', res);
    }
  } catch (error) {
    console.error('获取用户信息失败:', error);
  }
};

// 保留用于兼容性，但不再显示时间选择UI
const selectedTimeSlot = ref(0);

const tags = ref([]);

// 根据技能名称生成相关标签
function generateTags(title) {
  const allTags = {
    '编程': ['前端开发', 'Vue.js', 'JavaScript', '组件化开发', '零基础入门'],
    '设计': ['UI设计', 'UX设计', 'Figma', '产品设计', '交互设计'],
    '摄影': ['手机摄影', '构图技巧', '后期修图', '光线运用', '创意拍摄'],
    '音乐': ['乐理基础', '和弦转换', '指法练习', '节奏训练', '曲目演奏'],
    '语言': ['口语练习', '商务英语', '听力提升', '写作技巧', '地道表达'],
    '健身': ['科学健身', '力量训练', '有氧运动', '饮食指导', '训练计划'],
    '数据': ['数据分析', 'Python', '可视化', '数据清洗', '统计学基础']
  };
  
  // 根据标题关键词匹配标签类别
  let category = '';
  for (const key in allTags) {
    if (title.includes(key) || (
      key === '编程' && (title.includes('开发') || title.includes('编程') || title.includes('.js') || title.includes('Python'))
    ) || (
      key === '语言' && (title.includes('英语') || title.includes('日语') || title.includes('法语') || title.includes('口语'))
    )) {
      category = key;
      break;
    }
  }
  
  // 如果没有匹配到，使用默认标签
  if (!category) {
    return ['专业指导', '系统学习', '实战经验', '零基础入门', '一对一教学'];
  }
  
  return allTags[category];
}

// 根据技能标题获取相关的职业/领域描述
function getFieldByTitle(title) {
  if (title.includes('开发') || title.includes('编程') || title.includes('.js') || title.includes('Python')) {
    return '开发工程师';
  } else if (title.includes('设计')) {
    return '设计师';
  } else if (title.includes('摄影')) {
    return '摄影师';
  } else if (title.includes('音乐') || title.includes('吉他') || title.includes('钢琴')) {
    return '音乐教师';
  } else if (title.includes('英语') || title.includes('日语') || title.includes('法语') || title.includes('口语')) {
    return '语言教师';
  } else if (title.includes('健身') || title.includes('运动')) {
    return '健身教练';
  } else if (title.includes('数据')) {
    return '数据分析师';
  }
  return '专业导师';
}

// 获取默认图片
function getDefaultImage() {
  // 根据技能类型和分类获取适合的默认图片
  const type = skillDetail.value.type;
  const category = skillDetail.value.categoryName || '';
  const title = skillDetail.value.title || '';
  
  // 默认图片映射
  const defaultImages = {
    teach: {
      '编程开发': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '设计与创意': 'https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '语言学习': 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '音乐艺术': 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '摄影摄像': 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '运动健身': 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '数据分析': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      'default': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    learn: {
      '编程开发': 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '设计与创意': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '语言学习': 'https://images.unsplash.com/photo-1512813498716-3e640fed3f39?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '音乐艺术': 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '摄影摄像': 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '运动健身': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      '数据分析': 'https://images.unsplash.com/photo-1543286386-713bdd548da4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      'default': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    }
  };
  
  // 尝试通过分类获取
  if (category) {
    for (const key in defaultImages[type]) {
      if (category.includes(key) || key.includes(category)) {
        return defaultImages[type][key];
      }
    }
  }
  
  // 尝试通过标题获取
  if (title) {
    for (const key in defaultImages[type]) {
      if (title.includes(key) || key.includes(title)) {
        return defaultImages[type][key];
      }
    }
  }
  
  // 返回默认图片
  return defaultImages[type].default;
}

// 模拟相关技能数据
const relatedSkills = ref([]);

// 加载相关技能
const loadRelatedSkills = async (categoryId, currentSkillId) => {
  if (!categoryId) {
    console.log('分类ID无效，无法加载相关技能');
    return;
  }
  try {
    const res = await getCoursesByCategoryId(categoryId);
    console.log('获取相关技能成功:', res);
    if (res && res.code === 1 && res.data) {
      relatedSkills.value = res.data
        .filter(skill => skill.id !== currentSkillId) // 过滤掉当前技能
        .map(skill => ({
          id: skill.id,
          image: skill.imageUrl || getDefaultImage(), // 使用默认图片
          title: skill.courseName,
          type: skill.type === 1 ? 'teach' : 'learn',
          typeText: skill.type === 1 ? '我能教' : '想学习',
          userImage: skill.avatarUrl || '/static/profile/user.png', // 使用默认头像
          userName: skill.userName || '用户',
          price: skill.skillcoinPrice,
          categoryName: skill.categoryName,
          categoryId: skill.categoryId, // 添加 categoryId
          // 可以在这里添加其他需要的字段，例如 description
        }));
    } else {
      console.error('获取相关技能API返回错误或无数据', res);
      relatedSkills.value = []; // 清空或设置为默认推荐
    }
  } catch (error) {
    console.error('获取相关技能失败:', error);
    relatedSkills.value = []; // 出错时清空
  }
};

// 课程评估相关状态
const assessmentResult = ref(null);
const isAssessing = ref(false);
const assessmentError = ref(null);

// 处理课程评估
const handleAssessCourse = async () => {
  if (!skillDetail.value || !skillDetail.value.id) {
    assessmentError.value = '无法获取课程ID';
    return;
  }

  isAssessing.value = true;
  assessmentResult.value = null;
  assessmentError.value = null;

  try {
    const res = await assessCourse(skillDetail.value.id);
    console.log('课程评估结果:', res);
    if (res && res.code === 1 && res.data) {
      assessmentResult.value = res.data; // Assuming res.data is the string result
    } else {
      assessmentError.value = res.msg || '获取评估结果失败';
    }
  } catch (error) {
    console.error('课程评估请求失败:', error);
    assessmentError.value = error.message || '请求评估时发生错误';
  } finally {
    isAssessing.value = false;
  }
};

// 页面加载时获取参数
onLoad((options) => {
  console.log('Item页面接收到的参数:', options);
  
  if (options) {
    // 处理URL参数 - 统一处理image和imageUrl参数
    const imageUrl = options.imageUrl || options.image || '';
    const defaultImage = options.type === 'teach' 
      ? 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
      : 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60';
    
    // 统一处理userImage和avatar参数
    const userImage = options.userImage || options.avatar || 'https://randomuser.me/api/portraits/men/45.jpg';
    const userName = options.userName || options.name || (options.type === 'teach' ? '专业讲师' : '学习爱好者');
    
    skillDetail.value = {
      id: options.id || '1',
      image: decodeURIComponent(imageUrl) || defaultImage,
      title: decodeURIComponent(options.title || '未知技能'),
      description: decodeURIComponent(options.description || ''),
      type: options.type || 'teach',
      typeText: options.type === 'learn' ? '想学习' : '我能教',
      userImage: decodeURIComponent(userImage),
      userName: decodeURIComponent(userName),
      price: parseInt(options.price || 20),
      categoryId: options.categoryId,
      categoryName: decodeURIComponent(options.categoryName || '')
    };
    
    // 确保解码后的值不是字符串"undefined"
    if (skillDetail.value.image === 'undefined') {
      skillDetail.value.image = defaultImage;
    }
    
    if (skillDetail.value.userImage === 'undefined') {
      skillDetail.value.userImage = 'https://randomuser.me/api/portraits/men/45.jpg';
    }
    
    if (skillDetail.value.userName === 'undefined') {
      skillDetail.value.userName = options.type === 'teach' ? '专业讲师' : '学习爱好者';
    }
    
    // 补充描述信息（如果为空）
    if (!skillDetail.value.description || skillDetail.value.description === 'undefined') {
      skillDetail.value.description = skillDetail.value.type === 'teach'
        ? `提供专业的${skillDetail.value.title}教学，适合零基础或有一定基础的学习者。`
        : `希望学习${skillDetail.value.title}相关技能，寻找有经验的老师指导。`;
    }
    
    // 生成标签（优先使用课程分类）
    if (skillDetail.value.categoryName && skillDetail.value.categoryName !== 'undefined') {
      tags.value = [skillDetail.value.categoryName, ...generateTags(skillDetail.value.title).slice(0, 4)];
    } else {
      tags.value = generateTags(skillDetail.value.title);
    }
    
    // 根据技能类型调整相关技能推荐
    if (skillDetail.value.type === 'learn') {
      relatedSkills.value = relatedSkills.value.map(skill => ({
        ...skill,
        type: Math.random() > 0.7 ? 'learn' : 'teach',
        typeText: Math.random() > 0.7 ? '想学习' : '我能教'
      }));
    }
    
    // 尝试加载用户信息
    if (skillDetail.value.id && !isNaN(Number(skillDetail.value.id))) {
      console.log('尝试加载课程ID对应的用户信息:', skillDetail.value.id);
      loadUserInfo(skillDetail.value.id);
    } else {
      console.log('无法加载用户信息: 课程ID无效', skillDetail.value.id);
    }

    // 尝试加载相关技能
    if (skillDetail.value.categoryId && skillDetail.value.id) {
       console.log('尝试加载相关技能，分类ID:', skillDetail.value.categoryId);
       loadRelatedSkills(skillDetail.value.categoryId, skillDetail.value.id);
    } else {
       console.log('无法加载相关技能: 分类ID或课程ID无效', skillDetail.value.categoryId, skillDetail.value.id);
    }
  }
});

// 返回上一页
function goBack() {
  uni.navigateBack();
}

// 确认预约
function confirmBooking() {
  // 无需检查时间选择，设置一个默认值
  selectedTimeSlot.value = 0;
  
  const title = skillDetail.value.type === 'teach' ? '确认预约' : '确认收益';
  const content = skillDetail.value.type === 'teach' 
    ? `您确定要预约${skillDetail.value.title}课程吗？将消费${skillDetail.value.price}技能币。`
    : `您确定要收到来自${skillDetail.value.title}的预约吗？将获得${skillDetail.value.price}技能币收益。`;
  
  uni.showModal({
    title: title,
    content: content,
    success: (res) => {
      if (res.confirm) {
        uni.showToast({
          title: skillDetail.value.type === 'teach' ? '预约成功！' : '确认成功！',
          icon: 'success'
        });
        
        // 构建预约交易参数
        const params = {
          id: skillDetail.value.id,
          title: encodeURIComponent(skillDetail.value.title),
          userImage: encodeURIComponent(skillDetail.value.userImage),
          userName: encodeURIComponent(skillDetail.value.userName),
          price: skillDetail.value.price,
          type: skillDetail.value.type,
          categoryName: encodeURIComponent(skillDetail.value.categoryName || ''),
          userId: courseUser.value.userId || '',
          teachCount: courseUser.value.teachCount || 0,
          learnCount: courseUser.value.learnCount || 0
        };
        
        // 构建查询字符串
        const queryString = Object.entries(params)
          .filter(([_, value]) => value !== undefined && value !== 'undefined')
          .map(([key, value]) => `${key}=${value}`)
          .join('&');
        
        // 跳转到预约交易页面
        uni.navigateTo({
          url: `/pages/booking_transaction/booking_transaction?${queryString}`
        });
      }
    }
  });
}

// 跳转到其他技能详情
function goToSkillDetail(skill) {
  const params = {
    id: skill.id || '',
    image: encodeURIComponent(skill.image || ''),
    title: encodeURIComponent(skill.title || ''),
    type: skill.type || 'teach',
    userImage: encodeURIComponent(skill.userImage || ''),
    userName: encodeURIComponent(skill.userName || ''),
    price: skill.price || 20,
    description: encodeURIComponent(skill.description || ''),
    categoryName: encodeURIComponent(skill.categoryName || ''),
    categoryId: skill.categoryId // 添加 categoryId
  };
  
  // 构建查询字符串
  const queryString = Object.entries(params)
    .filter(([_, value]) => value !== undefined && value !== 'undefined')
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
  
  uni.navigateTo({
    url: `/pages/item/item?${queryString}`
  });
}
</script>

<style>
/* 通用样式 */
.container {
  background-color: #f5f7fa;
  color: #333;
  min-height: 100vh;
}

/* 主要内容区 */
.main-content {
  margin-top: 15px;
  padding-bottom: 80px;
}

/* 技能详情卡片 */
.skill-detail-card {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  margin: 15px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

/* 技能图片 */
.skill-image {
  height: 200px;
  background-color: #eee;
  position: relative;
}

.skill-image image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.skill-type-badge {
  position: absolute;
  top: 15px;
  left: 15px;
  padding: 5px 12px;
  border-radius: 20px;
  font-weight: 500;
  font-size: 12px;
}

.teach-badge {
  background-color: rgba(24, 144, 255, 0.9);
  color: white;
}

.learn-badge {
  background-color: rgba(82, 196, 26, 0.9);
  color: white;
}

.skill-category-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 5px 12px;
  border-radius: 20px;
  font-weight: 500;
  font-size: 12px;
  background-color: rgba(255, 255, 255, 0.9);
  color: #333;
}

.category-highlight {
  color: #4a6bff;
  font-weight: 600;
}

/* 基本信息区 */
.skill-info {
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.skill-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

.skill-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 15px;
  color: #666;
  font-size: 14px;
}

.skill-meta-item {
  display: flex;
  align-items: center;
}

.skill-meta-item text {
  margin-right: 5px;
}

.skill-price {
  font-size: 22px;
  color: #ff6b4a;
  font-weight: bold;
  margin-bottom: 15px;
}

.price-unit {
  font-size: 14px;
  font-weight: normal;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-tag {
  background-color: #eef1ff;
  color: #4a6bff;
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 12px;
}

/* 技能详细描述 */
.skill-description {
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
}

.section-title text {
  margin-right: 5px;
}

.description-text {
  color: #666;
  line-height: 1.6;
  font-size: 14px;
  margin-bottom: 15px;
}

/* 用户信息 */
.user-info-section {
  padding: 15px;
  display: flex;
  align-items: center;
  gap: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.user-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
}

.user-avatar image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 5px;
}

.user-bio {
  color: #666;
  font-size: 13px;
  margin-bottom: 8px;
}

.user-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12px;
  color: #666;
}

.stat-value {
  color: #4a6bff;
  font-weight: 500;
}

/* 预约部分 */
.booking-section {
  padding: 15px;
}

.booking-description {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  background-color: #f8f9fc;
  padding: 15px;
  border-radius: 8px;
  margin-top: 10px;
}

/* 相关技能推荐 */
.related-skills {
  margin: 20px 15px;
}

.section-header {
  margin-bottom: 15px;
}

.section-title-text {
  font-size: 18px;
  font-weight: 600;
}

.related-skills-scroll {
  width: 100%;
  white-space: nowrap;
}

.related-skill-cards {
  display: inline-flex;
  padding-bottom: 10px;
}

.related-skill-card {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  margin-right: 15px;
  width: 250px;
  display: inline-block;
}

.related-card-image {
  height: 140px;
  background-color: #eee;
  overflow: hidden;
}

.related-card-image image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.related-card-content {
  padding: 12px;
}

.related-card-type {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 11px;
  margin-bottom: 8px;
}

.type-teach {
  background-color: #e6f7ff; /* Light blue background */
  color: #1890ff; /* Blue text */
}

.type-learn {
  background-color: #f6ffed; /* Light green background */
  color: #52c41a; /* Green text */
}

.related-card-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  white-space: normal;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #f0f0f0;
  padding-top: 8px;
  font-size: 12px;
}

.related-user-info {
  display: flex;
  align-items: center;
  gap: 5px;
}

.related-user-info image {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
}

.related-skill-price {
  color: #ff6b4a;
  font-weight: bold;
}

/* 底部预约按钮 */
.bottom-booking {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: white;
  padding: 10px 15px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  z-index: 999;
}

.booking-button {
  width: 100%;
  height: 45px;
  line-height: 45px;
  background-color: #4a6bff;
  color: white;
  font-size: 16px;
  font-weight: 500;
  border-radius: 8px;
}

/* 图标样式 */
.uni-icon {
  font-size: 18px;
  margin-right: 8px;
}

/* 课程智能评估 */
.assessment-section {
  padding: 15px;
  border-top: 1px solid #f0f0f0; /* Add separator */
}

.assessment-button {
  margin-top: 10px;
  margin-bottom: 15px;
  background-color: #6f42c1; /* Purple-ish color */
  color: white;
  font-size: 14px;
}

.assessment-button[disabled] {
  background-color: #c8b6e2; /* Lighter purple when disabled */
  color: #666;
}

.assessment-result {
  margin-top: 15px;
  padding: 15px;
  background-color: #f8f9fc;
  border: 1px solid #e0e6f0;
  border-radius: 8px;
  color: #333;
  line-height: 1.6;
  font-size: 14px;
}

.result-title {
  font-weight: 600;
  display: block;
  margin-bottom: 5px;
}

.assessment-error {
  margin-top: 10px;
  color: #dc3545; /* Red color for errors */
  font-size: 14px;
}
</style>
