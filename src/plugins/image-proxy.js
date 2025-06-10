/**
 * 全局图片代理插件
 * 自动处理所有图片标签，将HTTP图片请求转换为通过代理服务
 */

const IMAGE_SERVER_URL = 'http://8.134.185.186:10000';
const PROXY_PATH = '/avatar-proxy';

// 检查是否为本地资源路径（不需要代理）
function isLocalAsset(url) {
  // 检查是否为@assets或/assets开头的路径
  return url.includes('/assets/') || url.includes('@/assets/') || url.startsWith('data:') || url.startsWith('blob:');
}

// 转换图片URL为代理URL
function getProxyUrl(url) {
  if (!url) return '';
  
  // 如果是本地资源，不进行代理
  if (isLocalAsset(url)) {
    return url;
  }
  
  // 如果是指定服务器的完整URL，替换为代理路径
  if (url.startsWith(IMAGE_SERVER_URL)) {
    return url.replace(IMAGE_SERVER_URL, PROXY_PATH);
  }
  
  // 如果是相对路径，直接添加代理前缀
  if (url.startsWith('/') && !url.startsWith(PROXY_PATH) && !url.startsWith('/api')) {
    return `${PROXY_PATH}${url}`;
  }
  
  return url;
}

// 创建图片代理指令
const imgProxy = {
  mounted(el, binding) {
    // 如果元素是img标签
    if (el.tagName.toLowerCase() === 'img') {
      // 保存原始src
      const originalSrc = el.getAttribute('src');
      
      // 只处理非空且不是本地资源的src
      if (originalSrc && !isLocalAsset(originalSrc)) {
        // 设置代理后的URL
        el.setAttribute('src', getProxyUrl(originalSrc));
      }
      
      // 监听错误事件，确保图片加载失败时有备用方案
      el.addEventListener('error', () => {
        console.warn(`图片加载失败: ${originalSrc}`);
        // 可以在这里设置默认图片
        // el.setAttribute('src', '/path/to/default-image.png');
      });
    }
  },
  updated(el, binding) {
    // 当绑定值更新时也应用代理
    if (el.tagName.toLowerCase() === 'img') {
      const currentSrc = el.getAttribute('src');
      
      // 避免重复处理已经代理的URL和本地资源
      if (currentSrc && !currentSrc.startsWith(PROXY_PATH) && !isLocalAsset(currentSrc)) {
        el.setAttribute('src', getProxyUrl(currentSrc));
      }
    }
  }
};

// 对图片使用MutationObserver以捕获动态添加的图片
function setupImageObserver() {
  if (typeof window !== 'undefined' && window.MutationObserver) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        // 处理新添加的节点
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            // 检查是否是元素节点
            if (node.nodeType === 1) {
              // 如果是img标签
              if (node.tagName && node.tagName.toLowerCase() === 'img') {
                const src = node.getAttribute('src');
                if (src && !isLocalAsset(src)) {
                  node.setAttribute('src', getProxyUrl(src));
                }
              }
              
              // 查找节点内部的所有img标签
              const images = node.querySelectorAll('img');
              if (images.length > 0) {
                images.forEach((img) => {
                  const src = img.getAttribute('src');
                  if (src && !isLocalAsset(src)) {
                    img.setAttribute('src', getProxyUrl(src));
                  }
                });
              }
            }
          });
        }
      });
    });
    
    // 开始观察document.body的变化
    observer.observe(document.body, { 
      childList: true, 
      subtree: true 
    });
    
    return observer;
  }
  return null;
}

// 注册全局指令和观察者
export function setup(app) {
  // 注册全局指令
  app.directive('img-proxy', imgProxy);
  
  // 当DOM准备好时启动观察者
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
      setupImageObserver();
    });
  }
} 