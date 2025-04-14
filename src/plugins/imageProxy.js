/**
 * Image proxy plugin to convert HTTP image URLs to HTTPS
 */

import request from '@/utils/request';

// Reuse the proxyHttpImages function from request module
export const proxyHttpImages = request.proxyHttpImages;

// Vue directive to handle image src attribute
export function createImageProxyDirective() {
  return {
    mounted(el, binding) {
      // For img elements
      if (el.tagName === 'IMG') {
        const originalSrc = el.getAttribute('src');
        if (originalSrc) {
          el.setAttribute('src', proxyHttpImages(originalSrc));
        }
      }
      // For elements with background-image
      else {
        const style = window.getComputedStyle(el);
        const backgroundImage = style.backgroundImage;
        if (backgroundImage && backgroundImage !== 'none') {
          const urlMatch = backgroundImage.match(/url\(['"]?(.*?)['"]?\)/);
          if (urlMatch && urlMatch[1]) {
            const originalUrl = urlMatch[1];
            const newUrl = proxyHttpImages(originalUrl);
            if (originalUrl !== newUrl) {
              el.style.backgroundImage = `url('${newUrl}')`;
            }
          }
        }
      }
    }
  };
}

// Create global mixin
export function createGlobalMixin() {
  return {
    methods: {
      $proxyImage: proxyHttpImages
    }
  };
}

// Setup function for the plugin
export function setup(app) {
  // Register global directive
  app.directive('img-proxy', createImageProxyDirective());
  
  // Add global mixin
  app.mixin(createGlobalMixin());
  
  // Create global property for image proxy
  app.config.globalProperties.$proxyImage = proxyHttpImages;
} 