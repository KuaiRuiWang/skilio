import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')  // 设置@指向src目录
    }
  },
  server: {
    host: '0.0.0.0',
    port: 3000,  // 设置开发服务器端口
    open: true,  // 自动打开浏览器
    watch: {
      usePolling: true
    },
    proxy: {
      '/api': {
        target: 'http://localhost:8080',  // 后端服务器地址
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        ws: true,  // 支持websocket
        secure: false,  // 如果是https接口，需要配置这个参数
        configure: (proxy, options) => {
          // 代理请求事件
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log('代理请求:', req.method, req.url)
          })
          proxy.on('proxyRes', (proxyRes, req, res) => {
            console.log('代理响应:', proxyRes.statusCode, req.url)
          })
          proxy.on('error', (err, req, res) => {
            console.error('代理错误:', err)
          })
        }
      }
    }
  }
})
