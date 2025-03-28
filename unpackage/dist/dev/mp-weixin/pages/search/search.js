"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "search",
  setup(__props) {
    const searchQuery = common_vendor.ref("");
    const currentTab = common_vendor.ref("all");
    const searchHistory = common_vendor.ref(["Vue.js", "吉他", "英语口语", "Python"]);
    const hotSearches = common_vendor.ref(["前端开发", "UI设计", "英语学习", "健身指导", "摄影技巧"]);
    const tabs = [
      { label: "全部", value: "all" },
      { label: "技能", value: "skills" },
      { label: "用户", value: "users" }
    ];
    const searchResults = common_vendor.ref([
      {
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        title: "Vue.js前端开发入门到精通",
        description: "3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。",
        type: "teach",
        typeText: "我能教",
        userImage: "https://randomuser.me/api/portraits/men/42.jpg",
        userName: "张开发",
        price: 20
      }
      // 更多搜索结果...
    ]);
    const handleSearch = () => {
      if (!searchQuery.value.trim())
        return;
      if (!searchHistory.value.includes(searchQuery.value)) {
        searchHistory.value.unshift(searchQuery.value);
        if (searchHistory.value.length > 10) {
          searchHistory.value.pop();
        }
      }
    };
    const getUrlQuery = () => {
      const pages = getCurrentPages();
      const currentPage = pages[pages.length - 1];
      const query = currentPage.options.query;
      if (query) {
        searchQuery.value = decodeURIComponent(query);
        handleSearch();
      }
    };
    common_vendor.onLoad(() => {
      getUrlQuery();
    });
    const clearHistory = () => {
      searchHistory.value = [];
    };
    const searchHistoryItem = (item) => {
      searchQuery.value = item;
      handleSearch();
    };
    const searchHotItem = (item) => {
      searchQuery.value = item;
      handleSearch();
    };
    const switchTab = (tab) => {
      currentTab.value = tab;
    };
    const goBack = () => {
      common_vendor.index.navigateBack();
    };
    const goToSkillDetail = (skill) => {
      common_vendor.index.navigateTo({
        url: `/pages/item/item?id=${encodeURIComponent(skill.id || "1")}&image=${encodeURIComponent(skill.image)}&title=${encodeURIComponent(skill.title)}&description=${encodeURIComponent(skill.description)}&type=${skill.type}&userImage=${encodeURIComponent(skill.userImage)}&userName=${encodeURIComponent(skill.userName)}&price=${skill.price}`
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_assets._imports_0$2,
        b: common_vendor.o(handleSearch),
        c: searchQuery.value,
        d: common_vendor.o(($event) => searchQuery.value = $event.detail.value),
        e: common_vendor.o(goBack),
        f: !searchQuery.value && searchHistory.value.length > 0
      }, !searchQuery.value && searchHistory.value.length > 0 ? {
        g: common_vendor.o(clearHistory),
        h: common_vendor.f(searchHistory.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index,
            c: common_vendor.o(($event) => searchHistoryItem(item), index)
          };
        })
      } : {}, {
        i: !searchQuery.value
      }, !searchQuery.value ? {
        j: common_vendor.f(hotSearches.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index,
            c: common_vendor.o(($event) => searchHotItem(item), index)
          };
        })
      } : {}, {
        k: searchQuery.value
      }, searchQuery.value ? {
        l: common_vendor.f(tabs, (tab, k0, i0) => {
          return {
            a: common_vendor.t(tab.label),
            b: tab.value,
            c: common_vendor.n(currentTab.value === tab.value ? "active" : ""),
            d: common_vendor.o(($event) => switchTab(tab.value), tab.value)
          };
        }),
        m: common_vendor.f(searchResults.value, (skill, index, i0) => {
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
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/search/search.js.map
