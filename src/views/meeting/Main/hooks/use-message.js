/**
 * @Author: Mr.Li
 * @Date: 11/4/2024 15:39
 * @Description: use-message
 */
export function useMessage({ memberList, pcMap }) {
  const messageList = ref([]);

  /**
   * 创建数据传输通道
   * @param pc
   * @param fromId
   * @returns {RTCDataChannel}
   */
  function createDataChannel({ pc, fromId }) {
    const channel = pc.createDataChannel('chat', { negotiated: true, id: 0 });
    channel.onmessage = function (event) {
      const data = JSON.parse(event.data);
      const item = memberList.value.find((v) => v.uuid === fromId);
      if (data.code === 'VIDEO_OPENED') {
        const remoteVideo = document.querySelector(`#im_${fromId}`);
        const tracks = remoteVideo.srcObject.getTracks();
        const videoTrack = tracks.find((v) => v.kind === 'video');
        videoTrack.enabled = true;
        item.videoFlag = true;
      } else if (data.code === 'VIDEO_CLOSED') {
        const remoteVideo = document.querySelector(`#im_${fromId}`);
        const tracks = remoteVideo.srcObject.getTracks();
        const videoTrack = tracks.find((v) => v.kind === 'video');
        videoTrack.enabled = false;
        videoTrack.stop();
        item.videoFlag = false;
      } else if (data.code === 'MICRO_OPENED') {
        const remoteVideo = document.querySelector(`#im_${fromId}`);
        const tracks = remoteVideo.srcObject.getTracks();
        const audioTrack = tracks.find((v) => v.kind === 'audio');
        audioTrack.enabled = true;
        item.audioFlag = true;
      } else if (data.code === 'MICRO_CLOSED') {
        const remoteVideo = document.querySelector(`#im_${fromId}`);
        const tracks = remoteVideo.srcObject.getTracks();
        const audioTrack = tracks.find((v) => v.kind === 'audio');
        audioTrack.enabled = false;
        item.audioFlag = false;
      } else if (data.code === 'TEXT') {
        messageList.value.push({
          id: `im_${Math.ceil(Math.random() * 10000000)}`,
          name: item.name,
          content: data.content,
        });
        if (messageList.value.length > 10) {
          messageList.value.splice(0, 1);
        }
      }
    };
    return channel;
  }

  async function handleEmojiInput(emoji) {
    messageList.value.push({
      id: `im_${Math.ceil(Math.random() * 10000000)}`,
      name: '你',
      content: emoji,
    });
    if (messageList.value.length > 10) {
      messageList.value.splice(0, 1);
    }
    pcMap.forEach((item, key) => {
      const { pc, channel } = item;
      channel.send(JSON.stringify({ code: 'TEXT', content: emoji }));
    });
  }

  return { createDataChannel, handleEmojiInput, messageList };
}
