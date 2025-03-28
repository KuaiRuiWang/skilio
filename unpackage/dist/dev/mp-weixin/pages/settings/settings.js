"use strict";
const common_vendor = require("../../common/vendor.js");
const api_region = require("../../api/region.js");
const config_index = require("../../config/index.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  (_easycom_uni_icons2 + _easycom_uni_easyinput2)();
}
const _easycom_uni_icons = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-icons/uni-icons.js";
const _easycom_uni_easyinput = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-easyinput/uni-easyinput.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_uni_easyinput)();
}
const _sfc_main = {
  __name: "settings",
  setup(__props) {
    const activeTab = common_vendor.ref("profile-settings");
    const paymentTypeIndex = common_vendor.ref(0);
    const menuItems = [
      { id: "profile-settings", title: "个人资料", icon: "person" },
      { id: "account-settings", title: "账号安全", icon: "shield" },
      { id: "notification-settings", title: "通知设置", icon: "notification" },
      { id: "privacy-settings", title: "隐私设置", icon: "locked" },
      { id: "payment-settings", title: "支付方式", icon: "wallet" }
    ];
    const regionArray = common_vendor.ref([[], [], [], []]);
    const regionIndex = common_vendor.ref([0, 0, 0, 0]);
    const regionSelected = common_vendor.ref("");
    const regionData = common_vendor.ref({
      provinces: [],
      // 省份数据
      cities: {},
      // 城市数据，格式: { provinceId: [cities] }
      areas: {},
      // 区域数据，格式: { cityId: [areas] }
      streets: {}
      // 街道数据，格式: { areaId: [streets] }
    });
    const formData = common_vendor.reactive({
      username: "张三",
      nickname: "三儿",
      bio: "北京大学计算机科学专业大三学生，热爱编程和设计，擅长前端开发和UI设计，希望在平台上交流学习更多技能。",
      location: "",
      // 所在地信息
      occupation: "学生",
      website: "https://github.com/zhangsan",
      avatar: ""
    });
    const securityData = common_vendor.reactive({
      email: "zhangsan@example.com",
      phone: "133****5678",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
      twoFactorEnabled: false
    });
    const notificationOptions = common_vendor.reactive([
      { title: "系统通知", desc: "接收系统更新、维护和重要公告", checked: true },
      { title: "匹配提醒", desc: "有新的技能匹配时通知我", checked: true },
      { title: "消息通知", desc: "收到新消息时通知我", checked: true },
      { title: "活动推送", desc: "接收平台活动和优惠信息", checked: false },
      { title: "邮件订阅", desc: "通过邮件接收平台更新和周报", checked: false }
    ]);
    const privacyOptions = common_vendor.reactive([
      { title: "个人资料可见性", desc: "允许其他用户查看我的个人资料", checked: true },
      { title: "在线状态", desc: "向其他用户显示我的在线状态", checked: true },
      { title: "搜索可见性", desc: "允许其他用户通过搜索找到我", checked: true },
      { title: "技能展示", desc: "公开展示我的技能和评分", checked: true }
    ]);
    const paymentTypes = ["银行卡", "支付宝", "微信支付"];
    const paymentMethods = common_vendor.reactive([
      {
        name: "支付宝",
        account: "136****4567",
        icon: "wallet",
        color: "#1890ff"
      },
      {
        name: "微信支付",
        account: "张三",
        icon: "weixin",
        color: "#07c160"
      }
    ]);
    const newPayment = common_vendor.reactive({
      account: "",
      cardholder: "",
      phone: ""
    });
    const switchTab = (tabId) => {
      activeTab.value = tabId;
    };
    const saveSettings = () => {
      common_vendor.index.showToast({
        title: "设置已保存！",
        icon: "success"
      });
    };
    const cancelEdit = () => {
      common_vendor.index.navigateBack({
        delta: 1
      });
    };
    const deleteAccount = () => {
      common_vendor.index.showModal({
        title: "确认注销",
        content: "您确定要注销账号吗？此操作不可逆，所有数据将被永久删除。",
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.showToast({
              title: "申请已提交",
              icon: "success"
            });
          }
        }
      });
    };
    const toggleTwoFactor = (e) => {
      securityData.twoFactorEnabled = e.detail.value;
    };
    const toggleNotification = (index, value) => {
      notificationOptions[index].checked = value;
    };
    const togglePrivacy = (index, value) => {
      privacyOptions[index].checked = value;
    };
    const resetNotificationSettings = () => {
      notificationOptions.forEach((option) => {
        option.checked = true;
      });
    };
    const resetPrivacySettings = () => {
      privacyOptions.forEach((option) => {
        option.checked = true;
      });
    };
    const onPaymentTypeChange = (e) => {
      paymentTypeIndex.value = e.detail.value;
    };
    const unbindPayment = (index) => {
      paymentMethods.splice(index, 1);
    };
    const addPaymentMethod = () => {
      common_vendor.index.showToast({
        title: "添加成功",
        icon: "success"
      });
    };
    const changeAvatar = () => {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["original", "compressed"],
        sourceType: ["album"],
        success: function(res) {
          const tempFilePaths = res.tempFilePaths;
          common_vendor.index.uploadFile({
            url: `${config_index.config.baseUrl}/common/upload/image`,
            filePath: tempFilePaths[0],
            name: "file",
            success: (uploadFileRes) => {
              try {
                const response = JSON.parse(uploadFileRes.data);
                if (response.code === 1) {
                  const imageUrl = response.data;
                  common_vendor.index.__f__("log", "at pages/settings/settings.vue:413", imageUrl);
                  formData.avatar = imageUrl;
                  common_vendor.index.showToast({
                    title: "头像更新成功",
                    icon: "success"
                  });
                } else {
                  common_vendor.index.showToast({
                    title: response.msg || "上传失败",
                    icon: "none"
                  });
                }
              } catch (error) {
                common_vendor.index.__f__("error", "at pages/settings/settings.vue:430", "解析响应数据失败:", error);
                common_vendor.index.showToast({
                  title: "数据解析失败",
                  icon: "none"
                });
              }
            },
            fail: (error) => {
              common_vendor.index.__f__("error", "at pages/settings/settings.vue:439", "上传失败:", error);
              common_vendor.index.showToast({
                title: "上传失败，请重试",
                icon: "none"
              });
            }
          });
        },
        fail: (error) => {
          common_vendor.index.__f__("error", "at pages/settings/settings.vue:449", "选择图片失败:", error);
          common_vendor.index.showToast({
            title: "选择图片失败",
            icon: "none"
          });
        }
      });
    };
    const initRegionData = async () => {
      try {
        const res = await api_region.getAllProvinces();
        common_vendor.index.__f__("log", "at pages/settings/settings.vue:466", "省份数据响应:", res);
        if ((res == null ? void 0 : res.code) === 1 && res.data) {
          const data = res.data;
          if (Array.isArray(data.label) && Array.isArray(data.region) && data.label.length === data.region.length) {
            const provinces = data.label.map((name, index) => ({
              id: data.region[index],
              name
            }));
            regionData.value.provinces = provinces;
            regionArray.value[0] = provinces;
            if (provinces.length > 0) {
              await loadCities(provinces[0].id);
            }
            return;
          }
        }
        common_vendor.index.__f__("log", "at pages/settings/settings.vue:491", "尝试使用级联接口加载区域数据");
        await loadCascadeData();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/settings/settings.vue:494", "初始化区域数据失败:", error);
        await loadCascadeData();
      }
    };
    const loadCascadeData = async () => {
      var _a, _b, _c;
      try {
        const res = await api_region.getCascadeRegions();
        common_vendor.index.__f__("log", "at pages/settings/settings.vue:506", "级联数据响应:", res);
        const cascadeData = (res == null ? void 0 : res.code) === 1 ? res.data : res;
        if (cascadeData) {
          const provinces = processRegionData(cascadeData);
          if (provinces.length > 0) {
            regionData.value.provinces = provinces;
            regionArray.value[0] = provinces;
            const firstProvince = provinces[0];
            if (((_a = firstProvince.children) == null ? void 0 : _a.length) > 0) {
              const cities = firstProvince.children;
              regionData.value.cities[firstProvince.id] = cities;
              regionArray.value[1] = cities;
              const firstCity = cities[0];
              if (((_b = firstCity.children) == null ? void 0 : _b.length) > 0) {
                const areas = firstCity.children;
                regionData.value.areas[firstCity.id] = areas;
                regionArray.value[2] = areas;
                const firstArea = areas[0];
                if (((_c = firstArea.children) == null ? void 0 : _c.length) > 0) {
                  const streets = firstArea.children;
                  regionData.value.streets[firstArea.id] = streets;
                  regionArray.value[3] = streets;
                }
              }
            }
          }
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/settings/settings.vue:544", "加载级联数据失败:", error);
        regionArray.value = [[], [], [], []];
      }
    };
    const processRegionData = (data) => {
      if (Array.isArray(data)) {
        return data.map((item) => ({
          id: item.value || item.id,
          name: item.label || item.name,
          children: item.children ? processRegionData(item.children) : []
        }));
      }
      return [];
    };
    const loadCities = async (provinceId) => {
      try {
        if (regionData.value.cities[provinceId]) {
          regionArray.value[1] = regionData.value.cities[provinceId];
          const cities = regionData.value.cities[provinceId];
          if (cities.length > 0) {
            await loadAreas(cities[0].id);
          }
          return;
        }
        const res = await api_region.getCitiesByProvinceId(provinceId);
        common_vendor.index.__f__("log", "at pages/settings/settings.vue:587", `城市数据响应 (provinceId=${provinceId}):`, res);
        if ((res == null ? void 0 : res.code) === 1 && res.data) {
          const data = res.data;
          if (Array.isArray(data.label) && Array.isArray(data.region) && data.label.length === data.region.length) {
            const cities = data.label.map((name, index) => ({
              id: data.region[index],
              name
            }));
            regionData.value.cities[provinceId] = cities;
            regionArray.value[1] = cities;
            if (cities.length > 0) {
              await loadAreas(cities[0].id);
            }
          }
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/settings/settings.vue:611", "加载城市数据失败:", error);
        regionArray.value[1] = [];
      }
    };
    const loadAreas = async (cityId) => {
      try {
        if (regionData.value.areas[cityId]) {
          regionArray.value[2] = regionData.value.areas[cityId];
          const areas = regionData.value.areas[cityId];
          if (areas.length > 0) {
            await loadStreets(areas[0].id);
          }
          return;
        }
        const res = await api_region.getAreasByCityId(cityId);
        common_vendor.index.__f__("log", "at pages/settings/settings.vue:636", `区域数据响应 (cityId=${cityId}):`, res);
        if ((res == null ? void 0 : res.code) === 1 && res.data) {
          const data = res.data;
          if (Array.isArray(data.label) && Array.isArray(data.region) && data.label.length === data.region.length) {
            const areas = data.label.map((name, index) => ({
              id: data.region[index],
              name
            }));
            regionData.value.areas[cityId] = areas;
            regionArray.value[2] = areas;
            if (areas.length > 0) {
              await loadStreets(areas[0].id);
            }
          }
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/settings/settings.vue:660", "加载区域数据失败:", error);
        regionArray.value[2] = [];
      }
    };
    const loadStreets = async (areaId) => {
      try {
        if (regionData.value.streets[areaId]) {
          regionArray.value[3] = regionData.value.streets[areaId];
          return;
        }
        const res = await api_region.getStreetsByAreaId(areaId);
        common_vendor.index.__f__("log", "at pages/settings/settings.vue:679", `街道数据响应 (areaId=${areaId}):`, res);
        if ((res == null ? void 0 : res.code) === 1 && res.data) {
          const data = res.data;
          if (Array.isArray(data.label) && Array.isArray(data.region) && data.label.length === data.region.length) {
            const streets = data.label.map((name, index) => ({
              id: data.region[index],
              name
            }));
            regionData.value.streets[areaId] = streets;
            regionArray.value[3] = streets;
          }
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/settings/settings.vue:698", "加载街道数据失败:", error);
        regionArray.value[3] = [];
      }
    };
    const regionColumnChange = async (e) => {
      const { column, value } = e.detail;
      regionIndex.value[column] = value;
      switch (column) {
        case 0:
          if (regionArray.value[0].length > 0) {
            const provinceId = regionArray.value[0][value].id;
            await loadCities(provinceId);
            regionIndex.value[1] = 0;
            regionIndex.value[2] = 0;
            regionIndex.value[3] = 0;
          }
          break;
        case 1:
          if (regionArray.value[1].length > 0) {
            const cityId = regionArray.value[1][value].id;
            await loadAreas(cityId);
            regionIndex.value[2] = 0;
            regionIndex.value[3] = 0;
          }
          break;
        case 2:
          if (regionArray.value[2].length > 0) {
            const areaId = regionArray.value[2][value].id;
            await loadStreets(areaId);
            regionIndex.value[3] = 0;
          }
          break;
      }
    };
    const regionChange = (e) => {
      const indexes = e.detail.value;
      const province = regionArray.value[0][indexes[0]] || {};
      const city = regionArray.value[1][indexes[1]] || {};
      const area = regionArray.value[2][indexes[2]] || {};
      const street = regionArray.value[3][indexes[3]] || {};
      regionSelected.value = [
        province.name,
        city.name,
        area.name,
        street.name
      ].filter(Boolean).join(" ");
      formData.location = regionSelected.value;
    };
    common_vendor.onMounted(() => {
      const newUserInfo = common_vendor.index.getStorageSync("userInfo");
      formData.username = newUserInfo.username;
      formData.nickname = newUserInfo.name;
      formData.avatar = newUserInfo.avatar;
      securityData.email = newUserInfo.email;
      securityData.phone = newUserInfo.phone;
      initRegionData();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.f(menuItems, (item, index, i0) => {
          return {
            a: "7b58ed91-0-" + i0,
            b: common_vendor.p({
              type: item.icon,
              size: "18",
              color: activeTab.value === item.id ? "#4a6bff" : "#555"
            }),
            c: common_vendor.t(item.title),
            d: index,
            e: activeTab.value === item.id ? 1 : "",
            f: common_vendor.o(($event) => switchTab(item.id), index)
          };
        }),
        b: activeTab.value === "profile-settings"
      }, activeTab.value === "profile-settings" ? {
        c: formData.avatar || "/static/profile/user.png",
        d: common_vendor.o(changeAvatar),
        e: common_vendor.o(($event) => formData.username = $event),
        f: common_vendor.p({
          disabled: true,
          placeholder: "请输入内容",
          modelValue: formData.username
        }),
        g: formData.nickname,
        h: common_vendor.o(($event) => formData.nickname = $event.detail.value),
        i: formData.bio,
        j: common_vendor.o(($event) => formData.bio = $event.detail.value),
        k: common_vendor.t(regionSelected.value || "请选择所在地"),
        l: regionIndex.value,
        m: regionArray.value,
        n: common_vendor.o(regionColumnChange),
        o: common_vendor.o(regionChange),
        p: formData.occupation,
        q: common_vendor.o(($event) => formData.occupation = $event.detail.value),
        r: formData.website,
        s: common_vendor.o(($event) => formData.website = $event.detail.value),
        t: common_vendor.o(cancelEdit),
        v: common_vendor.o(saveSettings)
      } : {}, {
        w: activeTab.value === "account-settings"
      }, activeTab.value === "account-settings" ? {
        x: securityData.email,
        y: common_vendor.o(($event) => securityData.email = $event.detail.value),
        z: securityData.phone,
        A: common_vendor.o(($event) => securityData.phone = $event.detail.value),
        B: securityData.currentPassword,
        C: common_vendor.o(($event) => securityData.currentPassword = $event.detail.value),
        D: securityData.newPassword,
        E: common_vendor.o(($event) => securityData.newPassword = $event.detail.value),
        F: securityData.confirmPassword,
        G: common_vendor.o(($event) => securityData.confirmPassword = $event.detail.value),
        H: securityData.twoFactorEnabled,
        I: common_vendor.o(toggleTwoFactor),
        J: common_vendor.o(cancelEdit),
        K: common_vendor.o(saveSettings)
      } : {}, {
        L: activeTab.value === "notification-settings"
      }, activeTab.value === "notification-settings" ? {
        M: common_vendor.f(notificationOptions, (option, index, i0) => {
          return {
            a: common_vendor.t(option.title),
            b: common_vendor.t(option.desc),
            c: option.checked,
            d: common_vendor.o((e) => toggleNotification(index, e.detail.value), index),
            e: index
          };
        }),
        N: common_vendor.o(resetNotificationSettings),
        O: common_vendor.o(saveSettings)
      } : {}, {
        P: activeTab.value === "privacy-settings"
      }, activeTab.value === "privacy-settings" ? {
        Q: common_vendor.f(privacyOptions, (option, index, i0) => {
          return {
            a: common_vendor.t(option.title),
            b: common_vendor.t(option.desc),
            c: option.checked,
            d: common_vendor.o((e) => togglePrivacy(index, e.detail.value), index),
            e: index
          };
        }),
        R: common_vendor.o(resetPrivacySettings),
        S: common_vendor.o(saveSettings)
      } : {}, {
        T: activeTab.value === "payment-settings"
      }, activeTab.value === "payment-settings" ? {
        U: common_vendor.f(paymentMethods, (payment, index, i0) => {
          return {
            a: "7b58ed91-2-" + i0,
            b: common_vendor.p({
              type: payment.icon,
              size: "24",
              color: payment.color
            }),
            c: common_vendor.t(payment.name),
            d: common_vendor.t(payment.account),
            e: common_vendor.o(($event) => unbindPayment(index), index),
            f: index
          };
        }),
        V: common_vendor.t(paymentTypes[paymentTypeIndex.value]),
        W: paymentTypeIndex.value,
        X: paymentTypes,
        Y: common_vendor.o(onPaymentTypeChange),
        Z: newPayment.account,
        aa: common_vendor.o(($event) => newPayment.account = $event.detail.value),
        ab: newPayment.cardholder,
        ac: common_vendor.o(($event) => newPayment.cardholder = $event.detail.value),
        ad: newPayment.phone,
        ae: common_vendor.o(($event) => newPayment.phone = $event.detail.value),
        af: common_vendor.o(cancelEdit),
        ag: common_vendor.o(addPaymentMethod)
      } : {}, {
        ah: common_vendor.o(deleteAccount)
      });
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/settings/settings.js.map
