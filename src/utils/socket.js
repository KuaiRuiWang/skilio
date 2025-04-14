import MessageType from '@/constants/message-type';
import { ACCESS_TOKEN } from '@/constants/key';

let socket = null;
const event = new Map();
export default {
  open,
  close,
  send,
  addEventHandler,
  removeEventHandler,
};

let socketIntervalId = 0;

function open() {
  return new Promise((resolve, reject) => {
    if (socket) {
      resolve();
      return;
    }
    const host = location.host;
    const href = location.href;
    const baseUrl = `${/^https:\/\//.test(href) ? 'wss://' : 'ws://'}${host}`;
    let url = `${baseUrl}/api/websocket/meeting`;
    socket = new WebSocket(url);
    socket.onopen = () => {
      // socketIntervalId = setInterval(() => {
      //   if (socket && socket.readyState === WebSocket.OPEN) {
      //     const data = {
      //       code: MessageType.PING,
      //     };
      //     socket.send(JSON.stringify(data));
      //   } else {
      //     clearInterval(socketIntervalId);
      //   }
      // }, 1000 * 10);
      resolve();
    };
    socket.onmessage = (e) => {
      const res = e.data;
      if (res) {
        const { code, errcode, msg, data } = JSON.parse(res);
        handleResult(code, data);
        if (code === MessageType.CONNECT_SUCCESS) {
          // 连接成功
          console.log('连接成功');
          socket.uuid = data;
        }
      }
    };
    socket.onerror = (e) => {
      console.error(e);
    };
    socket.onclose = (e) => {
      clearInterval(socketIntervalId);
      socket = null;
      console.error(e);
      const reason = e.reason;
      if (['ticket invalid'].includes(reason)) {
        // 校验未通过
        console.error('无效的ticket');
        $storage.remove(ACCESS_TOKEN);
        $message.error('断开连接');
        setTimeout(() => {
          // 退回到首页
          location.replace('/');
        }, 1000);
      } else {
        // 触发重连
      }
    };
  });
}

function handleResult(code, result) {
  const fn = event.get(code);
  if (typeof fn === 'function') {
    fn(result);
  }
}

function send(code, data) {
  socket.send(JSON.stringify({ code, data }));
}

function close() {
  socket?.close();
}

function addEventHandler(key, callback) {
  event.set(key, callback);
}

function removeEventHandler(key) {
  event.delete(key);
}
