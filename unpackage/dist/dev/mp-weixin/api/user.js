"use strict";
const common_vendor = require("../common/vendor.js");
const utils_request = require("../utils/request.js");
const baseURL = "/user";
const getUserInfo = (forceRefresh = false) => {
  const cachedUserInfo = common_vendor.index.getStorageSync("userInfo");
  if (cachedUserInfo && !forceRefresh) {
    return Promise.resolve(cachedUserInfo);
  }
  return utils_request.request({
    url: baseURL + "/getUserInfo",
    method: "GET"
  }).then((response) => {
    if (response && response.data) {
      common_vendor.index.setStorageSync("userInfo", response.data);
      return response.data;
    } else {
      throw new Error("获取用户信息失败");
    }
  }).catch((error) => {
    common_vendor.index.__f__("error", "at api/user.js:30", "获取用户信息失败:", error);
    if (cachedUserInfo) {
      return cachedUserInfo;
    }
    throw error;
  });
};
exports.getUserInfo = getUserInfo;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/user.js.map
