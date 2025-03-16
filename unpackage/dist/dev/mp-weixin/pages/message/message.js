"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_list_chat2 = common_vendor.resolveComponent("uni-list-chat");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  (_easycom_uni_list_chat2 + _easycom_uni_icons2 + _easycom_uni_list2)();
}
const _easycom_uni_list_chat = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-list-chat/uni-list-chat.js";
const _easycom_uni_icons = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-icons/uni-icons.js";
const _easycom_uni_list = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-list/uni-list.js";
if (!Math) {
  (_easycom_uni_list_chat + _easycom_uni_icons + _easycom_uni_list)();
}
const _sfc_main = {
  __name: "message",
  setup(__props) {
    const avatarList = common_vendor.ref([{
      url: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png"
    }, {
      url: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png"
    }, {
      url: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png"
    }]);
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          ["avatar-circle"]: true,
          title: "uni-app",
          avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
          note: "您收到一条新的消息",
          time: "2020-02-02 20:20"
        }),
        b: common_vendor.p({
          title: "uni-app",
          avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
          note: "您收到一条新的消息",
          time: "2020-02-02 20:20",
          ["badge-text"]: "12"
        }),
        c: common_vendor.p({
          title: "uni-app",
          avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
          note: "您收到一条新的消息",
          time: "2020-02-02 20:20",
          ["badge-positon"]: "left",
          ["badge-text"]: "dot"
        }),
        d: common_vendor.p({
          title: "uni-app",
          avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
          note: "您收到一条新的消息",
          time: "2020-02-02 20:20",
          ["badge-positon"]: "left",
          ["badge-text"]: "99"
        }),
        e: common_vendor.p({
          title: "uni-app",
          ["avatar-list"]: avatarList.value,
          note: "您收到一条新的消息",
          time: "2020-02-02 20:20",
          ["badge-positon"]: "left",
          ["badge-text"]: "dot"
        }),
        f: common_vendor.p({
          type: "star-filled",
          color: "#999",
          size: "18"
        }),
        g: common_vendor.p({
          title: "uni-app",
          ["avatar-list"]: avatarList.value,
          note: "您收到一条新的消息",
          time: "2020-02-02 20:20",
          ["badge-positon"]: "left",
          ["badge-text"]: "dot"
        }),
        h: common_vendor.p({
          border: true
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/message/message.js.map
