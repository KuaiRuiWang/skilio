"use strict";
const common_vendor = require("../common/vendor.js");
const config_index = require("../config/index.js");
const BASE_URL = config_index.config.baseUrl.replace("/wxUser", "");
function getAIMessage(data) {
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: `${BASE_URL}/ai/getMessage`,
      method: "POST",
      data: {
        userInput: data.userInput,
        model: data.model || "qwen-plus"
        // 默认使用qwen-plus模型
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data.data);
        } else {
          reject(new Error(res.data.message || "请求失败"));
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}
exports.getAIMessage = getAIMessage;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/ai.js.map
