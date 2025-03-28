"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "leaderboard",
  setup(__props) {
    const activeTab = common_vendor.ref("teaching");
    common_vendor.ref(120);
    const switchTab = (tab) => {
      activeTab.value = tab;
    };
    const getRankClass = (rank) => {
      if (rank === 1)
        return "rank-1";
      if (rank === 2)
        return "rank-2";
      if (rank === 3)
        return "rank-3";
      return "rank-other";
    };
    const teachingLeaderboard = common_vendor.ref([
      {
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        name: "林小美",
        level: "Lv.8",
        score: 238,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/22.jpg",
        name: "张大山",
        level: "Lv.7",
        score: 186,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/29.jpg",
        name: "王小琳",
        level: "Lv.6",
        score: 153,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/76.jpg",
        name: "刘天成",
        level: "Lv.6",
        score: 142,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/12.jpg",
        name: "赵小颖",
        level: "Lv.5",
        score: 128,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        name: "我",
        level: "Lv.3",
        score: 37,
        isMe: true
      }
    ]);
    const learningLeaderboard = common_vendor.ref([
      {
        avatar: "https://randomuser.me/api/portraits/men/28.jpg",
        name: "陈学者",
        level: "Lv.9",
        score: 312,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/28.jpg",
        name: "黄学习",
        level: "Lv.8",
        score: 278,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/48.jpg",
        name: "王勤奋",
        level: "Lv.7",
        score: 245,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/48.jpg",
        name: "李进步",
        level: "Lv.7",
        score: 221,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        name: "我",
        level: "Lv.4",
        score: 76,
        isMe: true
      }
    ]);
    const ratingLeaderboard = common_vendor.ref([
      {
        avatar: "https://randomuser.me/api/portraits/women/33.jpg",
        name: "周优质",
        level: "4.98",
        score: 4.98,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/33.jpg",
        name: "张优秀",
        level: "4.96",
        score: 4.96,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/53.jpg",
        name: "李卓越",
        level: "4.95",
        score: 4.95,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/53.jpg",
        name: "王专业",
        level: "4.93",
        score: 4.93,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        name: "我",
        level: "4.8",
        score: 4.8,
        isMe: true
      }
    ]);
    const skillsLeaderboard = common_vendor.ref([
      {
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        name: "吴多才",
        level: "技能大师",
        score: 32,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/45.jpg",
        name: "郑全能",
        level: "技能专家",
        score: 28,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/55.jpg",
        name: "陈博学",
        level: "技能专家",
        score: 25,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/55.jpg",
        name: "黄多艺",
        level: "技能专家",
        score: 22,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        name: "我",
        level: "技能爱好者",
        score: 5,
        isMe: true
      }
    ]);
    const coinsLeaderboard = common_vendor.ref([
      {
        avatar: "https://randomuser.me/api/portraits/men/88.jpg",
        name: "钱富豪",
        level: "技能币大亨",
        score: 2580,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/88.jpg",
        name: "宋富有",
        level: "技能币大亨",
        score: 2350,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/66.jpg",
        name: "吕财主",
        level: "技能币富豪",
        score: 1980,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/66.jpg",
        name: "刘资本",
        level: "技能币富豪",
        score: 1650,
        isMe: false
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        name: "我",
        level: "技能币积累者",
        score: 120,
        isMe: true
      }
    ]);
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: activeTab.value === "teaching" ? 1 : "",
        b: common_vendor.o(($event) => switchTab("teaching")),
        c: activeTab.value === "learning" ? 1 : "",
        d: common_vendor.o(($event) => switchTab("learning")),
        e: activeTab.value === "rating" ? 1 : "",
        f: common_vendor.o(($event) => switchTab("rating")),
        g: activeTab.value === "skills" ? 1 : "",
        h: common_vendor.o(($event) => switchTab("skills")),
        i: activeTab.value === "coins" ? 1 : "",
        j: common_vendor.o(($event) => switchTab("coins")),
        k: activeTab.value === "teaching"
      }, activeTab.value === "teaching" ? {
        l: common_vendor.f(teachingLeaderboard.value, (item, index, i0) => {
          return {
            a: common_vendor.t(index + 1),
            b: common_vendor.n(getRankClass(index + 1)),
            c: item.avatar,
            d: common_vendor.t(item.name),
            e: common_vendor.t(item.level),
            f: common_vendor.t(item.score),
            g: index,
            h: item.isMe ? 1 : ""
          };
        })
      } : {}, {
        m: activeTab.value === "learning"
      }, activeTab.value === "learning" ? {
        n: common_vendor.f(learningLeaderboard.value, (item, index, i0) => {
          return {
            a: common_vendor.t(index + 1),
            b: common_vendor.n(getRankClass(index + 1)),
            c: item.avatar,
            d: common_vendor.t(item.name),
            e: common_vendor.t(item.level),
            f: common_vendor.t(item.score),
            g: index,
            h: item.isMe ? 1 : ""
          };
        })
      } : {}, {
        o: activeTab.value === "rating"
      }, activeTab.value === "rating" ? {
        p: common_vendor.f(ratingLeaderboard.value, (item, index, i0) => {
          return {
            a: common_vendor.t(index + 1),
            b: common_vendor.n(getRankClass(index + 1)),
            c: item.avatar,
            d: common_vendor.t(item.name),
            e: common_vendor.t(item.level),
            f: common_vendor.t(item.score),
            g: index,
            h: item.isMe ? 1 : ""
          };
        })
      } : {}, {
        q: activeTab.value === "skills"
      }, activeTab.value === "skills" ? {
        r: common_vendor.f(skillsLeaderboard.value, (item, index, i0) => {
          return {
            a: common_vendor.t(index + 1),
            b: common_vendor.n(getRankClass(index + 1)),
            c: item.avatar,
            d: common_vendor.t(item.name),
            e: common_vendor.t(item.level),
            f: common_vendor.t(item.score),
            g: index,
            h: item.isMe ? 1 : ""
          };
        })
      } : {}, {
        s: activeTab.value === "coins"
      }, activeTab.value === "coins" ? {
        t: common_vendor.f(coinsLeaderboard.value, (item, index, i0) => {
          return {
            a: common_vendor.t(index + 1),
            b: common_vendor.n(getRankClass(index + 1)),
            c: item.avatar,
            d: common_vendor.t(item.name),
            e: common_vendor.t(item.level),
            f: common_vendor.t(item.score),
            g: index,
            h: item.isMe ? 1 : ""
          };
        })
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/leaderboard/leaderboard.js.map
