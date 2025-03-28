"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "profile",
  setup(__props) {
    const userInfo = common_vendor.reactive({
      name: "张三",
      //姓名
      bio: "",
      //个人简介
      avatar: "",
      //头像
      teachHours: 0,
      // 教学时长
      learnHours: 0,
      // 学习时长
      skillsCount: 0,
      // 技能数
      rating: 0,
      //评分
      coins: 0
      //技能币
    });
    const achievements = common_vendor.reactive([
      {
        name: "初入江湖",
        progress: "已完成",
        icon: "http://8.134.185.186:9000/skilio/achievement/beginner.png"
      },
      {
        name: "社交达人",
        progress: "已完成",
        icon: "http://8.134.185.186:9000/skilio/achievement/social.png"
      },
      {
        name: "知识启蒙",
        progress: "已完成",
        icon: "http://8.134.185.186:9000/skilio/achievement/knowledge.png"
      },
      {
        name: "备受好评",
        progress: "7/10",
        icon: "http://8.134.185.186:9000/skilio/achievement/rating.png"
      },
      {
        name: "技能传授者",
        progress: "3/5",
        icon: "http://8.134.185.186:9000/skilio/achievement/teacher.png"
      }
    ]);
    const tabs = [
      { id: "teach", name: "我能教" },
      { id: "learn", name: "想学习" },
      { id: "history", name: "历史记录" }
    ];
    const currentTab = common_vendor.ref("teach");
    const teachSkills = common_vendor.reactive([
      {
        title: "Vue.js前端开发入门到精通",
        description: "3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。",
        price: 20,
        matches: "5人想学",
        status: "已发布"
      },
      {
        title: "UI设计基础与实战",
        description: "熟悉Figma、Sketch等设计工具，可教授界面设计原则、交互设计和原型制作，有实际项目经验。",
        price: 25,
        matches: "3人想学",
        status: "已发布"
      },
      {
        title: "Python数据分析入门",
        description: "可教授Python基础、Pandas数据处理、Matplotlib数据可视化等内容，适合数据分析初学者。",
        price: 15,
        matches: "-",
        status: "草稿"
      }
    ]);
    const learnSkills = common_vendor.reactive([
      {
        title: "吉他弹唱入门",
        description: "想学习基础的吉他弹唱技巧，希望能够自弹自唱简单的民谣歌曲，完全零基础。",
        price: 15,
        matches: "2人能教",
        status: "已发布"
      },
      {
        title: "摄影构图与后期",
        description: "想学习摄影的基本构图技巧和Lightroom后期处理，提升照片质量，有一定基础。",
        price: 20,
        matches: "4人能教",
        status: "已发布"
      }
    ]);
    const historySkills = common_vendor.reactive([
      {
        title: "HTML/CSS基础教学",
        description: "教授了网页开发的基础知识，包括HTML标签、CSS样式和简单的页面布局。",
        price: 15,
        rating: "4.9",
        status: "已完成",
        type: "teach"
      },
      {
        title: "Java基础编程",
        description: "学习了Java语言基础、面向对象编程概念和简单的算法实现。",
        price: 20,
        rating: "4.7",
        status: "已完成",
        type: "learn"
      }
    ]);
    const switchTab = (tabId) => {
      currentTab.value = tabId;
    };
    const navigateTo = (url) => {
      common_vendor.index.navigateTo({
        url
      });
    };
    const shareProfile = () => {
      common_vendor.index.showToast({
        title: "分享功能开发中",
        icon: "none"
      });
    };
    const showRechargeModal = () => {
      common_vendor.index.showToast({
        title: "充值功能开发中",
        icon: "none"
      });
    };
    const showWithdrawModal = () => {
      common_vendor.index.showToast({
        title: "提现功能开发中",
        icon: "none"
      });
    };
    const navigateToSkillDetail = (skill, type) => {
      common_vendor.index.navigateTo({
        url: `/pages/item/item?id=${type}-${skill.title}&type=${type}&title=${encodeURIComponent(skill.title)}`
      });
    };
    const navigateToLeaderboard = () => {
      common_vendor.index.switchTab({
        url: "/pages/leaderboard/leaderboard"
      });
    };
    const loadUserData = () => {
      const newUserInfo = common_vendor.index.getStorageSync("userInfo");
      const { name, avatar } = newUserInfo;
      userInfo.avatar = avatar;
      userInfo.name = name;
      common_vendor.index.__f__("log", "at pages/profile/profile.vue:343", userInfo);
    };
    common_vendor.onMounted(() => {
      loadUserData();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: userInfo.avatar || "/static/profile/user.png",
        b: common_vendor.t(userInfo.name || "未命名"),
        c: common_vendor.t(userInfo.bio || "无"),
        d: common_assets._imports_0$4,
        e: common_vendor.t(userInfo.teachHours || 0),
        f: common_assets._imports_1$1,
        g: common_vendor.t(userInfo.learnHours || 0),
        h: common_assets._imports_2$1,
        i: common_vendor.t(userInfo.skillsCount || 0),
        j: common_assets._imports_3$1,
        k: common_vendor.t(userInfo.rating || 0),
        l: common_assets._imports_4,
        m: common_vendor.o(($event) => navigateTo("/pages/settings/settings")),
        n: common_assets._imports_5,
        o: common_vendor.o(shareProfile),
        p: common_assets._imports_6,
        q: common_vendor.t(userInfo.coins || 0),
        r: common_assets._imports_7,
        s: common_vendor.o(($event) => navigateTo("/pages/wallet/wallet")),
        t: common_assets._imports_8,
        v: common_vendor.o(showRechargeModal),
        w: common_assets._imports_9,
        x: common_vendor.o(showWithdrawModal),
        y: common_vendor.o(($event) => navigateTo("/pages/achievements/achievements")),
        z: common_vendor.f(achievements, (item, index, i0) => {
          return common_vendor.e({
            a: item.icon.startsWith("http")
          }, item.icon.startsWith("http") ? {
            b: item.icon
          } : {
            c: common_vendor.n(item.icon)
          }, {
            d: common_vendor.t(item.name),
            e: common_vendor.t(item.progress),
            f: index
          });
        }),
        A: common_assets._imports_10,
        B: common_vendor.o(navigateToLeaderboard),
        C: common_vendor.f(tabs, (tab, index, i0) => {
          return {
            a: common_vendor.t(tab.name),
            b: index,
            c: currentTab.value === tab.id ? 1 : "",
            d: common_vendor.o(($event) => switchTab(tab.id), index)
          };
        }),
        D: currentTab.value === "teach"
      }, currentTab.value === "teach" ? {
        E: common_vendor.f(teachSkills, (skill, index, i0) => {
          return {
            a: common_vendor.t(skill.status),
            b: common_vendor.t(skill.title),
            c: common_vendor.t(skill.description),
            d: common_vendor.t(skill.price),
            e: common_vendor.t(skill.matches),
            f: index,
            g: common_vendor.o(($event) => navigateToSkillDetail(skill, "teach"), index)
          };
        })
      } : {}, {
        F: currentTab.value === "learn"
      }, currentTab.value === "learn" ? {
        G: common_vendor.f(learnSkills, (skill, index, i0) => {
          return {
            a: common_vendor.t(skill.status),
            b: common_vendor.t(skill.title),
            c: common_vendor.t(skill.description),
            d: common_vendor.t(skill.price),
            e: common_vendor.t(skill.matches),
            f: index,
            g: common_vendor.o(($event) => navigateToSkillDetail(skill, "learn"), index)
          };
        })
      } : {}, {
        H: currentTab.value === "history"
      }, currentTab.value === "history" ? {
        I: common_vendor.f(historySkills, (skill, index, i0) => {
          return {
            a: common_vendor.t(skill.type === "teach" ? "我能教" : "想学习"),
            b: common_vendor.n("type-" + skill.type),
            c: common_vendor.t(skill.status),
            d: common_vendor.t(skill.title),
            e: common_vendor.t(skill.description),
            f: common_vendor.t(skill.price),
            g: common_vendor.t(skill.rating),
            h: index,
            i: common_vendor.o(($event) => navigateToSkillDetail(skill, skill.type), index)
          };
        })
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/profile.js.map
