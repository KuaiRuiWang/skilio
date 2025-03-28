"use strict";
const common_vendor = require("../common/vendor.js");
const config_index = require("../config/index.js");
const request = (options) => {
  const token = common_vendor.index.getStorageSync("token");
  const header = {
    "wx_token": token,
    "Content-Type": "application/json",
    // 根据实际情况调整 Content-Type
    ...options.header
    // 允许外部传入自定义 header
  };
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: config_index.config.baseUrl + options.url,
      // 拼接完整请求地址
      method: options.method || "GET",
      // 默认 GET 请求
      data: options.data || {},
      // 请求参数
      header,
      // 请求头
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(res);
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
};
exports.request = request;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/request.js.map
