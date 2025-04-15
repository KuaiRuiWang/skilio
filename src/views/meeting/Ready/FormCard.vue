<!--
  @Description: FormCard
  @Author: Mr.Li
  @E-mail: 
  @Date: 10/27/2024 12:36
-->
<template>
  <div class="form-wrapper">
    <div class="item">
      <div class="title">请填写您的称呼</div>
      <el-input v-model="form.name" maxlength="20" show-word-limit size="large"></el-input>
    </div>
    <div class="item">
      <div class="title">请选择您喜欢的头像</div>
      <div class="img-wrapper">
        <div class="avatar" v-for="(item, index) in avatarList" @click="handleAvatar(index)">
          <img :src="item" alt="" />
          <div v-if="index === actAvatarIndex" class="icon">
            <Check style="width: 1em; height: 1em" />
          </div>
        </div>
      </div>
    </div>
    <div class="item btn-wrapper">
      <el-button class="btn" type="primary" size="large" :loading="joinLoading" @click="handleJoin">
        {{ joinLoading ? '等待中...' : '进入会议' }}
      </el-button>
    </div>
  </div>
</template>

<script setup>
import socket from '@/utils/socket';
import MessageType from '@/constants/message-type';
import { ACCESS_TOKEN, TICKET } from '@/constants/key';

const form = ref({
  name: '',
  avatar: '',
});
const joinLoading = ref(false);
const actAvatarIndex = ref(0);
const files = import.meta.glob('./assets/*.jpg', { eager: true });
const avatarList = Object.values(files).map((item) => item.default);
function handleAvatar(index) {
  actAvatarIndex.value = index;
}

const emit = defineEmits(['onJoin']);
const route = useRoute();

function handleJoin() {
  const { name } = form.value;
  const _name = name.trim();
  if (!_name) {
    $message.warning('请输入您的称呼');
    return;
  }
  const avatar = avatarList[actAvatarIndex.value];
  $storage.set('MEMBER_JOIN_INFO', { name, avatar });
  try {
    joinLoading.value = true;
    const meetingId = route.query.meetingId?.replace(/-/g, '');
    const t = $storage.get(TICKET);
    const token = $storage.get(ACCESS_TOKEN);
    const data = {
      meetingId,
      name,
      avatar,
      token,
    };
    // 判断是否是当前会议的密钥
    if (meetingId === t?.meetingId) {
      data.ticket = t?.ticket;
    }
    socket.send(MessageType.JOIN, data);
    setTimeout(() => {
      joinLoading.value = false;
    }, 10 * 1000);
  } catch (e) {
    joinLoading.value = false;
    $message.error('您已断开连接，请刷新页面');
  }
}

socket.addEventHandler(MessageType.JOIN_REJECT, function (result) {
  const { message } = result;
  $notify({
    title: '系统通知',
    type: 'warning',
    message,
  });
  joinLoading.value = false;
});

socket.addEventHandler(MessageType.JOIN_RESOLVE, function (result) {
  $notify({
    title: '系统通知',
    type: 'success',
    duration: 2.5 * 1000,
    message: '入会成功',
  });
  if (result.ticket) {
    $storage.set(TICKET, {
      meetingId: route.query.meetingId?.replace(/-/g, ''),
      ticket: result.ticket,
    });
  }
  joinLoading.value = false;
  emit('onJoin');
});

onUnmounted(() => {
  socket.removeEventHandler(MessageType.JOIN_RESOLVE);
});
</script>

<style scoped lang="scss">
.form-wrapper {
  width: 340px;
  height: 460px;
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: 8px;
  padding: 25px 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.item {
  margin-bottom: 10px;
}

.title {
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  padding: 0 0 12px;
  position: relative;
  margin-bottom: 5px;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 2px;
    background: #5468ff;
    border-radius: 2px;
  }
}

.img-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 0;
  padding: 5px 0;
  max-height: 230px;
  overflow-y: auto;
  margin: 0 -10px;
  padding: 5px 10px;

  .avatar {
    position: relative;
    margin: 2px;
    cursor: pointer;

    img {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      transition: all 0.2s ease;
      border: 2px solid transparent;
      
      &:hover {
        transform: scale(1.05);
        border-color: #5468ff;
      }
    }

    .icon {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 18px;
      height: 18px;
      background: #5468ff;
      color: white;
      font-size: 14px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}

.img-wrapper::-webkit-scrollbar {
  width: 4px;
}

.img-wrapper::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 2px;
}

.img-wrapper::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 2px;
}

.img-wrapper::-webkit-scrollbar-thumb:hover {
  background: #aaa;
}

.btn-wrapper {
  margin-top: auto;
  text-align: center;
  padding-top: 10px;

  .btn {
    width: 100%;
    height: 45px;
    font-size: 16px;
    font-weight: 600;
    border-radius: 8px;
    background: #5468ff;
    border: none;
    color: white;
    transition: all 0.2s ease;
    
    &:hover {
      background: #4353db;
      transform: translateY(-2px);
    }
    
    &:active {
      transform: translateY(0);
    }
  }
}

@media (max-width: 1200px) {
  .form-wrapper {
    width: 320px;
    padding: 20px 15px;
    height: 430px;
  }
}

@media (max-width: 1000px) {
  .form-wrapper {
    width: 520px;
    height: auto;
    min-height: 400px;
  }
  
  .avatar img {
    width: 48px;
    height: 48px;
  }
}

@media (max-width: 768px) {
  .form-wrapper {
    width: 100%;
    max-width: 500px;
  }
}

@media (max-width: 480px) {
  .title {
    font-size: 16px;
  }
  
  .avatar img {
    width: 45px;
    height: 45px;
  }
}
</style>
