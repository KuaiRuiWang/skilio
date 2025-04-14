<!--
  @Description: index
  @Author: Mr.Li
  @E-mail: 
  @Date: 10/26/2024 13:11
-->
<template>
  <div class="container">
    <div class="content">
      <div class="self">
        <div class="user">
          <!--          <video v-if="hasVideoInput || hasScreenInput" ref="videoRef" autoplay></video>-->
          <div v-if="!hasVideoInput && !hasScreenInput" class="tip">{{ tip }}</div>
        </div>
      </div>
      <div class="side" :class="{ act: memberList.length }">
        <div class="member-item" @click="handleSwitch(-1)">
          <video
            v-if="hasVideoInput || hasScreenInput"
            ref="videoRef"
            autoplay
            :class="{ main: actIndex === -1 }"
            :style="selfVideoStyle"
          ></video>
          <div v-if="actIndex === -1 || (!hasVideoInput && !hasScreenInput)" class="avatar">
            <img :src="currentUser.avatar" alt="" />
          </div>
          <div class="bottom">
            <div class="name">{{ currentUser.name }}</div>
          </div>
        </div>
        <div class="member-item" v-for="(item, index) in memberList" :key="item.uuid" @click="handleSwitch(index)">
          <video
            v-show="item.videoFlag"
            :id="`im_${item.uuid}`"
            autoplay
            :class="{ main: actIndex === index }"
            :style="{ width: actIndex === index ? 'calc(calc(100% - 315px - 30px))' : '100%' }"
          ></video>
          <div v-if="!item.videoFlag || actIndex === index" class="avatar">
            <img :src="item.avatar" alt="" />
          </div>
          <div class="bottom">
            <MemberMicro :disabled="!item.audioFlag" :volume="item.volume" />
            <div class="name">{{ item.name }}</div>
          </div>
        </div>
      </div>
      <Message :list="messageList" />
    </div>
    <div class="footer">
      <div class="left">
        <div class="time">{{ time }}</div>
        <div class="code">
          <CopyText :text="meetingUrl">
            <span title="复制会议链接" @click="inviteRef.open()">{{ meetingId }}</span>
          </CopyText>
          <InviteDialog ref="inviteRef" />
        </div>
      </div>
      <div class="middle">
        <MicroButton :disabled="!hasAudioInput" :volume="volume" @close="handleCloseMicro" @open="handleOpenMicro" />
        <VideoButton :disabled="!hasVideoInput || hasScreenInput" @close="handleCloseVideo" @open="handleOpenVideo" />
        <ScreenButton :disabled="!hasScreenInput" @close="handleCloseScreen" @open="handleOpenScreen" />
        <EmojiButton @change="handleEmojiInput" />
        <div class="item hang-up" @click="hangup">
          <svg-icon name="icon-call-end" color="#fff"></svg-icon>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import MicroButton from './components/MicroButton.vue';
import VideoButton from './components/VideoButton.vue';
import ScreenButton from './components/ScreenButton.vue';
import EmojiButton from './components/EmojiButton.vue';
import { useMeetingInfo } from './hooks/use-meeting-info';
import { useDevice } from './hooks/use-device';
import socket from '@/utils/socket';
import MessageType from '@/constants/message-type';
import { getMeetingMembers } from '@/api';
import MemberMicro from './components/MemberMicro.vue';
import { TICKET } from '@/constants/key';
import { useMessage } from './hooks/use-message';
import { useEvent } from './hooks/use-event';
import Message from './components/Message.vue';
import CopyText from '@/components/copy-text/index.vue';
import InviteDialog from './components/InviteDialog.vue';

const emit = defineEmits('hangup');
const { time, meetingId, meetingUrl } = useMeetingInfo();
const memberList = ref([]);
const pcMap = new Map();
let baseStream = new MediaStream();
const inviteRef = ref();
const {
  initDevice,
  hasAudioInput,
  hasAudioOutput,
  hasVideoInput,
  hasScreenInput,
  tip,
  videoRef,
  volume,
  closeMicro,
  openMicro,
  closeVideo,
  openVideo,
  localStream,
  openScreen,
  closeScreen,
} = useDevice();
const { messageList, createDataChannel, handleEmojiInput } = useMessage({ memberList, pcMap });
useEvent({ pcMap, memberList, baseStream, createDataChannel, emit });
const currentUser = $storage.get('MEMBER_JOIN_INFO');
const actIndex = ref(-1);
const selfVideoStyle = computed(() => {
  if (actIndex.value === -1) {
    if (memberList.value.length) {
      return { width: `calc(100% - 315px - 30px)` };
    } else {
      return { width: `calc(100% - 30px)` };
    }
  } else {
    return { width: '100%' };
  }
});

function hangup() {
  socket.send(MessageType.HANGUP, {});
}

function handleSwitch(index) {
  if (index === -1) {
    actIndex.value = -1;
    return;
  }
  const item = memberList.value[index];
  if (item.videoFlag) {
    actIndex.value = index;
  }
}

