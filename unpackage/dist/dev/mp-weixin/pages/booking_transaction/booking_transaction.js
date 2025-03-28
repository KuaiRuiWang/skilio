"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "booking_transaction",
  setup(__props) {
    const currentStep = common_vendor.ref(1);
    const skillInfo = common_vendor.ref({
      id: "",
      title: "",
      userImage: "",
      userName: "",
      price: 0,
      selectedTimeSlot: -1
    });
    const selectedDate = common_vendor.ref(2);
    const selectedTime = common_vendor.ref(4);
    const availableDates = common_vendor.ref([
      { day: "23", weekday: "周一" },
      { day: "24", weekday: "周二" },
      { day: "25", weekday: "周三" },
      { day: "26", weekday: "周四" },
      { day: "27", weekday: "周五" },
      { day: "28", weekday: "周六" },
      { day: "29", weekday: "周日" }
    ]);
    const availableTimes = common_vendor.ref([
      { slot: "09:00-10:00", disabled: true },
      { slot: "10:00-11:00", disabled: true },
      { slot: "11:00-12:00", disabled: false },
      { slot: "14:00-15:00", disabled: false },
      { slot: "15:00-16:00", disabled: false },
      { slot: "16:00-17:00", disabled: false },
      { slot: "19:00-20:00", disabled: false },
      { slot: "20:00-21:00", disabled: false }
    ]);
    const serviceFee = common_vendor.ref(2);
    const discount = common_vendor.ref(0);
    const couponCode = common_vendor.ref("");
    const message = common_vendor.ref("");
    const paymentMethod = common_vendor.ref("coins");
    const totalAmount = common_vendor.computed(() => {
      return skillInfo.value.price + serviceFee.value - discount.value;
    });
    common_vendor.onLoad((options) => {
      if (options) {
        skillInfo.value = {
          id: options.id || "",
          title: decodeURIComponent(options.title || "未知技能"),
          userImage: decodeURIComponent(options.userImage || ""),
          userName: decodeURIComponent(options.userName || "未知用户"),
          price: parseInt(options.price || 20),
          selectedTimeSlot: parseInt(options.selectedTimeSlot || -1)
        };
        if (skillInfo.value.selectedTimeSlot >= 0 && skillInfo.value.selectedTimeSlot < availableTimes.value.length) {
          selectedTime.value = skillInfo.value.selectedTimeSlot;
          const timeSlotText = availableTimes.value[selectedTime.value].slot;
          if (timeSlotText.includes("上午") || timeSlotText.includes("11:00")) {
            selectedDate.value = 5;
          } else if (timeSlotText.includes("14:00") || timeSlotText.includes("16:00")) {
            selectedDate.value = 6;
          } else if (timeSlotText.includes("19:00") || timeSlotText.includes("20:00")) {
            selectedDate.value = 2;
          }
        }
        serviceFee.value = Math.ceil(skillInfo.value.price * 0.1);
      }
    });
    function selectDate(index) {
      selectedDate.value = index;
    }
    function selectTime(index) {
      selectedTime.value = index;
    }
    function selectPayment(method) {
      paymentMethod.value = method;
    }
    function applyCoupon() {
      if (couponCode.value) {
        common_vendor.index.showToast({
          title: "优惠券已应用",
          icon: "success"
        });
        discount.value = Math.min(5, Math.floor(skillInfo.value.price * 0.1));
      } else {
        common_vendor.index.showToast({
          title: "请输入优惠券码",
          icon: "none"
        });
      }
    }
    function getTeacherBio() {
      const years = Math.floor(Math.random() * 5 + 2);
      const field = skillInfo.value.title.includes("前端") ? "前端开发" : skillInfo.value.title.includes("设计") ? "UI/UX设计" : "该领域";
      return `${years}年${field}经验，专业教学，注重实践`;
    }
    function getSelectedDateTime() {
      if (selectedDate.value < 0 || selectedTime.value < 0)
        return "未选择";
      const date = availableDates.value[selectedDate.value];
      const time = availableTimes.value[selectedTime.value];
      return `2023年10月${date.day}日（${date.weekday}）${time.slot}`;
    }
    function nextStep() {
      if (currentStep.value === 1) {
        if (selectedTime.value === -1) {
          common_vendor.index.showToast({
            title: "请选择预约时间",
            icon: "none"
          });
          return;
        }
      }
      if (currentStep.value < 4) {
        currentStep.value++;
      }
    }
    function prevStep() {
      if (currentStep.value > 1) {
        currentStep.value--;
      }
    }
    function goBack() {
      common_vendor.index.navigateBack();
    }
    function confirmPayment() {
      common_vendor.index.showLoading({
        title: "处理支付中..."
      });
      setTimeout(() => {
        common_vendor.index.hideLoading();
        nextStep();
      }, 1500);
    }
    function goToMessages() {
      common_vendor.index.switchTab({
        url: "/pages/messages/messages"
      });
    }
    function goToHome() {
      common_vendor.index.switchTab({
        url: "/pages/home/home"
      });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.n(currentStep.value >= 1 ? "active" : ""),
        b: common_vendor.n(currentStep.value > 1 ? "completed" : ""),
        c: common_vendor.n(currentStep.value >= 2 ? "active" : ""),
        d: common_vendor.n(currentStep.value > 2 ? "completed" : ""),
        e: common_vendor.n(currentStep.value >= 3 ? "active" : ""),
        f: common_vendor.n(currentStep.value > 3 ? "completed" : ""),
        g: common_vendor.n(currentStep.value >= 4 ? "active" : ""),
        h: currentStep.value === 1
      }, currentStep.value === 1 ? {
        i: common_vendor.f(availableDates.value, (date, index, i0) => {
          return {
            a: common_vendor.t(date.day),
            b: common_vendor.t(date.weekday),
            c: index,
            d: common_vendor.n(selectedDate.value === index ? "selected" : ""),
            e: common_vendor.o(($event) => selectDate(index), index)
          };
        }),
        j: common_vendor.f(availableTimes.value, (time, index, i0) => {
          return {
            a: common_vendor.t(time.slot),
            b: index,
            c: common_vendor.n(time.disabled ? "disabled" : ""),
            d: common_vendor.n(selectedTime.value === index && !time.disabled ? "selected" : ""),
            e: common_vendor.o(($event) => !time.disabled && selectTime(index), index)
          };
        }),
        k: skillInfo.value.userImage,
        l: common_vendor.t(skillInfo.value.userName),
        m: common_vendor.t(getTeacherBio()),
        n: common_vendor.t((4.5 + Math.random() * 0.5).toFixed(1)),
        o: common_vendor.t(Math.floor(Math.random() * 20 + 5)),
        p: common_vendor.t(Math.floor(Math.random() * 50 + 10)),
        q: message.value,
        r: common_vendor.o(($event) => message.value = $event.detail.value),
        s: common_vendor.o(goBack),
        t: common_vendor.o(nextStep)
      } : {}, {
        v: currentStep.value === 2
      }, currentStep.value === 2 ? {
        w: common_vendor.t(skillInfo.value.title),
        x: common_vendor.t(skillInfo.value.userName),
        y: common_vendor.t(getSelectedDateTime()),
        z: common_vendor.t(skillInfo.value.price),
        A: common_vendor.t(serviceFee.value),
        B: common_vendor.t(discount.value),
        C: common_vendor.t(totalAmount.value),
        D: couponCode.value,
        E: common_vendor.o(($event) => couponCode.value = $event.detail.value),
        F: common_vendor.o(applyCoupon),
        G: common_vendor.o(prevStep),
        H: common_vendor.o(nextStep)
      } : {}, {
        I: currentStep.value === 3
      }, currentStep.value === 3 ? {
        J: common_vendor.n(paymentMethod.value === "coins" ? "selected" : ""),
        K: common_vendor.o(($event) => selectPayment("coins")),
        L: common_vendor.n(paymentMethod.value === "alipay" ? "selected" : ""),
        M: common_vendor.o(($event) => selectPayment("alipay")),
        N: common_vendor.n(paymentMethod.value === "wechat" ? "selected" : ""),
        O: common_vendor.o(($event) => selectPayment("wechat")),
        P: common_vendor.t(totalAmount.value),
        Q: common_vendor.o(prevStep),
        R: common_vendor.o(confirmPayment)
      } : {}, {
        S: currentStep.value === 4
      }, currentStep.value === 4 ? {
        T: common_vendor.t(skillInfo.value.title),
        U: common_vendor.t(getSelectedDateTime()),
        V: common_vendor.o(goToMessages),
        W: common_vendor.o(goToHome)
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/booking_transaction/booking_transaction.js.map
