// utils/promisify.js
export function promisify(api, options = {}) {
  return new Promise((resolve, reject) => {
    const mergedOptions = { 
      ...options,
      success: resolve,
      fail: reject
    };
    
    api(mergedOptions);
  });
}