async function init() {
  await initDevice();
  const { videoStream, audioStream } = localStream;
  audioStream?.getTracks().forEach((track) => baseStream.addTrack(track));
  videoStream?.getTracks().forEach((track) => baseStream.addTrack(track));
  // 获取群成员
  const id = meetingId.value.replace(/-/g, '');
  const res = await getMeetingMembers(id);
  const uuid = socket.uuid;
  const result = res.filter((v) => v.uuid !== uuid);
  result.forEach((v) => {
    v.videoFlag = false;
    v.animationId = null;
    v.volume = 0;
    v.audioFlag = false;
  });
  memberList.value = result;
  const joinForm = $storage.get('MEMBER_JOIN_INFO');
  if (joinForm) {
    const { name, avatar } = joinForm;
    const $meetingId = meetingId.value.replace(/-/g, '');
    const t = $storage.get(TICKET);
    const data = {
      meetingId: $meetingId,
      name,
      avatar,
    };
    if ($meetingId === t?.meetingId) {
      data.ticket = t?.ticket;
    }
    socket.send(MessageType.ENTER, data);
  }
}

init();

function handleCloseMicro() {
  closeMicro();
  const tracks = baseStream.getTracks();
  tracks.forEach((track) => {
    if (track.kind === 'audio') {
      baseStream.removeTrack(track);
    }
  });
  pcMap.forEach(({ pc, channel }) => {
    channel.send(JSON.stringify({ code: 'MICRO_CLOSED' }));
    const transceivers = pc.getTransceivers();
    const audioTransceiver = transceivers.find((item) => {
      return item.sender?.track?.kind === 'audio';
    });
    if (audioTransceiver) {
      const { sender, receiver } = audioTransceiver;
      pc.removeTrack(sender);
    }
  });
}

async function handleOpenMicro() {
  await openMicro();
  const { videoStream, audioStream } = localStream;
  const audioTracks = audioStream?.getTracks();
  if (Array.isArray(audioTracks) && audioTracks.length) {
    const audioTrack = audioTracks[0];
    baseStream.addTrack(audioTrack);
    pcMap.forEach(({ pc, channel }, fromId) => {
      const transceivers = pc.getTransceivers();
      const audioTransceiver = transceivers.find((item) => {
        return item.sender.track?.kind === 'audio';
      });
      if (audioTransceiver) {
        const { sender, receiver } = audioTransceiver;
        sender?.replaceTrack(audioTrack);
      } else {
        pc.addTrack(audioTrack, baseStream);
      }
    });
  }
}

function handleCloseVideo() {
  closeVideo();
  const tracks = baseStream.getTracks();
  tracks.forEach((track) => {
    if (track.kind === 'video') {
      baseStream.removeTrack(track);
    }
  });
  pcMap.forEach(({ pc, channel }) => {
    channel.send(JSON.stringify({ code: 'VIDEO_CLOSED' }));
    const transceivers = pc.getTransceivers();
    const videoTransceiver = transceivers.find((item) => {
      return item.sender?.track?.kind === 'video';
    });
    if (videoTransceiver) {
      const { sender, receiver } = videoTransceiver;
      pc.removeTrack(sender);
    }
  });
}

async function handleOpenVideo() {
  if (hasScreenInput.value) {
    return;
  }
  await openVideo();
  const { videoStream, audioStream } = localStream;
  changeVideoStream(videoStream);
}

function changeVideoStream(videoStream) {
  const videoTracks = videoStream?.getTracks();
  if (Array.isArray(videoTracks) && videoTracks.length) {
    const videoTrack = videoTracks[0];
    baseStream.addTrack(videoTrack);
    pcMap.forEach(({ pc, channel }, fromId) => {
      const transceivers = pc.getTransceivers();
      const videoTransceiver = transceivers.find((item) => {
        return item.sender.track?.kind === 'video';
      });
      if (videoTransceiver) {
        const { sender, receiver } = videoTransceiver;
        sender?.replaceTrack(videoTrack);
      } else {
        pc.addTrack(videoTrack, baseStream);
      }
    });
  }
}

async function handleOpenScreen() {
  await openScreen();
  const { videoStream, screenStream, audioStream } = localStream;
  // 移除之前的video track
  const tracks = baseStream.getTracks();
  tracks.forEach((track) => {
    if (track.kind === 'video') {
      track.stop();
      baseStream.removeTrack(track);
    }
  });
  changeVideoStream(screenStream);
}

function handleCloseScreen() {
  closeScreen();
  const tracks = baseStream.getTracks();
  tracks.forEach((track) => {
    if (track.kind === 'video') {
      baseStream.removeTrack(track);
    }
  });
  pcMap.forEach(({ pc, channel }) => {
    channel.send(JSON.stringify({ code: 'VIDEO_CLOSED' }));
    const transceivers = pc.getTransceivers();
    const videoTransceiver = transceivers[0];
    const { sender, receiver } = videoTransceiver;
    pc.removeTrack(sender);
  });
}
</script>

<style scoped lang="scss">
@import 'index';
</style>
