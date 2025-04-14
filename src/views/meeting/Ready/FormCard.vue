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
  width: 350px;
  height: 450px;
}

.item {
  margin-bottom: 10px;
}

.title {
  text-align: center;
  font-size: 20px;
  font-weight: bold;
  color: #333;
  padding: 10px;
}

.img-wrapper {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 0;

  .avatar {
    position: relative;

    img {
      width: 63px;
      height: 63px;
      border-radius: 50%;
    }

    .icon {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 20px;
      height: 20px;
      background-color: $--success-color;
      color: white;
      font-size: 16px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}

.btn-wrapper {
  margin-top: 30px;
  text-align: center;

  .btn {
    width: 100%;
  }
}
</style>
