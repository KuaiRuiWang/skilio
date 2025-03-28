"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "item",
  setup(__props) {
    const skillDetail = common_vendor.ref({
      id: "",
      image: "",
      title: "",
      description: "",
      type: "teach",
      typeText: "我能教",
      userImage: "",
      userName: "",
      price: 0
    });
    const selectedTimeSlot = common_vendor.ref(-1);
    const timeSlots = common_vendor.ref([
      "周一 19:00-21:00",
      "周二 19:00-21:00",
      "周三 19:00-21:00",
      "周六 14:00-16:00",
      "周六 16:00-18:00",
      "周日 10:00-12:00",
      "周日 14:00-16:00"
    ]);
    const tags = common_vendor.ref([]);
    function generateTags(title) {
      const allTags = {
        "编程": ["前端开发", "Vue.js", "JavaScript", "组件化开发", "零基础入门"],
        "设计": ["UI设计", "UX设计", "Figma", "产品设计", "交互设计"],
        "摄影": ["手机摄影", "构图技巧", "后期修图", "光线运用", "创意拍摄"],
        "音乐": ["乐理基础", "和弦转换", "指法练习", "节奏训练", "曲目演奏"],
        "语言": ["口语练习", "商务英语", "听力提升", "写作技巧", "地道表达"],
        "健身": ["科学健身", "力量训练", "有氧运动", "饮食指导", "训练计划"],
        "数据": ["数据分析", "Python", "可视化", "数据清洗", "统计学基础"]
      };
      let category = "";
      for (const key in allTags) {
        if (title.includes(key) || key === "编程" && (title.includes("开发") || title.includes("编程") || title.includes(".js") || title.includes("Python")) || key === "语言" && (title.includes("英语") || title.includes("日语") || title.includes("法语") || title.includes("口语"))) {
          category = key;
          break;
        }
      }
      if (!category) {
        return ["专业指导", "系统学习", "实战经验", "零基础入门", "一对一教学"];
      }
      return allTags[category];
    }
    function getFieldByTitle(title) {
      if (title.includes("开发") || title.includes("编程") || title.includes(".js") || title.includes("Python")) {
        return "开发工程师";
      } else if (title.includes("设计")) {
        return "设计师";
      } else if (title.includes("摄影")) {
        return "摄影师";
      } else if (title.includes("音乐") || title.includes("吉他") || title.includes("钢琴")) {
        return "音乐教师";
      } else if (title.includes("英语") || title.includes("日语") || title.includes("法语") || title.includes("口语")) {
        return "语言教师";
      } else if (title.includes("健身") || title.includes("运动")) {
        return "健身教练";
      } else if (title.includes("数据")) {
        return "数据分析师";
      }
      return "专业导师";
    }
    const relatedSkills = common_vendor.ref([
      {
        id: "10",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "JavaScript全栈开发实战",
        type: "teach",
        typeText: "我能教",
        userImage: "https://randomuser.me/api/portraits/men/45.jpg",
        userName: "李全栈",
        price: 25
      },
      {
        id: "11",
        image: "https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "React前端开发进阶",
        type: "teach",
        typeText: "我能教",
        userImage: "https://randomuser.me/api/portraits/women/45.jpg",
        userName: "张React",
        price: 22
      },
      {
        id: "12",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "现代Web UI/UX设计基础",
        type: "teach",
        typeText: "我能教",
        userImage: "https://randomuser.me/api/portraits/women/30.jpg",
        userName: "刘设计",
        price: 18
      }
    ]);
    common_vendor.onLoad((options) => {
      if (options) {
        skillDetail.value = {
          id: options.id || "1",
          image: decodeURIComponent(options.image || ""),
          title: decodeURIComponent(options.title || "未知技能"),
          description: decodeURIComponent(options.description || ""),
          type: options.type || "teach",
          typeText: options.type === "learn" ? "想学习" : "我能教",
          userImage: decodeURIComponent(options.userImage || ""),
          userName: decodeURIComponent(options.userName || "未知用户"),
          price: parseInt(options.price || 20)
        };
        tags.value = generateTags(skillDetail.value.title);
        if (skillDetail.value.type === "learn") {
          relatedSkills.value = relatedSkills.value.map((skill) => ({
            ...skill,
            type: Math.random() > 0.7 ? "learn" : "teach",
            typeText: Math.random() > 0.7 ? "想学习" : "我能教"
          }));
        }
      }
    });
    function selectTimeSlot(index) {
      selectedTimeSlot.value = index;
    }
    function confirmBooking() {
      if (selectedTimeSlot.value === -1) {
        common_vendor.index.showToast({
          title: "请先选择预约时间",
          icon: "none"
        });
        return;
      }
      common_vendor.index.showModal({
        title: "确认预约",
        content: `您确定要预约${skillDetail.value.title}课程，时间为${timeSlots.value[selectedTimeSlot.value]}吗？将消费${skillDetail.value.price}技能币。`,
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.showToast({
              title: "预约成功！",
              icon: "success"
            });
            common_vendor.index.navigateTo({
              url: `/pages/booking_transaction/booking_transaction?id=${skillDetail.value.id}&title=${encodeURIComponent(skillDetail.value.title)}&userImage=${encodeURIComponent(skillDetail.value.userImage)}&userName=${encodeURIComponent(skillDetail.value.userName)}&price=${skillDetail.value.price}&selectedTimeSlot=${selectedTimeSlot.value}`
            });
          }
        }
      });
    }
    function goToSkillDetail(skill) {
      common_vendor.index.navigateTo({
        url: `/pages/item/item?id=${skill.id}&image=${encodeURIComponent(skill.image)}&title=${encodeURIComponent(skill.title)}&type=${skill.type}&userImage=${encodeURIComponent(skill.userImage)}&userName=${encodeURIComponent(skill.userName)}&price=${skill.price}`
      });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: skillDetail.value.image,
        b: common_vendor.t(skillDetail.value.typeText),
        c: common_vendor.n(skillDetail.value.type === "teach" ? "teach-badge" : "learn-badge"),
        d: common_vendor.t(skillDetail.value.title),
        e: common_vendor.t(Math.floor(Math.random() * 10 + 1)),
        f: common_vendor.t(skillDetail.value.type === "teach" ? "想学" : "能教"),
        g: common_vendor.t((4.5 + Math.random() * 0.5).toFixed(1)),
        h: common_vendor.t(Math.floor(Math.random() * 20 + 5)),
        i: common_vendor.t(skillDetail.value.price),
        j: common_vendor.f(tags.value, (tag, index, i0) => {
          return {
            a: common_vendor.t(tag),
            b: index
          };
        }),
        k: skillDetail.value.type === "teach"
      }, skillDetail.value.type === "teach" ? {
        l: common_vendor.t(skillDetail.value.title)
      } : {
        m: common_vendor.t(skillDetail.value.title)
      }, {
        n: skillDetail.value.type === "teach"
      }, skillDetail.value.type === "teach" ? {} : {}, {
        o: skillDetail.value.type === "teach"
      }, skillDetail.value.type === "teach" ? {
        p: common_vendor.t(Math.floor(Math.random() * 5 + 2)),
        q: common_vendor.t(getFieldByTitle(skillDetail.value.title)),
        r: common_vendor.t(skillDetail.value.title.substring(0, 4)),
        s: common_vendor.t(Math.floor(Math.random() * 3 + 1))
      } : {}, {
        t: skillDetail.value.userImage,
        v: common_vendor.t(skillDetail.value.userName),
        w: common_vendor.t(skillDetail.value.type === "teach" ? getFieldByTitle(skillDetail.value.title) + " 专家 | " + Math.floor(Math.random() * 5 + 2) + "年经验" : "学习爱好者 | 认真专注"),
        x: skillDetail.value.type === "teach"
      }, skillDetail.value.type === "teach" ? {
        y: common_vendor.t(Math.floor(Math.random() * 50 + 10)),
        z: common_vendor.t(Math.floor(Math.random() * 20 + 5)),
        A: common_vendor.t((4.5 + Math.random() * 0.5).toFixed(1))
      } : {}, {
        B: common_vendor.f(timeSlots.value, (slot, index, i0) => {
          return {
            a: common_vendor.t(slot),
            b: index,
            c: common_vendor.n(selectedTimeSlot.value === index ? "selected" : ""),
            d: common_vendor.o(($event) => selectTimeSlot(index), index)
          };
        }),
        C: common_vendor.f(relatedSkills.value, (skill, index, i0) => {
          return {
            a: skill.image,
            b: common_vendor.t(skill.typeText),
            c: common_vendor.n(skill.type === "teach" ? "type-teach" : "type-learn"),
            d: common_vendor.t(skill.title),
            e: skill.userImage,
            f: common_vendor.t(skill.userName),
            g: common_vendor.t(skill.price),
            h: index,
            i: common_vendor.o(($event) => goToSkillDetail(skill), index)
          };
        }),
        D: common_vendor.t(skillDetail.value.price),
        E: common_vendor.o(confirmBooking)
      });
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/item/item.js.map
