"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "chat",
  setup(__props) {
    const chatInfo = common_vendor.reactive({
      id: "",
      name: "",
      avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png"
    });
    const userInfo = common_vendor.reactive({
      id: "self",
      name: "我",
      avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/shuijiao.jpg"
    });
    const messages = common_vendor.ref([]);
    const inputMessage = common_vendor.ref("");
    const scrollToMessage = common_vendor.ref("");
    const isLoading = common_vendor.ref(false);
    common_vendor.ref(null);
    const inputFocus = common_vendor.ref(true);
    const showEmojiPanel = common_vendor.ref(false);
    const emojiList = [
      "😀",
      "😃",
      "😄",
      "😁",
      "😆",
      "😅",
      "😂",
      "🤣",
      "😊",
      "😇",
      "🙂",
      "🙃",
      "😉",
      "😌",
      "😍",
      "🥰",
      "😘",
      "😗",
      "😙",
      "😚",
      "😋",
      "😛",
      "😝",
      "😜",
      "🤪",
      "🤨",
      "🧐",
      "🤓",
      "😎",
      "🤩",
      "🥳",
      "😏",
      "😒",
      "😞",
      "😔",
      "😟",
      "😕",
      "🙁",
      "☹️",
      "😣",
      "😖",
      "😫",
      "😩",
      "🥺",
      "😢",
      "😭",
      "😤",
      "😠",
      "😡",
      "🤬",
      "🤯",
      "😳",
      "🥵",
      "🥶",
      "😱",
      "😨",
      "😰",
      "😥",
      "😓",
      "🤗",
      "🤔",
      "🤭",
      "🤫",
      "🤥",
      "😶",
      "😐",
      "😑",
      "😬",
      "🙄",
      "😯",
      "😦",
      "😧",
      "😮",
      "😲",
      "🥱",
      "😴",
      "🤤",
      "😪",
      "😵",
      "🤐",
      "🥴",
      "🤢",
      "🤮",
      "🤧",
      "😷",
      "🤒",
      "🤕",
      "🤑",
      "🤠",
      "👍"
    ];
    common_vendor.onLoad((options) => {
      if (options.id) {
        chatInfo.id = options.id;
      }
      if (options.name) {
        chatInfo.name = options.name;
      }
      common_vendor.index.setNavigationBarTitle({
        title: chatInfo.name
      });
      loadChatHistory();
    });
    const loadChatHistory = () => {
      const mockMessages = [
        {
          id: 1,
          content: "你好，最近在忙什么呢？",
          time: Date.now() - 36e5 * 24,
          isSelf: false
        },
        {
          id: 2,
          content: "我在开发一个新的App，你呢？",
          time: Date.now() - 36e5 * 23,
          isSelf: true
        },
        {
          id: 3,
          content: "我在准备一个项目方案，周末有空一起讨论吗？",
          time: Date.now() - 36e5 * 2,
          isSelf: false
        },
        {
          id: 4,
          content: "可以啊，周六下午怎么样？",
          time: Date.now() - 36e5,
          isSelf: true
        },
        {
          id: 5,
          content: "好的，到时候我们在咖啡厅见面吧",
          time: Date.now() - 18e5,
          isSelf: false
        }
      ];
      messages.value = mockMessages;
      common_vendor.nextTick$1(() => {
        scrollToBottom();
        setTimeout(() => {
          scrollToBottom();
        }, 300);
      });
    };
    const loadMoreMessages = () => {
      if (isLoading.value)
        return;
      isLoading.value = true;
      setTimeout(() => {
        const oldMessages = [
          {
            id: "old-1",
            content: "上次我们讨论的那个问题解决了吗？",
            time: Date.now() - 36e5 * 48,
            isSelf: false
          },
          {
            id: "old-2",
            content: "是的，已经解决了，谢谢你的建议",
            time: Date.now() - 36e5 * 47,
            isSelf: true
          }
        ];
        messages.value = [...oldMessages, ...messages.value];
        isLoading.value = false;
      }, 1e3);
    };
    const sendMessage = () => {
      if (!inputMessage.value.trim())
        return;
      const newMessage = {
        id: `msg-${Date.now()}`,
        content: inputMessage.value,
        time: Date.now(),
        isSelf: true
      };
      messages.value.push(newMessage);
      inputMessage.value = "";
      showEmojiPanel.value = false;
      common_vendor.nextTick$1(() => {
        scrollToBottom();
        setTimeout(() => {
          scrollToBottom();
        }, 300);
        inputFocus.value = false;
        setTimeout(() => {
          inputFocus.value = true;
        }, 200);
      });
    };
    const scrollToBottom = () => {
      if (messages.value.length > 0) {
        scrollToMessage.value = `msg-${messages.value.length - 1}`;
        try {
          const query = common_vendor.index.createSelectorQuery();
          query.select(".message-list").boundingClientRect().exec((res) => {
            if (res && res[0]) {
              common_vendor.index.pageScrollTo({
                scrollTop: res[0].height,
                duration: 100
              });
            }
          });
        } catch (e) {
          common_vendor.index.__f__("error", "at pages/chat/chat.vue:268", "滚动失败", e);
        }
      }
    };
    const showTimeDivider = (index) => {
      if (index === 0)
        return true;
      if (index >= messages.value.length)
        return false;
      const currentMsg = messages.value[index];
      const prevMsg = messages.value[index - 1];
      return currentMsg.time - prevMsg.time > 5 * 60 * 1e3;
    };
    const formatChatTime = (timestamp) => {
      const date = new Date(timestamp);
      const now = /* @__PURE__ */ new Date();
      if (date.toDateString() === now.toDateString()) {
        return date.toTimeString().substring(0, 5);
      }
      const yesterday = new Date(now);
      yesterday.setDate(now.getDate() - 1);
      if (date.toDateString() === yesterday.toDateString()) {
        return `昨天 ${date.toTimeString().substring(0, 5)}`;
      }
      const weekDays = ["日", "一", "二", "三", "四", "五", "六"];
      const dayDiff = Math.floor((now - date) / (24 * 3600 * 1e3));
      if (dayDiff < 7) {
        return `星期${weekDays[date.getDay()]} ${date.toTimeString().substring(0, 5)}`;
      }
      return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")} ${date.toTimeString().substring(0, 5)}`;
    };
    const toggleEmojiPanel = () => {
      showEmojiPanel.value = !showEmojiPanel.value;
      if (showEmojiPanel.value) {
        inputFocus.value = false;
      }
    };
    const insertEmoji = (emoji) => {
      inputMessage.value += emoji;
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {} : {}, {
        b: common_vendor.f(messages.value, (msg, index, i0) => {
          return common_vendor.e({
            a: showTimeDivider(index)
          }, showTimeDivider(index) ? {
            b: common_vendor.t(formatChatTime(msg.time))
          } : {}, {
            c: msg.isSelf ? userInfo.avatar : chatInfo.avatar,
            d: common_vendor.t(msg.content),
            e: msg.isSelf ? 1 : "",
            f: msg.isSelf ? 1 : "",
            g: index,
            h: `msg-${index}`
          });
        }),
        c: scrollToMessage.value,
        d: common_vendor.o(loadMoreMessages),
        e: common_vendor.o(sendMessage),
        f: inputFocus.value,
        g: inputMessage.value,
        h: common_vendor.o(($event) => inputMessage.value = $event.detail.value),
        i: common_vendor.o(toggleEmojiPanel),
        j: common_vendor.o(sendMessage),
        k: showEmojiPanel.value
      }, showEmojiPanel.value ? {
        l: common_vendor.f(emojiList, (emoji, index, i0) => {
          return {
            a: common_vendor.t(emoji),
            b: index,
            c: common_vendor.o(($event) => insertEmoji(emoji), index)
          };
        })
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/chat/chat.js.map
