"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "achievements",
  setup(__props) {
    const completedAchievements = common_vendor.ref([
      {
        title: "初入江湖",
        description: "完成第一次技能交换",
        icon: "star-filled",
        date: "2023-09-15",
        reward: 20
      },
      {
        title: "社交达人",
        description: "关注 10 位用户",
        icon: "personadd-filled",
        date: "2023-09-20",
        reward: 30
      },
      {
        title: "知识启蒙",
        description: "发布第一个技能教学",
        icon: "book",
        date: "2023-09-25",
        reward: 50
      },
      {
        title: "热心评价",
        description: "给 5 个技能交换评分",
        icon: "chat",
        date: "2023-10-05",
        reward: 15
      },
      {
        title: "坚持不懈",
        description: "连续登录 7 天",
        icon: "calendar",
        date: "2023-10-10",
        reward: 15
      }
    ]);
    const inProgressAchievements = common_vendor.ref([
      {
        title: "备受好评",
        description: "获得 10 个五星评价",
        icon: "medal",
        current: 7,
        total: 10,
        progressPercent: 70,
        reward: 50
      },
      {
        title: "技能传授者",
        description: "完成 5 次技能教学",
        icon: "staff",
        current: 3,
        total: 5,
        progressPercent: 60,
        reward: 60
      },
      {
        title: "技能多面手",
        description: "在 3 个不同领域发布技能",
        icon: "star",
        current: 1,
        total: 3,
        progressPercent: 33,
        reward: 40
      },
      {
        title: "学习先锋",
        description: "学习 10 种不同技能",
        icon: "folder",
        current: 2,
        total: 10,
        progressPercent: 20,
        reward: 80
      }
    ]);
    const lockedAchievements = common_vendor.ref([
      {
        title: "超级导师",
        description: "累计教授超过 50 小时",
        icon: "lock",
        current: 12,
        total: 50,
        progressPercent: 24,
        status: "进行中 (12/50)",
        reward: 100
      },
      {
        title: "终身学习者",
        description: "累计学习超过 100 小时",
        icon: "lock",
        current: 8,
        total: 100,
        progressPercent: 8,
        status: "进行中 (8/100)",
        reward: 150
      },
      {
        title: "推广大使",
        description: "成功邀请 5 名好友注册平台",
        icon: "lock",
        current: 0,
        total: 5,
        progressPercent: 0,
        status: "未开始 (0/5)",
        reward: 200
      }
    ]);
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(completedAchievements.value, (item, index, i0) => {
          return {
            a: "5b982731-0-" + i0,
            b: common_vendor.p({
              type: item.icon,
              size: "30",
              color: "#4a6bff"
            }),
            c: common_vendor.t(item.title),
            d: common_vendor.t(item.description),
            e: common_vendor.t(item.date),
            f: common_vendor.t(item.reward),
            g: index
          };
        }),
        b: common_vendor.f(inProgressAchievements.value, (item, index, i0) => {
          return {
            a: "5b982731-1-" + i0,
            b: common_vendor.p({
              type: item.icon,
              size: "30",
              color: "#4a6bff"
            }),
            c: common_vendor.t(item.title),
            d: common_vendor.t(item.description),
            e: item.progressPercent + "%",
            f: common_vendor.t(item.current),
            g: common_vendor.t(item.total),
            h: common_vendor.t(item.reward),
            i: index
          };
        }),
        c: common_vendor.f(lockedAchievements.value, (item, index, i0) => {
          return {
            a: "5b982731-2-" + i0,
            b: common_vendor.t(item.title),
            c: common_vendor.t(item.description),
            d: item.progressPercent + "%",
            e: common_vendor.t(item.status),
            f: common_vendor.t(item.reward),
            g: index
          };
        }),
        d: common_vendor.p({
          type: "lock",
          size: "30",
          color: "#ccc"
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/achievements/achievements.js.map
