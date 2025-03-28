"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const config_index = require("./config/index.js");
if (!Math) {
  "./pages/launch/launch.js";
  "./pages/home/home.js";
  "./pages/my/my.js";
  "./pages/message/message.js";
  "./pages/chat/chat.js";
  "./pages/matching/matching.js";
  "./pages/release/release.js";
  "./pages/ai/ai.js";
  "./pages/leaderboard/leaderboard.js";
  "./pages/item/item.js";
  "./pages/profile/profile.js";
  "./pages/settings/settings.js";
  "./pages/achievements/achievements.js";
  "./pages/wallet/wallet.js";
  "./pages/search/search.js";
  "./pages/booking_transaction/booking_transaction.js";
}
const _sfc_main = {
  globalData: {
    baseUrl: config_index.config.baseUrl
  },
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:9", "App Launch");
    common_vendor.index.removeStorageSync("token");
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:14", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:17", "App Hide");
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
