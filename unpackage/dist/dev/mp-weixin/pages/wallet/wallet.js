"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  _easycom_uni_popup2();
}
const _easycom_uni_popup = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-popup/uni-popup.js";
if (!Math) {
  _easycom_uni_popup();
}
const _sfc_main = {
  __name: "wallet",
  setup(__props) {
    const balance = common_vendor.ref(120);
    const transactions = common_vendor.reactive([
      {
        type: "expense",
        title: "预约 Vue.js前端开发入门到精通",
        time: "2023-10-25 15:30",
        amount: 22
      },
      {
        type: "income",
        title: "技能币充值",
        time: "2023-10-20 10:15",
        amount: 50
      },
      {
        type: "income",
        title: "教学收入 - 民谣吉他弹唱教学",
        time: "2023-10-18 16:45",
        amount: 30
      },
      {
        type: "expense",
        title: "预约 数字插画设计入门",
        time: "2023-10-15 14:20",
        amount: 15
      },
      {
        type: "income",
        title: "注册奖励",
        time: "2023-10-10 09:00",
        amount: 20
      }
    ]);
    const rechargeAmounts = [20, 50, 100, 200, 500];
    const selectedRechargeAmount = common_vendor.ref(100);
    const customRechargeAmount = common_vendor.ref("");
    const paymentMethods = [
      { name: "支付宝", icon: "icon-alipay" },
      { name: "微信支付", icon: "icon-wechat" },
      { name: "银行卡", icon: "icon-card" }
    ];
    const selectedPaymentMethod = common_vendor.ref("支付宝");
    const selectedWithdrawMethod = common_vendor.ref("支付宝");
    const withdrawAmount = common_vendor.ref("");
    const withdrawAccount = common_vendor.ref("");
    const rechargePopup = common_vendor.ref(null);
    const withdrawPopup = common_vendor.ref(null);
    function showRechargeModal() {
      rechargePopup.value.open();
    }
    function closeRechargeModal() {
      rechargePopup.value.close();
    }
    function showWithdrawModal() {
      withdrawPopup.value.open();
    }
    function closeWithdrawModal() {
      withdrawPopup.value.close();
    }
    function selectRechargeAmount(amount) {
      selectedRechargeAmount.value = amount;
      customRechargeAmount.value = amount.toString();
    }
    function selectPaymentMethod(method) {
      selectedPaymentMethod.value = method;
    }
    function selectWithdrawMethod(method) {
      selectedWithdrawMethod.value = method;
    }
    function setMaxWithdraw() {
      withdrawAmount.value = balance.value.toString();
    }
    function handleRecharge() {
      const amount = parseInt(customRechargeAmount.value);
      if (!amount || isNaN(amount) || amount <= 0) {
        common_vendor.index.showToast({
          title: "请输入有效的充值金额",
          icon: "none"
        });
        return;
      }
      common_vendor.index.__f__("log", "at pages/wallet/wallet.vue:252", `充值${amount}技能币，支付方式：${selectedPaymentMethod.value}`);
      balance.value += amount;
      transactions.unshift({
        type: "income",
        title: "技能币充值",
        time: getCurrentTime(),
        amount
      });
      closeRechargeModal();
      common_vendor.index.showToast({
        title: `充值成功！已充值${amount}技能币`,
        icon: "success"
      });
    }
    function handleWithdraw() {
      const amount = parseInt(withdrawAmount.value);
      if (!amount || isNaN(amount) || amount <= 0) {
        common_vendor.index.showToast({
          title: "请输入有效的提现金额",
          icon: "none"
        });
        return;
      }
      if (amount < 10) {
        common_vendor.index.showToast({
          title: "提现金额不能小于10个技能币",
          icon: "none"
        });
        return;
      }
      if (!withdrawAccount.value) {
        common_vendor.index.showToast({
          title: "请输入收款账号",
          icon: "none"
        });
        return;
      }
      if (amount > balance.value) {
        common_vendor.index.showToast({
          title: "提现金额不能大于当前余额",
          icon: "none"
        });
        return;
      }
      common_vendor.index.__f__("log", "at pages/wallet/wallet.vue:312", `提现${amount}技能币，提现方式：${selectedWithdrawMethod.value}，收款账号：${withdrawAccount.value}`);
      balance.value -= amount;
      transactions.unshift({
        type: "expense",
        title: "技能币提现",
        time: getCurrentTime(),
        amount
      });
      closeWithdrawModal();
      common_vendor.index.showToast({
        title: `提现申请已提交！`,
        icon: "success"
      });
    }
    function getCurrentTime() {
      const now = /* @__PURE__ */ new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
    common_vendor.onLoad(() => {
      common_vendor.index.__f__("log", "at pages/wallet/wallet.vue:349", "钱包页面加载");
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(showRechargeModal),
        b: common_vendor.o(showWithdrawModal),
        c: common_vendor.f(transactions, (item, index, i0) => {
          return {
            a: common_vendor.t(item.type === "income" ? "↓" : "↑"),
            b: common_vendor.n(item.type === "income" ? "icon-income" : "icon-expense"),
            c: common_vendor.n(item.type === "income" ? "income" : "expense"),
            d: common_vendor.t(item.title),
            e: common_vendor.t(item.time),
            f: common_vendor.t(item.type === "income" ? "+" : "-"),
            g: common_vendor.t(item.amount),
            h: common_vendor.n(item.type === "income" ? "amount-income" : "amount-expense"),
            i: index
          };
        }),
        d: common_vendor.o(closeRechargeModal),
        e: common_vendor.f(rechargeAmounts, (amount, index, i0) => {
          return {
            a: common_vendor.t(amount),
            b: index,
            c: common_vendor.n(selectedRechargeAmount.value === amount ? "selected" : ""),
            d: common_vendor.o(($event) => selectRechargeAmount(amount), index)
          };
        }),
        f: customRechargeAmount.value,
        g: common_vendor.o(($event) => customRechargeAmount.value = $event.detail.value),
        h: common_vendor.f(paymentMethods, (method, index, i0) => {
          return {
            a: common_vendor.n(method.icon),
            b: common_vendor.t(method.name),
            c: index,
            d: common_vendor.n(selectedPaymentMethod.value === method.name ? "selected" : ""),
            e: common_vendor.o(($event) => selectPaymentMethod(method.name), index)
          };
        }),
        i: common_vendor.o(closeRechargeModal),
        j: common_vendor.o(handleRecharge),
        k: common_vendor.sr(rechargePopup, "86bdbe5e-0", {
          "k": "rechargePopup"
        }),
        l: common_vendor.p({
          type: "center"
        }),
        m: common_vendor.o(closeWithdrawModal),
        n: withdrawAmount.value,
        o: common_vendor.o(($event) => withdrawAmount.value = $event.detail.value),
        p: common_vendor.o(setMaxWithdraw),
        q: common_vendor.f(paymentMethods, (method, index, i0) => {
          return {
            a: common_vendor.n(method.icon),
            b: common_vendor.t(method.name),
            c: index,
            d: common_vendor.n(selectedWithdrawMethod.value === method.name ? "selected" : ""),
            e: common_vendor.o(($event) => selectWithdrawMethod(method.name), index)
          };
        }),
        r: withdrawAccount.value,
        s: common_vendor.o(($event) => withdrawAccount.value = $event.detail.value),
        t: common_vendor.o(closeWithdrawModal),
        v: common_vendor.o(handleWithdraw),
        w: common_vendor.sr(withdrawPopup, "86bdbe5e-1", {
          "k": "withdrawPopup"
        }),
        x: common_vendor.p({
          type: "center"
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/wallet/wallet.js.map
