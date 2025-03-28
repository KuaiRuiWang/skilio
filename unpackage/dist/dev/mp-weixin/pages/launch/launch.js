"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const api_user = require("../../api/user.js");
const LOGIN_TIMEOUT = 15e3;
const _sfc_main = {
  __name: "launch",
  setup(__props) {
    const isLoading = common_vendor.ref(false);
    const username = common_vendor.ref("");
    const password = common_vendor.ref("");
    const isAndroid = common_vendor.ref(false);
    const getPlatform = () => {
      try {
        const systemInfo = common_vendor.index.getSystemInfoSync();
        isAndroid.value = systemInfo.platform === "android";
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/launch/launch.vue:73", "获取平台信息失败:", e);
        isAndroid.value = false;
      }
    };
    common_vendor.onMounted(() => {
      getPlatform();
    });
    const checkLoginStatus = () => {
      const token = common_vendor.index.getStorageSync("token");
      if (token && token.trim() !== "") {
        common_vendor.index.switchTab({ url: "/pages/home/home" });
      }
    };
    const storeLocation = (longitude, latitude) => {
      common_vendor.index.setStorageSync("userLongitude", longitude);
      common_vendor.index.setStorageSync("userLatitude", latitude);
    };
    const getLocationInfo = () => {
      return new Promise((resolve, reject) => {
        common_vendor.index.getLocation({
          type: "wgs84",
          // 使用WGS84坐标系
          success: (res) => {
            storeLocation(res.longitude, res.latitude);
            resolve(res);
          },
          fail: (error) => {
            common_vendor.index.__f__("error", "at pages/launch/launch.vue:119", "定位失败", error);
            reject(error);
          }
        });
      });
    };
    const checkLocationPermission = () => {
      return new Promise((resolve, reject) => {
        const platform = common_vendor.index.getSystemInfoSync().platform;
        if (platform === "android") {
          resolve(true);
        } else {
          common_vendor.index.getSetting({
            success: (res) => {
              if (!res.authSetting["scope.userLocation"]) {
                resolve(false);
              } else {
                resolve(true);
              }
            },
            fail: (error) => {
              common_vendor.index.__f__("error", "at pages/launch/launch.vue:150", "获取设置失败", error);
              reject(error);
            }
          });
        }
      });
    };
    const requestLocationAuth = () => {
      return new Promise((resolve, reject) => {
        const platform = common_vendor.index.getSystemInfoSync().platform;
        if (platform === "android") {
          resolve();
        } else {
          common_vendor.index.authorize({
            scope: "scope.userLocation",
            success: () => {
              resolve();
            },
            fail: (error) => {
              common_vendor.index.__f__("error", "at pages/launch/launch.vue:179", "授权失败", error);
              reject(error);
            }
          });
        }
      });
    };
    const handleLocationProcess = async () => {
      try {
        const hasPermission = await checkLocationPermission();
        if (!hasPermission) {
          await requestLocationAuth();
        }
        await getLocationInfo();
        return true;
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/launch/launch.vue:204", "位置处理失败", error);
        if (common_vendor.index.getSystemInfoSync().platform === "android") {
          return false;
        }
        throw error;
      }
    };
    const handleAndroidLogin = () => {
      if (!username.value || !password.value) {
        common_vendor.index.showToast({
          title: "请输入用户名和密码",
          icon: "none",
          duration: 2e3
        });
        return;
      }
      isLoading.value = true;
      const timeoutId = setTimeout(() => {
        isLoading.value = false;
        common_vendor.index.showToast({
          title: "登录超时，请重试",
          icon: "none",
          duration: 2e3
        });
      }, LOGIN_TIMEOUT);
      const baseUrl = getApp().globalData.baseUrl;
      common_vendor.index.request({
        url: baseUrl + "/user/android-login",
        method: "POST",
        data: {
          username: username.value,
          password: password.value
        },
        success: async (res) => {
          var _a;
          clearTimeout(timeoutId);
          const token = (_a = res.data.data) == null ? void 0 : _a.token;
          if (token) {
            try {
              common_vendor.index.setStorageSync("token", token);
              await api_user.getUserInfo(true);
              await handleLocationProcess();
              common_vendor.index.switchTab({ url: "/pages/home/home" });
            } catch (error) {
              common_vendor.index.__f__("error", "at pages/launch/launch.vue:265", "登录流程失败:", error);
              common_vendor.index.showToast({
                title: "登录失败，请重试",
                icon: "none",
                duration: 2e3
              });
            }
          } else {
            common_vendor.index.showToast({
              title: "用户名或密码错误",
              icon: "none",
              duration: 2e3
            });
          }
          isLoading.value = false;
        },
        fail: (error) => {
          common_vendor.index.__f__("error", "at pages/launch/launch.vue:282", "登录请求失败:", error);
          clearTimeout(timeoutId);
          isLoading.value = false;
          common_vendor.index.showToast({
            title: "网络错误，请重试",
            icon: "none",
            duration: 2e3
          });
        }
      });
    };
    const handleWxLogin = () => {
      isLoading.value = true;
      const timeoutId = setTimeout(() => {
        isLoading.value = false;
        common_vendor.index.showToast({
          title: "登录超时，请重试",
          icon: "none",
          duration: 2e3
        });
      }, LOGIN_TIMEOUT);
      const baseUrl = getApp().globalData.baseUrl;
      common_vendor.index.login({
        provider: "weixin",
        onlyAuthorize: true,
        success: function(event) {
          const { code } = event;
          common_vendor.index.request({
            url: baseUrl + "/user/login",
            method: "POST",
            data: { code },
            success: async (res) => {
              var _a;
              clearTimeout(timeoutId);
              const token = (_a = res.data.data) == null ? void 0 : _a.token;
              if (token) {
                try {
                  common_vendor.index.setStorageSync("token", token);
                  await api_user.getUserInfo(true);
                  await handleLocationProcess();
                  common_vendor.index.switchTab({ url: "/pages/home/home" });
                } catch (error) {
                  common_vendor.index.__f__("error", "at pages/launch/launch.vue:339", "登录流程失败:", error);
                  common_vendor.index.showToast({
                    title: "登录失败，请重试",
                    icon: "none",
                    duration: 2e3
                  });
                }
              } else {
                common_vendor.index.showToast({
                  title: "登录失败，请重试",
                  icon: "none",
                  duration: 2e3
                });
              }
              isLoading.value = false;
            },
            fail: (error) => {
              common_vendor.index.__f__("error", "at pages/launch/launch.vue:356", "登录请求失败:", error);
              clearTimeout(timeoutId);
              isLoading.value = false;
              common_vendor.index.showToast({
                title: "网络错误，请重试",
                icon: "none",
                duration: 2e3
              });
            }
          });
        },
        fail: (error) => {
          common_vendor.index.__f__("error", "at pages/launch/launch.vue:368", "微信登录失败:", error);
          clearTimeout(timeoutId);
          isLoading.value = false;
          common_vendor.index.showToast({
            title: "登录失败，请重试",
            icon: "none",
            duration: 2e3
          });
        }
      });
    };
    checkLoginStatus();
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_assets._imports_0,
        b: common_assets._imports_1,
        c: common_assets._imports_2,
        d: common_assets._imports_3,
        e: isAndroid.value
      }, isAndroid.value ? {
        f: username.value,
        g: common_vendor.o(($event) => username.value = $event.detail.value),
        h: password.value,
        i: common_vendor.o(($event) => password.value = $event.detail.value),
        j: common_vendor.t(isLoading.value ? "登录中..." : "登录"),
        k: common_vendor.o(handleAndroidLogin),
        l: isLoading.value
      } : {
        m: common_vendor.t(isLoading.value ? "登录中..." : "微信一键登录"),
        n: common_vendor.o(handleWxLogin),
        o: isLoading.value
      }, {
        p: isLoading.value
      }, isLoading.value ? {} : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/launch/launch.js.map
