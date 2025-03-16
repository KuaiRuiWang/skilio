"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "launch",
  setup(__props) {
    const token = common_vendor.index.getStorageSync("token");
    if (token && token.trim() !== "") {
      common_vendor.index.switchTab({ url: "/pages/home/home" });
    }
    const handleLogin = () => {
      common_vendor.index.login({
        provider: "weixin",
        onlyAuthorize: true,
        success: function(event) {
          const { code } = event;
          common_vendor.index.request({
            url: getApp().globalData.baseUrl + "/user/login",
            method: "POST",
            data: { code },
            success: async (res) => {
              var _a;
              const token2 = (_a = res.data.data) == null ? void 0 : _a.token;
              if (token2) {
                common_vendor.index.setStorageSync("token", token2);
                common_vendor.index.switchTab({ url: "/pages/home/home" });
              }
            }
          });
        }
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_assets._imports_0,
        b: common_assets._imports_1,
        c: common_assets._imports_2,
        d: common_assets._imports_3,
        e: common_vendor.o(handleLogin)
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/launch/launch.js.map
