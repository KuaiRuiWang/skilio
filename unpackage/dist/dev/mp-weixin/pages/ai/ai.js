"use strict";
const common_vendor = require("../../common/vendor.js");
const api_ai = require("../../api/ai.js");
const _sfc_main = {
  __name: "ai",
  setup(__props) {
    const messages = common_vendor.ref([
      { content: "你好，我是AI助手，有什么可以帮助你的吗？", isUser: false }
    ]);
    const inputMessage = common_vendor.ref("");
    const scrollTop = common_vendor.ref(0);
    const userAvatar = common_vendor.ref("/static/profile/user.png");
    const aiAvatar = common_vendor.ref("/static/icons/aislogo.png");
    common_vendor.ref(null);
    const inputFocus = common_vendor.ref(true);
    const sendMessage = async () => {
      if (!inputMessage.value.trim())
        return;
      messages.value.push({
        content: inputMessage.value,
        isUser: true
      });
      const userQuestion = inputMessage.value;
      inputMessage.value = "";
      scrollToBottom();
      try {
        const response = await api_ai.getAIMessage({
          userInput: userQuestion,
          model: "qwen-plus"
        });
        messages.value.push({
          content: response,
          isUser: false
        });
      } catch (error) {
        messages.value.push({
          content: "抱歉，我现在遇到了一些问题，请稍后再试。",
          isUser: false
        });
        common_vendor.index.__f__("error", "at pages/ai/ai.vue:118", "AI API调用失败:", error);
      }
      scrollToBottom();
      focusOnInput();
    };
    const scrollToBottom = () => {
      common_vendor.nextTick$1(() => {
        setTimeout(() => {
          const query = common_vendor.index.createSelectorQuery();
          query.select("#chat-scroll").boundingClientRect();
          query.selectAll(".message-item").boundingClientRect();
          query.exec(function(res) {
            if (res && res[0] && res[1]) {
              const scrollViewHeight = res[0].height;
              const messagesHeight = res[1].reduce((total, item) => total + item.height, 0);
              scrollTop.value = messagesHeight > scrollViewHeight ? messagesHeight : 0;
            } else {
              scrollTop.value = 9999999;
            }
          });
        }, 100);
      });
    };
    const focusOnInput = () => {
      common_vendor.nextTick$1(() => {
        inputFocus.value = false;
        setTimeout(() => {
          inputFocus.value = true;
        }, 100);
      });
    };
    const loadMoreMessages = () => {
      common_vendor.index.__f__("log", "at pages/ai/ai.vue:163", "加载更多历史消息");
    };
    const handleImageError = (message) => {
      if (message.isUser) {
        userAvatar.value = "/static/profile/user.png";
      } else {
        aiAvatar.value = "/static/icons/aislogo.png";
      }
    };
    const keyboardHeight = common_vendor.ref(0);
    common_vendor.index.onKeyboardHeightChange((res) => {
      keyboardHeight.value = res.height;
    });
    common_vendor.onMounted(() => {
      scrollToBottom();
      focusOnInput();
      common_vendor.index.onAppShow(() => {
        focusOnInput();
      });
      common_vendor.index.onAppHide(() => {
        inputFocus.value = false;
      });
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(messages.value, (message, index, i0) => {
          return {
            a: message.isUser ? userAvatar.value : aiAvatar.value,
            b: common_vendor.o(($event) => handleImageError(message), index),
            c: common_vendor.n(message.isUser ? "user-avatar" : "ai-avatar"),
            d: common_vendor.t(message.content),
            e: index,
            f: common_vendor.n(message.isUser ? "user-message" : "ai-message")
          };
        }),
        b: scrollTop.value,
        c: common_vendor.o(loadMoreMessages),
        d: common_vendor.o(sendMessage),
        e: inputFocus.value,
        f: inputMessage.value,
        g: common_vendor.o(($event) => inputMessage.value = $event.detail.value),
        h: common_vendor.o(sendMessage)
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/ai/ai.js.map
