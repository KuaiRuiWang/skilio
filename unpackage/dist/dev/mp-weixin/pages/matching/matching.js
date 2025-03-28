"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      activeTab: "all",
      filterIndex: 0,
      source: "",
      teachList: [
        // 示例数据
        {
          id: 1,
          skill: "Vue.js前端开发",
          matchRate: 98,
          tags: ["前端开发", "Vue.js"],
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
          name: "陈小明",
          bio: "计算机专业学生，希望系统学习Vue.js框架"
        }
      ],
      learnList: [],
      showEmpty: false,
      pageTitle: "",
      pageDescription: ""
    };
  },
  onLoad(options) {
    if (options.tab) {
      this.activeTab = options.tab;
    }
    if (options.source) {
      this.source = options.source;
      this.setPageHeaderBySource(options.source);
      this.loadDataBySource(options.source);
    } else {
      this.setDefaultPageHeader();
      this.loadDefaultData();
    }
  },
  methods: {
    // 根据来源设置页面标题和描述
    setPageHeaderBySource(source) {
      if (source === "recommended") {
        this.pageTitle = "推荐技能匹配";
        this.pageDescription = "为你精选的推荐技能和优质导师";
      } else if (source === "popular") {
        this.pageTitle = "热门想学技能";
        this.pageDescription = "当前最受欢迎的学习需求";
      } else {
        this.setDefaultPageHeader();
      }
    },
    // 设置默认页面标题和描述
    setDefaultPageHeader() {
      this.pageTitle = "为你找到的技能匹配";
      this.pageDescription = "根据你的技能需求和偏好推荐以下匹配";
    },
    // 根据来源加载相应的数据
    loadDataBySource(source) {
      if (source === "recommended") {
        this.loadRecommendedData();
      } else if (source === "popular") {
        this.loadPopularData();
      } else {
        this.loadDefaultData();
      }
    },
    // 加载推荐数据
    loadRecommendedData() {
      common_vendor.index.__f__("log", "at pages/matching/matching.vue:212", "Loading recommended data...");
    },
    // 加载热门数据
    loadPopularData() {
      common_vendor.index.__f__("log", "at pages/matching/matching.vue:218", "Loading popular data...");
    },
    // 加载默认数据
    loadDefaultData() {
      common_vendor.index.__f__("log", "at pages/matching/matching.vue:224", "Loading default data...");
    },
    switchTab(tab) {
      this.activeTab = tab;
      this.checkEmptyState();
    },
    selectFilter(index) {
      this.filterIndex = index;
      this.checkEmptyState();
    },
    checkEmptyState() {
      this.showEmpty = false;
    },
    navigateToDetail(item) {
      common_vendor.index.navigateTo({
        url: `/pages/skill/detail?id=${item.id}&type=${item.type}`
      });
    },
    viewDetail(item) {
    },
    contactUser(item) {
      common_vendor.index.navigateTo({
        url: `/pages/chat/contact?id=${item.id}`
      });
    },
    publishSkill() {
      common_vendor.index.navigateTo({
        url: "/pages/skill/publish"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.pageTitle),
    b: common_vendor.t($data.pageDescription),
    c: $data.activeTab === "all" ? 1 : "",
    d: common_vendor.o(($event) => $options.switchTab("all")),
    e: $data.activeTab === "teach" ? 1 : "",
    f: common_vendor.o(($event) => $options.switchTab("teach")),
    g: $data.activeTab === "learn" ? 1 : "",
    h: common_vendor.o(($event) => $options.switchTab("learn")),
    i: $data.filterIndex === 0 ? 1 : "",
    j: common_vendor.o(($event) => $options.selectFilter(0)),
    k: $data.filterIndex === 1 ? 1 : "",
    l: common_vendor.o(($event) => $options.selectFilter(1)),
    m: $data.filterIndex === 2 ? 1 : "",
    n: common_vendor.o(($event) => $options.selectFilter(2)),
    o: $data.filterIndex === 3 ? 1 : "",
    p: common_vendor.o(($event) => $options.selectFilter(3)),
    q: $data.activeTab === "all" || $data.activeTab === "teach"
  }, $data.activeTab === "all" || $data.activeTab === "teach" ? {
    r: common_vendor.f($data.teachList, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.matchRate),
        b: common_vendor.t(item.skill),
        c: common_vendor.f(item.tags, (tag, index, i1) => {
          return {
            a: common_vendor.t(tag),
            b: index
          };
        }),
        d: item.avatar,
        e: common_vendor.t(item.name),
        f: common_vendor.t(item.bio),
        g: common_vendor.o(($event) => $options.viewDetail(item), item.id),
        h: common_vendor.o(($event) => $options.contactUser(item), item.id),
        i: item.id,
        j: common_vendor.o(($event) => $options.navigateToDetail(item), item.id)
      };
    }),
    s: _ctx.$index * 0.1 + "s"
  } : {}, {
    t: $data.activeTab === "all" || $data.activeTab === "learn"
  }, $data.activeTab === "all" || $data.activeTab === "learn" ? {
    v: common_vendor.f($data.learnList, (item, k0, i0) => {
      return {
        a: item.id,
        b: common_vendor.o(($event) => $options.navigateToDetail(item), item.id)
      };
    }),
    w: _ctx.$index * 0.1 + "s"
  } : {}, {
    x: $data.showEmpty
  }, $data.showEmpty ? {
    y: common_vendor.o((...args) => $options.publishSkill && $options.publishSkill(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/matching/matching.js.map
