import socket from '@/utils/socket';
import MessageType from '@/constants/message-type';
import JoinMessage from '../components/JoinMessage.vue';
import { TICKET } from '@/constants/key';

/**
 * @Author: Mr.Li
 * @Date: 11/4/2024 15:47
 * @Description: use-event
 */
export function useEvent({ pcMap, memberList, baseStream, createDataChannel, emit }) {
  /**
   * 创建对等连接
   * @param fromId
   * @returns {RTCPeerConnection}
   */
  function createRTCPeerConnection({ fromId }) {
    const pc = new RTCPeerConnection();
    const channel = createDataChannel({ fromId, pc });
    const item = { pc, channel, makingOffer: false };
    pcMap.set(fromId, item);
    pc.onnegotiationneeded = async (e) => {
      try {
        item.makingOffer = true;
        await pc.setLocalDescription();
        const description = pc.localDescription;
        const data = {
          targetId: fromId,
          description,
        };
        socket.send(MessageType.OFFER, data);
      } catch (error) {
        console.error(error);
      } finally {
        item.makingOffer = false;
      }
    };
    const tracks = baseStream?.getTracks();
    if (Array.isArray(tracks) && tracks.length) {
      tracks.forEach((track) => pc.addTrack(track, baseStream));
    }
    // 当新的轨道添加到连接中的 RTCRtpReceiver 实例时触发。这里要放到发送offer之前，不然会导致事件触发后监听不到
    pc.ontrack = (e) => {
      const item = memberList.value.find((v) => v.uuid === fromId);
      if (e.track.kind === 'audio') {
        item.audioFlag = true;
        const audioContext = new window.AudioContext();
        const mediaStreamSource = audioContext.createMediaStreamSource(e.streams[0]);
        const analyser = audioContext.createAnalyser();
        mediaStreamSource.connect(analyser);
        analyser.fftSize = 1024;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        if (item.animationId) {
          cancelAnimationFrame(item.animationId);
        }

        function set() {
          analyser.getByteFrequencyData(dataArray);
          let value = 0;
          for (let i = 0; i < bufferLength; i++) {
            value += dataArray[i];
          }
          // 计算平均音量
          value = (value / bufferLength) * 2;
          // volume.value = value + Math.pow(value * 0.05 + 0.03, -1);
          item.volume = value > 100 ? 100 : value;
          item.animationId = requestAnimationFrame(set);
        }

        set();
      }
      if (e.track.kind === 'video') {
        item.videoFlag = true;
      }
      const remoteVideo = document.querySelector(`#im_${fromId}`);
      if (remoteVideo) {
        remoteVideo.srcObject = e.streams[0];
      }
    };
    pc.onicecandidate = (e) => {
      if (e.candidate) {
        const data = {
          targetId: fromId,
          candidate: e.candidate,
        };
        socket.send(MessageType.CANDIDATE, data);
      }
    };
    return pc;
  }

  /**
   * 入会失败
   */
  socket.addEventHandler(MessageType.JOIN_REJECT, function (result) {
    const { message } = result;
    $notify({
      title: '提示',
      message,
      type: 'warning',
    });
  });

  /**
   * 监听成员进入会议
   */
  socket.addEventHandler(MessageType.ENTER, async function (result) {
    const { avatar, fromId, name, meetingId } = result;
    // 追加一个成员
    memberList.value.push({ uuid: fromId, avatar, name, videoFlag: false });
    const pc = createRTCPeerConnection({ fromId });
  });

  /**
   * 接收OFFER
   */
  socket.addEventHandler(MessageType.OFFER, async (result) => {
    const { fromId, description } = result;
    const item = pcMap.get(fromId);
    let pc;
    if (item) {
      pc = item.pc;
      const ignoreOffer = item.makingOffer || pc.signalingState !== 'stable';
      if (ignoreOffer) {
        return;
      }
      await pc.setRemoteDescription(description);
    } else {
      pc = createRTCPeerConnection({ fromId });
      await pc.setRemoteDescription(description);
    }
    await pc.setLocalDescription();
    const data = {
      targetId: fromId,
      description: pc.localDescription,
    };
    socket.send(MessageType.ANSWER, data);
  });

  /**
   * 接收ANSWER
   */
  socket.addEventHandler(MessageType.ANSWER, async (result) => {
    const { fromId, description } = result;
    const { pc } = pcMap.get(fromId);
    await pc.setRemoteDescription(description);
  });

  /**
   * 接收CANDIDATE
   */
  socket.addEventHandler(MessageType.CANDIDATE, async (result) => {
    if (result) {
      const { fromId, candidate } = result;
      const { pc } = pcMap.get(fromId);
      await pc.addIceCandidate(candidate);
    }
  });

  /**
   * 监听成员挂断
   */
  socket.addEventHandler(MessageType.HANGUP, function (result) {
    const { fromId } = result;
    // 关闭连接
    const { pc, channel } = pcMap.get(fromId);
    pc?.close();
    pcMap.delete(fromId);
    const index = memberList.value.findIndex((v) => v.uuid === fromId);
    if (index !== -1) {
      const item = memberList.value[index];
      if (item.animationId) {
        cancelAnimationFrame(item.animationId);
      }
      memberList.value.splice(index, 1);
    }
  });

  /**
   * 挂断成功
   */
  socket.addEventHandler(MessageType.HANGUP_SUCCESS, function () {
    pcMap.forEach((item, key) => {
      const { pc, channel } = item;
      pc.close();
    });
    pcMap.clear();
    $storage.remove(TICKET);
    emit('hangup');
  });

  /**
   * 入会申请消息
   */
  socket.addEventHandler(MessageType.JOIN_CONFIRM, function (result) {
    const { fromAvatar, fromId, fromName, meetingId } = result;
    const vnode = h(JoinMessage, {
      name: fromName,
      avatar: fromAvatar,
      onSuccess: joinResolve,
      onCancel: joinReject,
    });
    let flag = null;
    const notify = $notify({
      title: '系统通知',
      dangerouslyUseHTMLString: true,
      message: vnode,
      position: 'bottom-right',
      duration: 10 * 1000,
      onClose,
    });

    function onClose() {
      // 用户关闭弹窗表示拒绝
      if (flag === null) {
        socket.send(MessageType.JOIN_REJECT, {
          targetId: fromId,
          meetingId,
        });
      }
    }

    function joinResolve() {
      flag = 'resolve';
      socket.send(MessageType.JOIN_RESOLVE, {
        targetId: fromId,
        meetingId,
      });
      notify.close();
    }

    function joinReject() {
      flag = 'reject';
      socket.send(MessageType.JOIN_REJECT, {
        targetId: fromId,
        meetingId,
      });
      notify.close();
    }
  });

  onUnmounted(() => {
    const events = [
      MessageType.ENTER,
      MessageType.JOIN_CONFIRM,
      MessageType.HANGUP,
      MessageType.HANGUP_SUCCESS,
      MessageType.OFFER,
      MessageType.CANDIDATE,
      MessageType.ANSWER,
    ];
    events.forEach((e) => {
      socket.removeEventHandler(e);
    });
  });
}
