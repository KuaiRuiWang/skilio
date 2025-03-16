"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/launch/launch.js";
  "./pages/home/home.js";
  "./pages/my/my.js";
  "./pages/message/message.js";
}
const _sfc_main = {
  globalData: {
    baseUrl: "http://localhost:8080/wxUser"
  },
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:7", "App Launch");
    common_vendor.index.removeStorageSync("token");
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:12", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:15", "App Hide");
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
