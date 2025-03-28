"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_data_select2 = common_vendor.resolveComponent("uni-data-select");
  const _easycom_uni_section2 = common_vendor.resolveComponent("uni-section");
  (_easycom_uni_data_select2 + _easycom_uni_section2)();
}
const _easycom_uni_data_select = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-data-select/uni-data-select.js";
const _easycom_uni_section = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-section/uni-section.js";
if (!Math) {
  (_easycom_uni_data_select + _easycom_uni_section)();
}
const _sfc_main = {
  __name: "release",
  setup(__props) {
    const from = common_vendor.ref({
      title: "",
      type: "",
      tags: [],
      description: "",
      experience: "",
      images: [],
      price: "",
      timeSlots: []
    });
    const onKeyInput = (event) => {
      from.value.title = event.target.value;
    };
    const presetTags = common_vendor.ref(["编程", "设计", "语言", "音乐", "运动", "烹饪", "摄影", "绘画", "手工", "写作"]);
    const selectedTags = common_vendor.ref([]);
    const customTag = common_vendor.ref("");
    const toggleTag = (tag) => {
      const index = selectedTags.value.indexOf(tag);
      if (index === -1) {
        if (selectedTags.value.length < 5) {
          selectedTags.value.push(tag);
          from.value.tags = [...selectedTags.value];
        } else {
          common_vendor.index.showToast({
            title: "最多选择5个标签",
            icon: "none"
          });
        }
      } else {
        removeTag(index);
      }
    };
    const removeTag = (index) => {
      selectedTags.value.splice(index, 1);
      from.value.tags = [...selectedTags.value];
    };
    const addCustomTag = () => {
      if (customTag.value.trim()) {
        if (selectedTags.value.length < 5) {
          if (!selectedTags.value.includes(customTag.value.trim())) {
            selectedTags.value.push(customTag.value.trim());
            from.value.tags = [...selectedTags.value];
          }
          customTag.value = "";
        } else {
          common_vendor.index.showToast({
            title: "最多选择5个标签",
            icon: "none"
          });
          customTag.value = "";
        }
      }
    };
    const activeIndex = common_vendor.ref(0);
    const switchTab = (index) => {
      activeIndex.value = index;
    };
    const value = common_vendor.ref("");
    const range = common_vendor.ref([
      { value: 0, text: "请选择分类" },
      { value: 1, text: "技能培训" },
      { value: 2, text: "学术辅导" },
      { value: 3, text: "生活技能" },
      { value: 4, text: "艺术创作" },
      { value: 5, text: "其他" }
    ]);
    const change = (e) => {
      from.value.type = e;
    };
    const chooseImage = () => {
      if (from.value.images.length >= 5) {
        common_vendor.index.showToast({
          title: "最多上传5张图片",
          icon: "none"
        });
        return;
      }
      common_vendor.index.chooseImage({
        count: 5 - from.value.images.length,
        sizeType: ["compressed"],
        sourceType: ["album", "camera"],
        success: (res) => {
          from.value.images = [...from.value.images, ...res.tempFilePaths];
        }
      });
    };
    const deleteImage = (index) => {
      from.value.images.splice(index, 1);
    };
    const timeSlots = common_vendor.ref(["工作日早上", "工作日下午", "工作日晚上", "周末早上", "周末下午", "周末晚上"]);
    const selectedTimeSlots = common_vendor.ref([]);
    const toggleTimeSlot = (slot) => {
      const index = selectedTimeSlots.value.indexOf(slot);
      if (index === -1) {
        selectedTimeSlots.value.push(slot);
      } else {
        selectedTimeSlots.value.splice(index, 1);
      }
      from.value.timeSlots = [...selectedTimeSlots.value];
    };
    const saveDraft = () => {
      common_vendor.index.__f__("log", "at pages/release/release.vue:434", "保存草稿:", from.value);
      common_vendor.index.showToast({
        title: "已保存为草稿",
        icon: "success"
      });
    };
    const publishSkill = () => {
      if (!validateForm()) {
        return;
      }
      common_vendor.index.__f__("log", "at pages/release/release.vue:449", "发布技能:", from.value);
      common_vendor.index.showToast({
        title: "发布成功",
        icon: "success",
        success: () => {
          setTimeout(() => {
          }, 1500);
        }
      });
    };
    const validateForm = () => {
      if (!from.value.title.trim()) {
        common_vendor.index.showToast({
          title: "请输入标题",
          icon: "none"
        });
        return false;
      }
      if (!from.value.type || from.value.type === 0) {
        common_vendor.index.showToast({
          title: "请选择分类",
          icon: "none"
        });
        return false;
      }
      if (!from.value.description.trim()) {
        common_vendor.index.showToast({
          title: "请输入技能描述",
          icon: "none"
        });
        return false;
      }
      if (!from.value.price) {
        common_vendor.index.showToast({
          title: "请设置价格",
          icon: "none"
        });
        return false;
      }
      if (from.value.timeSlots.length === 0) {
        common_vendor.index.showToast({
          title: "请选择可教授时间段",
          icon: "none"
        });
        return false;
      }
      return true;
    };
    const learnForm = common_vendor.ref({
      title: "",
      type: "",
      tags: [],
      description: "",
      expectation: "",
      price: "",
      timeSlots: []
    });
    const learnSelectedTags = common_vendor.ref([]);
    const learnCustomTag = common_vendor.ref("");
    const onLearnTitleInput = (event) => {
      learnForm.value.title = event.target.value;
    };
    const learnTypeChange = (e) => {
      learnForm.value.type = e;
    };
    const toggleLearnTag = (tag) => {
      const index = learnSelectedTags.value.indexOf(tag);
      if (index === -1) {
        if (learnSelectedTags.value.length < 5) {
          learnSelectedTags.value.push(tag);
          learnForm.value.tags = [...learnSelectedTags.value];
        } else {
          common_vendor.index.showToast({
            title: "最多选择5个标签",
            icon: "none"
          });
        }
      } else {
        removeLearnTag(index);
      }
    };
    const removeLearnTag = (index) => {
      learnSelectedTags.value.splice(index, 1);
      learnForm.value.tags = [...learnSelectedTags.value];
    };
    const addLearnCustomTag = () => {
      if (learnCustomTag.value.trim()) {
        if (learnSelectedTags.value.length < 5) {
          if (!learnSelectedTags.value.includes(learnCustomTag.value.trim())) {
            learnSelectedTags.value.push(learnCustomTag.value.trim());
            learnForm.value.tags = [...learnSelectedTags.value];
          }
          learnCustomTag.value = "";
        } else {
          common_vendor.index.showToast({
            title: "最多选择5个标签",
            icon: "none"
          });
          learnCustomTag.value = "";
        }
      }
    };
    const learnSelectedTimeSlots = common_vendor.ref([]);
    const toggleLearnTimeSlot = (slot) => {
      const index = learnSelectedTimeSlots.value.indexOf(slot);
      if (index === -1) {
        learnSelectedTimeSlots.value.push(slot);
      } else {
        learnSelectedTimeSlots.value.splice(index, 1);
      }
      learnForm.value.timeSlots = [...learnSelectedTimeSlots.value];
    };
    const saveLearnDraft = () => {
      common_vendor.index.__f__("log", "at pages/release/release.vue:596", "保存学习需求草稿:", learnForm.value);
      common_vendor.index.showToast({
        title: "已保存为草稿",
        icon: "success"
      });
    };
    const publishLearn = () => {
      if (!validateLearnForm()) {
        return;
      }
      common_vendor.index.__f__("log", "at pages/release/release.vue:611", "发布学习需求:", learnForm.value);
      common_vendor.index.showToast({
        title: "发布成功",
        icon: "success",
        success: () => {
          setTimeout(() => {
          }, 1500);
        }
      });
    };
    const validateLearnForm = () => {
      if (!learnForm.value.title.trim()) {
        common_vendor.index.showToast({
          title: "请输入学习需求标题",
          icon: "none"
        });
        return false;
      }
      if (!learnForm.value.type || learnForm.value.type === 0) {
        common_vendor.index.showToast({
          title: "请选择技能分类",
          icon: "none"
        });
        return false;
      }
      if (!learnForm.value.description.trim()) {
        common_vendor.index.showToast({
          title: "请输入学习需求描述",
          icon: "none"
        });
        return false;
      }
      if (!learnForm.value.price) {
        common_vendor.index.showToast({
          title: "请设置价格",
          icon: "none"
        });
        return false;
      }
      if (learnForm.value.timeSlots.length === 0) {
        common_vendor.index.showToast({
          title: "请选择可学习时间段",
          icon: "none"
        });
        return false;
      }
      return true;
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: activeIndex.value === 0
      }, activeIndex.value === 0 ? {} : {}, {
        b: activeIndex.value === 0 ? 1 : "",
        c: common_vendor.o(($event) => switchTab(0)),
        d: activeIndex.value === 1
      }, activeIndex.value === 1 ? {} : {}, {
        e: activeIndex.value === 1 ? 1 : "",
        f: common_vendor.o(($event) => switchTab(1)),
        g: common_vendor.o(onKeyInput),
        h: common_vendor.o(change),
        i: common_vendor.o(($event) => value.value = $event),
        j: common_vendor.p({
          localdata: range.value,
          modelValue: value.value
        }),
        k: common_vendor.f(selectedTags.value, (tag, index, i0) => {
          return {
            a: common_vendor.t(tag),
            b: common_vendor.o(($event) => removeTag(index), index),
            c: index
          };
        }),
        l: common_vendor.o(addCustomTag),
        m: common_vendor.o(addCustomTag),
        n: customTag.value,
        o: common_vendor.o(($event) => customTag.value = $event.detail.value),
        p: common_vendor.f(presetTags.value, (tag, index, i0) => {
          return {
            a: common_vendor.t(tag),
            b: index,
            c: selectedTags.value.includes(tag) ? 1 : "",
            d: common_vendor.o(($event) => toggleTag(tag), index)
          };
        }),
        q: common_vendor.p({
          title: "基本信息",
          type: "line"
        }),
        r: from.value.description,
        s: common_vendor.o(($event) => from.value.description = $event.detail.value),
        t: common_vendor.t(from.value.description.length),
        v: from.value.experience,
        w: common_vendor.o(($event) => from.value.experience = $event.detail.value),
        x: common_vendor.t(from.value.experience.length),
        y: common_vendor.p({
          title: "详细信息",
          type: "line"
        }),
        z: common_vendor.f(from.value.images, (image, index, i0) => {
          return {
            a: image,
            b: common_vendor.o(($event) => deleteImage(index), index),
            c: index
          };
        }),
        A: from.value.images.length < 5
      }, from.value.images.length < 5 ? {
        B: common_vendor.o(chooseImage)
      } : {}, {
        C: common_vendor.p({
          title: "技能展示",
          type: "line"
        }),
        D: from.value.price,
        E: common_vendor.o(($event) => from.value.price = $event.detail.value),
        F: common_vendor.p({
          title: "价格设置",
          type: "line"
        }),
        G: common_vendor.f(timeSlots.value, (slot, index, i0) => {
          return {
            a: common_vendor.t(slot),
            b: index,
            c: selectedTimeSlots.value.includes(slot) ? 1 : "",
            d: common_vendor.o(($event) => toggleTimeSlot(slot), index)
          };
        }),
        H: common_vendor.p({
          title: "可教授时间段",
          type: "line"
        }),
        I: common_vendor.o(saveDraft),
        J: common_vendor.o(publishSkill),
        K: activeIndex.value === 0,
        L: common_vendor.o(onLearnTitleInput),
        M: common_vendor.o(learnTypeChange),
        N: common_vendor.o(($event) => learnForm.value.type = $event),
        O: common_vendor.p({
          localdata: range.value,
          modelValue: learnForm.value.type
        }),
        P: common_vendor.f(learnSelectedTags.value, (tag, index, i0) => {
          return {
            a: common_vendor.t(tag),
            b: common_vendor.o(($event) => removeLearnTag(index), index),
            c: index
          };
        }),
        Q: common_vendor.o(addLearnCustomTag),
        R: common_vendor.o(addLearnCustomTag),
        S: learnCustomTag.value,
        T: common_vendor.o(($event) => learnCustomTag.value = $event.detail.value),
        U: common_vendor.f(presetTags.value, (tag, index, i0) => {
          return {
            a: common_vendor.t(tag),
            b: index,
            c: learnSelectedTags.value.includes(tag) ? 1 : "",
            d: common_vendor.o(($event) => toggleLearnTag(tag), index)
          };
        }),
        V: common_vendor.p({
          title: "基本信息",
          type: "line"
        }),
        W: learnForm.value.description,
        X: common_vendor.o(($event) => learnForm.value.description = $event.detail.value),
        Y: common_vendor.t(learnForm.value.description.length),
        Z: learnForm.value.expectation,
        aa: common_vendor.o(($event) => learnForm.value.expectation = $event.detail.value),
        ab: common_vendor.t(learnForm.value.expectation.length),
        ac: common_vendor.p({
          title: "详细描述",
          type: "line"
        }),
        ad: learnForm.value.price,
        ae: common_vendor.o(($event) => learnForm.value.price = $event.detail.value),
        af: common_vendor.p({
          title: "价格设置",
          type: "line"
        }),
        ag: common_vendor.f(timeSlots.value, (slot, index, i0) => {
          return {
            a: common_vendor.t(slot),
            b: index,
            c: learnSelectedTimeSlots.value.includes(slot) ? 1 : "",
            d: common_vendor.o(($event) => toggleLearnTimeSlot(slot), index)
          };
        }),
        ah: common_vendor.p({
          title: "可学习时间段",
          type: "line"
        }),
        ai: common_vendor.o(saveLearnDraft),
        aj: common_vendor.o(publishLearn),
        ak: activeIndex.value === 1
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-5bdbf39a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/release/release.js.map
