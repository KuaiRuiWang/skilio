import type { StagewiseConfig } from '@stagewise/toolbar-vue'

/**
 * 检查是否为开发环境
 */
export const isDevelopment = import.meta.env.DEV

/**
 * Stagewise开发工具配置
 * 仅在开发环境中启用
 */
export const stagewiseConfig: StagewiseConfig = {
  plugins: [
    // 在这里可以添加自定义插件
  ],
  // 工具栏配置选项
  position: 'bottom-right', // 工具栏位置
  theme: 'light', // 主题：light 或 dark
  shortcuts: true, // 启用快捷键
  // 只在开发环境启用
  enabled: isDevelopment
} 