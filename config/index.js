// 环境配置
const env = {
  dev: {
    baseUrl: 'http://10.175.98.21:8080/wxUser'
  },
  prod: {
    baseUrl: 'https://10.175.98.21:38350/wxUser'
  }
}

// 当前环境
const currentEnv = 'dev'

// 导出配置
export default {
  baseUrl: env[currentEnv].baseUrl
} 