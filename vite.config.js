import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import AutoImport from 'unplugin-auto-import/vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import viteCompression from 'vite-plugin-compression';

export default defineConfig(({ command, mode, ssrBuild }) => {
  if (command === 'serve') {
    console.log('is serve');
  } else {
    console.log('is build');
  }
  return {
    base: '/',
    resolve: {
      extensions: ['.js', '.vue', '.json'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    build: {
      outDir: 'dist',
    },
    plugins: [
      vue(),
      AutoImport({
        // 自动导入配置开启eslintrc，避免变量未定义报错
        eslintrc: {
          enabled: true,
        },
        imports: ['vue', 'vue-router'],
        dts: true,
      }),
      createSvgIconsPlugin({
        iconDirs: [path.resolve(__dirname, 'src/assets/icons')],
        symbolId: 'icon-[name]',
      }),
      viteCompression(),
    ],
    server: {
      open: true,
      port: 5173,
      host: '0.0.0.0',
      // 这里必要用ssl证书，https访问项目
      https: {
        key: fs.readFileSync('cert/server.key'),
        cert: fs.readFileSync('cert/server.pem'),
      },
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:9090',
          changeOrigin: true,
          ws: true, // 开启websocket代理
        },
        // Proxy for the specific image domain
        '^/image-proxy/(.*)': {
          target: 'http://8.134.185.186:10000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/image-proxy/, ''),
          secure: false
        }
      },
    },
    // 全局Scss变量
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "src/styles/define.scss";`,
        },
      },
    },
  };
});
