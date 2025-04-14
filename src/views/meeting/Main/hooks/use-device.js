/**
 *
 * @Description: use-device
 * @Author: Mr.Li
 * @E-mail:
 * @Date: 10/27/2024 14:21
 */
import { getDeviceStatus } from '@/utils/global';

export function useDevice() {
  const hasAudioInput = ref(true);
  const hasAudioOutput = ref(true);
  const hasVideoInput = ref(true);
  const hasScreenInput = ref(false);
  const tip = ref('');
  const videoRef = ref();
  const localStream = {
    videoStream: null,
    audioStream: null,
    screenStream: null,
  };
  let animationId = 0;
  const volume = ref(0);

  onUnmounted(() => {
    cancelAnimationFrame(animationId);
    localStream.audioStream?.getTracks().forEach((track) => track.stop());
    localStream.videoStream?.getTracks().forEach((track) => track.stop());
    localStream.audioStream = null;
    localStream.videoStream = null;
  });

  async function initDevice() {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const audioinput = devices.find((item) => item.kind === 'audioinput');
    const audiooutput = devices.find((item) => item.kind === 'audiooutput');
    const videoinput = devices.find((item) => item.kind === 'videoinput');
    const status = getDeviceStatus();
    // 如果设备已经授权，可以拿到设备的deviceId
    hasAudioInput.value = !!audioinput?.deviceId && status.audioinput;
    hasAudioOutput.value = !!audiooutput?.deviceId && status.audiooutput;
    hasVideoInput.value = !!videoinput?.deviceId && status.videoinput;
    if (hasVideoInput.value) {
      try {
        tip.value = '摄像头正在启动';
        localStream.videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoRef.value.srcObject = localStream.videoStream;
      } catch (e) {
        hasVideoInput.value = false;
        if (e.message === 'Device in use') {
          tip.value = '摄像头被占用';
        }
      }
    } else {
      tip.value = '摄像头处于关闭状态';
    }
    if (hasAudioInput.value) {
      localStream.audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      watchMicro(localStream.audioStream);
    }
  }

  function closeMicro() {
    hasAudioInput.value = false;
    localStream.audioStream?.getTracks().forEach((track) => track.stop());
    localStream.audioStream = null;
    cancelAnimationFrame(animationId);
  }

  async function openMicro() {
    try {
      localStream.audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log('麦克风权限已授予。');
      hasAudioInput.value = true;
      // 检测麦克风音量
      watchMicro(localStream.audioStream);
    } catch (error) {
      console.error(error);
      let message;
      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        message = '用户拒绝授予麦克风权限';
      } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        message = '没有找到音频输入设备。';
      } else {
        console.error('获取麦克风权限时发生其他错误：', error);
        message = '未知的异常！';
      }
      $notify({
        title: '提示',
        message,
        type: 'warning',
      });
      throw new Error(message);
    }
  }

  function watchMicro(stream) {
    const audioContext = new window.AudioContext();
    // 将麦克风的声音输入这个对象
    const mediaStreamSource = audioContext.createMediaStreamSource(stream);
    // 创建分析节点
    const analyser = audioContext.createAnalyser();
    // 连接节点
    mediaStreamSource.connect(analyser);
    analyser.fftSize = 1024;
    // 可以实时听到麦克风采集的声音
    // analyserNode.connect(audioContext.destination)
    const bufferLength = analyser.frequencyBinCount;
    // 获取音量数据
    const dataArray = new Uint8Array(bufferLength);

    function set() {
      analyser.getByteFrequencyData(dataArray);
      let value = 0;
      for (let i = 0; i < bufferLength; i++) {
        value += dataArray[i];
      }
      // 计算平均音量
      value = (value / bufferLength) * 2;
      // volume.value = value + Math.pow(value * 0.05 + 0.03, -1);
      volume.value = value > 100 ? 100 : value;
      animationId = requestAnimationFrame(set);
    }

    set();
  }

  function closeVideo() {
    tip.value = '摄像头处于关闭状态';
    hasVideoInput.value = false;
    localStream.videoStream?.getTracks().forEach((track) => track.stop());
    localStream.videoStream = null;
  }

  async function openVideo() {
    try {
      tip.value = '摄像头正在启动';
      localStream.videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
      console.log('摄像头权限已授予。');
      hasVideoInput.value = true;
      await nextTick();
      videoRef.value.srcObject = localStream.videoStream;
    } catch (error) {
      let message;
      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        message = '用户拒绝授予摄像头权限';
        tip.value = '用户拒绝授予摄像头权限';
      } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        message = '没有找到视频输入设备。';
        tip.value = '没有找到视频输入设备';
      } else if (error.message === 'Device in use') {
        tip.value = '摄像头被占用';
        message = '摄像头被占用';
      } else {
        console.error('获取摄像头权限时发生其他错误：', error);
        message = '启动失败！';
        tip.value = '启动失败';
      }
      $notify({
        title: '提示',
        message,
        type: 'warning',
      });
      throw new Error(message);
    }
  }

  async function openScreen() {
    // tip.value = '正在启动';
    localStream.screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    hasScreenInput.value = true;
    await nextTick();
    videoRef.value.srcObject = localStream.screenStream;
    if (localStream.videoStream) {
      localStream.videoStream?.getTracks().forEach((track) => track.stop());
      localStream.videoStream = null;
    }
  }

  function closeScreen() {
    tip.value = '摄像头处于关闭状态';
    hasScreenInput.value = false;
    hasVideoInput.value = false;
    localStream.screenStream?.getTracks().forEach((track) => track.stop());
    localStream.screenStream = null;
  }

  return {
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
  };
}
