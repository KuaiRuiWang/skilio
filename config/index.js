// 环境配置
const localHost='10.172.156.130:8080'
const env = {
  dev: {
    baseUrl: 'http://'+localHost,
    wsUrl: 'ws://'+localHost
  },
  prod: {
    baseUrl: localHost,
    wsUrl: 'ws://'+localHost
  }
}

// 当前环境
const currentEnv = 'dev'

// 导出配置
export default {
  baseUrl: env[currentEnv].baseUrl,
  wsUrl: env[currentEnv].wsUrl,
  localHost: localHost
} 