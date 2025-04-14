<template>
  <div class="container" :style="{ backgroundImage: `url(${BgLogin})` }">
    <div class="header">
      <div class="logo-wrapper">
        <img src="@/assets/logo.png" alt="Skilio Logo" v-if="logoExists" />
        <div class="text">Skilio</div>
      </div>
      <div class="user-info" v-if="userInfo">
        <span>欢迎您，{{ userInfo.username }}</span>
        <el-tooltip content="查看个人信息" placement="bottom">
          <el-icon class="user-icon" @click="showUserCard = true"><User /></el-icon>
        </el-tooltip>
      </div>
    </div>
    <div class="content">
      <div class="welcome-text">
        <h1>Skilio 视频教学平台</h1>
        <p>高效互动的在线教育解决方案</p>
      </div>
      <div class="wrapper">
        <div class="btn" @click="handleCreate">
          <div class="icon">
            <el-icon :size="50" color="#094fd2">
              <DataLine />
            </el-icon>
          </div>
          <div>创建会议</div>
        </div>
        <div class="btn" @click="handleJoin">
          <div class="icon">
            <el-icon :size="50" color="#094fd2">
              <Plus />
            </el-icon>
          </div>
          <div>加入会议</div>
        </div>
      </div>
    </div>
    <CreateForm ref="createRef" :user-info="userInfo" />
    <JoinForm ref="joinRef" :user-info="userInfo" />
    
    <!-- 用户信息卡片抽屉 -->
    <el-drawer
      v-model="showUserCard"
      title="个人信息"
      direction="rtl"
      size="350px"
      :with-header="true"
    >
      <div class="user-card" v-if="userDetailInfo">
        <div class="avatar-box">
          <div class="avatar-placeholder" v-if="!userDetailInfo.avatarUrl">
            <el-icon :size="40"><User /></el-icon>
          </div>
          <img v-else :src="userDetailInfo.avatarUrl" alt="用户头像" class="avatar-img" />
        </div>
        <div class="info-item user-name">
          <h3>{{ userDetailInfo.username || userDetailInfo.name }}</h3>
          <p v-if="userDetailInfo.bio">{{ userDetailInfo.bio }}</p>
          <p v-else class="bio-empty">暂无简介</p>
        </div>
        <div class="info-item">
          <span class="label">用户ID：</span>
          <span class="value">{{ userDetailInfo.id }}</span>
        </div>
        <div class="info-item" v-if="userDetailInfo.name">
          <span class="label">真实姓名：</span>
          <span class="value">{{ userDetailInfo.name }}</span>
        </div>
        <div class="info-item">
          <span class="label">用户名：</span>
          <span class="value">{{ userDetailInfo.username }}</span>
        </div>
        <div class="info-item" v-if="userDetailInfo.sex">
          <span class="label">性别：</span>
          <span class="value">{{ formatSex(userDetailInfo.sex) }}</span>
        </div>
        <div class="info-item" v-if="userDetailInfo.phone">
          <span class="label">手机：</span>
          <span class="value">{{ userDetailInfo.phone }}</span>
        </div>
        <div class="info-item" v-if="userDetailInfo.email">
          <span class="label">邮箱：</span>
          <span class="value">{{ userDetailInfo.email }}</span>
        </div>
        <div class="info-item" v-if="userDetailInfo.location">
          <span class="label">地理位置：</span>
          <span class="value">{{ userDetailInfo.location }}</span>
        </div>
        <div class="info-item" v-if="userDetailInfo.personalUrl">
          <span class="label">个人主页：</span>
          <span class="value">
            <a :href="userDetailInfo.personalUrl" target="_blank">{{ userDetailInfo.personalUrl }}</a>
          </span>
        </div>
        <div class="info-item" v-if="userDetailInfo.createTime">
          <span class="label">注册时间：</span>
          <span class="value">{{ formatCreateTime(userDetailInfo.createTime) }}</span>
        </div>
      </div>
      <div v-else class="loading-box">
        <el-skeleton :rows="8" animated />
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import BgLogin from '@/assets/bg-login.jpg';
import CreateForm from './components/CreateForm.vue';
import JoinForm from './components/JoinForm.vue';
import { getUserInfo, getUserDetailedInfo } from '@/api';
import Loading from '@/components/loading';
import { ref, onMounted, watch } from 'vue';

const createRef = ref();
const joinRef = ref();
const logoExists = ref(true);
const userInfo = ref(null);
const userDetailInfo = ref(null);
const showUserCard = ref(false);

// 格式化注册时间（处理数组格式）
function formatCreateTime(datetimeArray) {
  if (!datetimeArray || !Array.isArray(datetimeArray) || datetimeArray.length < 6) {
    return '未知';
  }
  
  // 从数组中提取年月日时分秒
  const [year, month, day, hour, minute, second] = datetimeArray;
  
  // 格式化为易读格式
  return `${year}年${month}月${day}日 ${hour}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`;
}

// 格式化性别
function formatSex(sex) {
  if (!sex) return '未设置';
  switch (sex) {
    case 'M': 
      return '男';
    case 'F': 
      return '女';
    default: 
      return sex;
  }
}

async function handleCreate() {
  try {
    Loading.show();
    const info = await getUserInfo();
    userInfo.value = info;
    createRef.value.open();
  } catch (e) {
    console.error(e);
  } finally {
    Loading.close();
  }
}

