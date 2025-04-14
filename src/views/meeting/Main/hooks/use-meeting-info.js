/**
 *
 * @Description: use-time
 * @Author: Mr.Li
 * @E-mail:
 * @Date: 10/27/2024 14:30
 */
import dayjs from 'dayjs';

export function useMeetingInfo() {
  const time = ref('');
  const route = useRoute();
  const { meetingId: id } = route.query;
  const meetingId = ref('');
  const meetingUrl = location.href;
  if (id && !id.includes('-')) {
    const a = id.substring(0, 3);
    const b = id.substring(3, 6);
    const c = id.substring(6);
    meetingId.value = `${a}-${b}-${c}`;
  } else {
    meetingId.value = id;
  }

  function initTime() {
    time.value = dayjs().format('HH:mm:ss');
    setInterval(() => {
      time.value = dayjs().format('HH:mm:ss');
    }, 1000);
  }

  initTime();
  return {
    time,
    meetingId,
    meetingUrl,
  };
}
