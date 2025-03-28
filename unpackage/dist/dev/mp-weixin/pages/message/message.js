"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "message",
  setup(__props) {
    const chatList = common_vendor.ref([
      {
        id: 1,
        name: "张三",
        avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
        lastMessage: "你好，最近在忙什么呢？",
        time: "12:30",
        unread: 2
      },
      {
        id: 2,
        name: "李四",
        avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
        lastMessage: "周末一起去看电影吧！",
        time: "昨天",
        unread: 0
      },
      {
        id: 3,
        name: "王五",
        avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
        lastMessage: "项目进展如何了？需要我帮忙吗？",
        time: "星期一",
        unread: 5
      }
    ]);
    const handleChat = (index) => {
      common_vendor.index.__f__("log", "at pages/message/message.vue:65", "点击了聊天项：", index);
      const chatItem = chatList.value[index];
      common_vendor.index.navigateTo({
        url: `/pages/chat/chat?id=${chatItem.id}&name=${chatItem.name}`,
        success: () => {
          common_vendor.index.__f__("log", "at pages/message/message.vue:71", "跳转成功");
          chatList.value[index].unread = 0;
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/message/message.vue:76", "跳转失败", err);
          common_vendor.index.showModal({
            title: "跳转失败",
            content: JSON.stringify(err),
            showCancel: false
          });
        }
      });
    };
    common_vendor.onMounted(() => {
      try {
        const pages = getCurrentPages();
        common_vendor.index.__f__("log", "at pages/message/message.vue:90", "当前页面栈:", pages);
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/message/message.vue:92", "获取页面栈失败", e);
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.f(chatList.value, (item, index, i0) => {
          return common_vendor.e({
            a: item.avatar,
            b: item.unread > 0
          }, item.unread > 0 ? {
            c: common_vendor.t(item.unread > 99 ? "99+" : item.unread)
          } : {}, {
            d: common_vendor.t(item.name),
            e: common_vendor.t(item.time),
            f: common_vendor.t(item.lastMessage),
            g: item.unread > 0 ? 1 : "",
            h: index,
            i: common_vendor.o(($event) => handleChat(index), index)
          });
        }),
        b: chatList.value.length === 0
      }, chatList.value.length === 0 ? {
        c: common_assets._imports_0$3
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/message/message.js.map
