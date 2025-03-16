// utils/util.js
export function formatTime(timeStr) {
  if (!timeStr) return ''
  const date = new Date(timeStr)
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function pad(n) {
  return n < 10 ? '0' + n : n
}

// 可以添加其他工具函数
export default {
  formatTime
}