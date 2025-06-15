// API配置文件
interface ApiConfig {
  baseURL: string
  aiChatURL: string
}

// 根据环境变量或构建模式确定配置
const getApiConfig = (): ApiConfig => {
  // 开发环境 - 使用Vite代理
  if (import.meta.env.DEV) {
    return {
      baseURL: '/api',
      aiChatURL: '/ai-api'
    }
  }
  
  // 生产环境 - 可以通过环境变量配置
  return {
    baseURL: '/api',
    aiChatURL: import.meta.env.VITE_AI_CHAT_URL || '/ai-api'
  }
}

export const apiConfig = getApiConfig()

// 导出具体的API地址
export const AI_CHAT_BASE_URL = apiConfig.aiChatURL
export const API_BASE_URL = apiConfig.baseURL 