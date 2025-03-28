"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "home",
  setup(__props) {
    const avatar = common_vendor.ref("");
    const searchInput = common_vendor.ref("");
    const token = common_vendor.index.getStorageSync("token");
    common_vendor.onLoad(() => {
      if (!token) {
        common_vendor.index.redirectTo({ url: "pages/launch/launch" });
        return;
      }
      common_vendor.index.__f__("log", "at pages/home/home.vue:110", common_vendor.index.getStorageSync("userInfo"));
      avatar.value = common_vendor.index.getStorageSync("userInfo").avatar;
    });
    const recommendedSkills = common_vendor.ref([
      {
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "Vue.js前端开发入门到精通",
        description: "3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。",
        type: "teach",
        typeText: "我能教",
        userImage: "https://randomuser.me/api/portraits/men/42.jpg",
        userName: "张开发",
        price: 20
      },
      {
        image: "https://images.unsplash.com/photo-1549213783-8284d0336c4f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "民谣吉他弹唱教学",
        description: "5年吉他教学经验，可教授基础指法、和弦转换、节奏型，一个月让你能够自弹自唱。",
        type: "teach",
        typeText: "我能教",
        userImage: "https://randomuser.me/api/portraits/women/42.jpg",
        userName: "李音乐",
        price: 15
      },
      {
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "商务英语口语提升",
        description: "即将进入外企工作，希望能提升商务英语口语能力，特别是会议发言和谈判技巧。",
        type: "learn",
        typeText: "想学习",
        userImage: "https://randomuser.me/api/portraits/women/22.jpg",
        userName: "王职场",
        price: 25
      },
      {
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "Python数据分析与可视化",
        description: "数据分析师，精通Pandas、Numpy、Matplotlib等库，可教授从数据清洗到可视化全流程。",
        type: "teach",
        typeText: "我能教",
        userImage: "https://randomuser.me/api/portraits/men/32.jpg",
        userName: "赵数据",
        price: 30
      }
    ]);
    const popularSkills = common_vendor.ref([
      {
        image: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "手机摄影入门技巧",
        description: "想学习如何用手机拍出好看的照片，包括构图、光线运用和后期修图等基础知识。",
        type: "learn",
        typeText: "想学习",
        userImage: "https://randomuser.me/api/portraits/men/62.jpg",
        userName: "陈同学",
        price: 10
      },
      {
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "Java后端开发基础",
        description: "计算机专业大二学生，想学习Java后端开发，希望能找到有实际项目经验的老师指导。",
        type: "learn",
        typeText: "想学习",
        userImage: "https://randomuser.me/api/portraits/women/62.jpg",
        userName: "林同学",
        price: 20
      },
      {
        image: "https://images.unsplash.com/photo-1483058712412-4245e9b90334?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "数字插画设计入门",
        description: "对插画设计很感兴趣，想学习Procreate或PS进行创作，希望能有系统的指导。",
        type: "learn",
        typeText: "想学习",
        userImage: "https://randomuser.me/api/portraits/women/32.jpg",
        userName: "黄同学",
        price: 15
      },
      {
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "居家健身计划指导",
        description: "想学习科学的居家健身方法，希望能有专业教练指导制定适合自己的健身计划。",
        type: "learn",
        typeText: "想学习",
        userImage: "https://randomuser.me/api/portraits/men/22.jpg",
        userName: "刘同学",
        price: 25
      }
    ]);
    function goToSkillDetail(skill) {
      common_vendor.index.navigateTo({
        url: `/pages/item/item?id=${encodeURIComponent(skill.id || "1")}&image=${encodeURIComponent(skill.image)}&title=${encodeURIComponent(skill.title)}&description=${encodeURIComponent(skill.description)}&type=${skill.type}&userImage=${encodeURIComponent(skill.userImage)}&userName=${encodeURIComponent(skill.userName)}&price=${skill.price}`
      });
    }
    function goToSearch() {
      common_vendor.index.navigateTo({
        url: `/pages/search/search?query=${encodeURIComponent(searchInput.value)}`
      });
    }
    return (_ctx, _cache) => {
      return {
        a: avatar.value,
        b: common_assets._imports_0$1,
        c: common_assets._imports_0$2,
        d: searchInput.value,
        e: common_vendor.o(($event) => searchInput.value = $event.detail.value),
        f: common_vendor.o(goToSearch),
        g: common_vendor.f(recommendedSkills.value, (skill, index, i0) => {
          return {
            a: skill.image,
            b: skill.title,
            c: common_vendor.t(skill.typeText),
            d: common_vendor.n(skill.type === "teach" ? "type-teach" : "type-learn"),
            e: common_vendor.t(skill.title),
            f: common_vendor.t(skill.description),
            g: skill.userImage,
            h: common_vendor.t(skill.userName),
            i: common_vendor.t(skill.price),
            j: index,
            k: common_vendor.o(($event) => goToSkillDetail(skill), index)
          };
        }),
        h: common_vendor.f(popularSkills.value, (skill, index, i0) => {
          return {
            a: skill.image,
            b: skill.title,
            c: common_vendor.t(skill.typeText),
            d: common_vendor.n(skill.type === "teach" ? "type-teach" : "type-learn"),
            e: common_vendor.t(skill.title),
            f: common_vendor.t(skill.description),
            g: skill.userImage,
            h: common_vendor.t(skill.userName),
            i: common_vendor.t(skill.price),
            j: index,
            k: common_vendor.o(($event) => goToSkillDetail(skill), index)
          };
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-07e72d3c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/home/home.js.map