async function handleJoin() {
  try {
    Loading.show();
    // 优先使用现有的用户信息
    if (!userInfo.value) {
      const info = await getUserInfo();
      userInfo.value = info;
      
      // 将用户信息保存到缓存
      if (info) {
        const userInfoForCache = {
          name: info.username || '用户',
          avatar: info.avatarUrl || ''
        };
        
        $storage.set('MEMBER_JOIN_INFO', userInfoForCache);
        $storage.set('_IM_MEMBER_JOIN_INFO_', { 
          data: userInfoForCache, 
          keyInfo: { 
            expires: -1, 
            timestamp: Date.now(),
            isOnce: false 
          } 
        });
      }
    }
    
    joinRef.value.open();
  } catch (e) {
    console.error('获取用户信息失败', e);
    $message.error('获取用户信息失败');
    // 即使失败也打开加入会议窗口
    joinRef.value.open();
  } finally {
    Loading.close();
  }
}

// 获取用户详细信息
async function fetchUserDetailInfo() {
  try {
    const detailInfo = await getUserDetailedInfo();
    userDetailInfo.value = detailInfo;
    
    // 将用户详细信息保存到缓存中
    if (detailInfo) {
      const userInfoForCache = {
        name: detailInfo.username || detailInfo.name || '用户',
        avatar: detailInfo.avatarUrl || ''
      };
      
      // 使用两种格式同时保存，确保兼容性
      $storage.set('MEMBER_JOIN_INFO', userInfoForCache);
      $storage.set('_IM_MEMBER_JOIN_INFO_', { 
        data: userInfoForCache, 
        keyInfo: { 
          expires: -1, 
          timestamp: Date.now(),
          isOnce: false 
        } 
      });
      
      console.log('用户详细信息已保存到缓存', userInfoForCache);
    }
  } catch (e) {
    console.error('获取用户详细信息失败', e);
    $message.error('获取用户详细信息失败');
  }
}

// 监听抽屉打开事件，获取用户详细信息
watch(showUserCard, (newVal) => {
  if (newVal && !userDetailInfo.value) {
    fetchUserDetailInfo();
  }
});

// 处理logo加载错误
onMounted(async () => {
  try {
    const img = new Image()
    img.src = new URL('@/assets/logo.png', import.meta.url).href
    img.onerror = () => {
      logoExists.value = false
    }
    
    // 获取用户基本信息
    const info = await getUserInfo();
    userInfo.value = info;
    
    // 将用户基本信息保存到缓存中
    if (info) {
      const userInfoForCache = {
        name: info.username || info.name || '用户',
        avatar: info.avatarUrl || ''
      };
      
      // 使用两种格式同时保存，确保兼容性
      $storage.set('MEMBER_JOIN_INFO', userInfoForCache);
      $storage.set('_IM_MEMBER_JOIN_INFO_', { 
        data: userInfoForCache, 
        keyInfo: { 
          expires: -1, 
          timestamp: Date.now(),
          isOnce: false 
        } 
      });
      
      console.log('用户基本信息已保存到缓存', userInfoForCache);
    }
  } catch (e) {
    console.error('获取用户信息失败', e);
  }
})
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100vh;
  position: relative;
  @include scrollbar();
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  width: 100%;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.8);
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
  
  .user-info {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 16px;
    color: #333;
    
    .user-icon {
      cursor: pointer;
      font-size: 20px;
      color: #094fd2;
      transition: transform 0.3s;
      
      &:hover {
        transform: scale(1.2);
      }
    }
  }
}

.logo-wrapper {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;

  img {
    width: 40px;
    height: 40px;
  }

  .text {
    font-weight: bold;
    font-size: 24px;
    color: #444;
  }
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.welcome-text {
  text-align: center;
  margin-bottom: 50px;
  
  h1 {
    font-size: 40px;
    color: #fff;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
    margin-bottom: 10px;
  }
  
  p {
    font-size: 20px;
    color: #fff;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  }
}

.wrapper {
  display: flex;
  gap: 50px;

  .btn {
    width: 150px;
    height: 150px;
    background: white;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    font-weight: bold;
    transition: transform 0.5s;

    &:hover {
      box-shadow: 0 0 5px 3px rgba(0, 0, 0, 0.12);
      transform: translateY(-10px);
    }
  }
}

/* 用户信息卡片样式 */
.user-card {
  padding: 15px;
  
  .avatar-box {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
    
    .avatar-img {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      border: 3px solid #094fd2;
      object-fit: cover;
    }
    
    .avatar-placeholder {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      border: 3px solid #094fd2;
      background-color: #e0e0e0;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #094fd2;
    }
  }
  
  .user-name {
    text-align: center;
    margin-bottom: 20px;
    
    h3 {
      font-size: 22px;
      color: #333;
      margin: 0 0 10px 0;
    }
    
    p {
      color: #666;
      margin: 0;
      font-size: 14px;
      line-height: 1.4;
    }
    
    .bio-empty {
      color: #999;
      font-style: italic;
    }
  }
  
  .info-item {
    margin-bottom: 15px;
    display: flex;
    flex-direction: column;
    border-bottom: 1px solid #eee;
    padding-bottom: 10px;
    
    .label {
      font-weight: bold;
      color: #666;
      margin-bottom: 5px;
    }
    
    .value {
      color: #333;
      
      a {
        color: #094fd2;
        text-decoration: none;
        
        &:hover {
          text-decoration: underline;
        }
      }
    }
  }
}

.loading-box {
  padding: 20px;
}
</style>
