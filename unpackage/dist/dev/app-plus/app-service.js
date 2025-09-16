if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const ON_SHOW = "onShow";
  const ON_LOAD = "onLoad";
  const ON_UNLOAD = "onUnload";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  function resolveEasycom(component, easycom2) {
    return typeof component === "string" ? easycom2 : component;
  }
  const createHook = (lifecycle) => (hook, target = vue.getCurrentInstance()) => {
    !vue.isInSSRComponentSetup && vue.injectHook(lifecycle, hook, target);
  };
  const onShow = /* @__PURE__ */ createHook(ON_SHOW);
  const onLoad = /* @__PURE__ */ createHook(ON_LOAD);
  const onUnload = /* @__PURE__ */ createHook(ON_UNLOAD);
  const fontData = [
    {
      "font_class": "arrow-down",
      "unicode": ""
    },
    {
      "font_class": "arrow-left",
      "unicode": ""
    },
    {
      "font_class": "arrow-right",
      "unicode": ""
    },
    {
      "font_class": "arrow-up",
      "unicode": ""
    },
    {
      "font_class": "auth",
      "unicode": ""
    },
    {
      "font_class": "auth-filled",
      "unicode": ""
    },
    {
      "font_class": "back",
      "unicode": ""
    },
    {
      "font_class": "bars",
      "unicode": ""
    },
    {
      "font_class": "calendar",
      "unicode": ""
    },
    {
      "font_class": "calendar-filled",
      "unicode": ""
    },
    {
      "font_class": "camera",
      "unicode": ""
    },
    {
      "font_class": "camera-filled",
      "unicode": ""
    },
    {
      "font_class": "cart",
      "unicode": ""
    },
    {
      "font_class": "cart-filled",
      "unicode": ""
    },
    {
      "font_class": "chat",
      "unicode": ""
    },
    {
      "font_class": "chat-filled",
      "unicode": ""
    },
    {
      "font_class": "chatboxes",
      "unicode": ""
    },
    {
      "font_class": "chatboxes-filled",
      "unicode": ""
    },
    {
      "font_class": "chatbubble",
      "unicode": ""
    },
    {
      "font_class": "chatbubble-filled",
      "unicode": ""
    },
    {
      "font_class": "checkbox",
      "unicode": ""
    },
    {
      "font_class": "checkbox-filled",
      "unicode": ""
    },
    {
      "font_class": "checkmarkempty",
      "unicode": ""
    },
    {
      "font_class": "circle",
      "unicode": ""
    },
    {
      "font_class": "circle-filled",
      "unicode": ""
    },
    {
      "font_class": "clear",
      "unicode": ""
    },
    {
      "font_class": "close",
      "unicode": ""
    },
    {
      "font_class": "closeempty",
      "unicode": ""
    },
    {
      "font_class": "cloud-download",
      "unicode": ""
    },
    {
      "font_class": "cloud-download-filled",
      "unicode": ""
    },
    {
      "font_class": "cloud-upload",
      "unicode": ""
    },
    {
      "font_class": "cloud-upload-filled",
      "unicode": ""
    },
    {
      "font_class": "color",
      "unicode": ""
    },
    {
      "font_class": "color-filled",
      "unicode": ""
    },
    {
      "font_class": "compose",
      "unicode": ""
    },
    {
      "font_class": "contact",
      "unicode": ""
    },
    {
      "font_class": "contact-filled",
      "unicode": ""
    },
    {
      "font_class": "down",
      "unicode": ""
    },
    {
      "font_class": "bottom",
      "unicode": ""
    },
    {
      "font_class": "download",
      "unicode": ""
    },
    {
      "font_class": "download-filled",
      "unicode": ""
    },
    {
      "font_class": "email",
      "unicode": ""
    },
    {
      "font_class": "email-filled",
      "unicode": ""
    },
    {
      "font_class": "eye",
      "unicode": ""
    },
    {
      "font_class": "eye-filled",
      "unicode": ""
    },
    {
      "font_class": "eye-slash",
      "unicode": ""
    },
    {
      "font_class": "eye-slash-filled",
      "unicode": ""
    },
    {
      "font_class": "fire",
      "unicode": ""
    },
    {
      "font_class": "fire-filled",
      "unicode": ""
    },
    {
      "font_class": "flag",
      "unicode": ""
    },
    {
      "font_class": "flag-filled",
      "unicode": ""
    },
    {
      "font_class": "folder-add",
      "unicode": ""
    },
    {
      "font_class": "folder-add-filled",
      "unicode": ""
    },
    {
      "font_class": "font",
      "unicode": ""
    },
    {
      "font_class": "forward",
      "unicode": ""
    },
    {
      "font_class": "gear",
      "unicode": ""
    },
    {
      "font_class": "gear-filled",
      "unicode": ""
    },
    {
      "font_class": "gift",
      "unicode": ""
    },
    {
      "font_class": "gift-filled",
      "unicode": ""
    },
    {
      "font_class": "hand-down",
      "unicode": ""
    },
    {
      "font_class": "hand-down-filled",
      "unicode": ""
    },
    {
      "font_class": "hand-up",
      "unicode": ""
    },
    {
      "font_class": "hand-up-filled",
      "unicode": ""
    },
    {
      "font_class": "headphones",
      "unicode": ""
    },
    {
      "font_class": "heart",
      "unicode": ""
    },
    {
      "font_class": "heart-filled",
      "unicode": ""
    },
    {
      "font_class": "help",
      "unicode": ""
    },
    {
      "font_class": "help-filled",
      "unicode": ""
    },
    {
      "font_class": "home",
      "unicode": ""
    },
    {
      "font_class": "home-filled",
      "unicode": ""
    },
    {
      "font_class": "image",
      "unicode": ""
    },
    {
      "font_class": "image-filled",
      "unicode": ""
    },
    {
      "font_class": "images",
      "unicode": ""
    },
    {
      "font_class": "images-filled",
      "unicode": ""
    },
    {
      "font_class": "info",
      "unicode": ""
    },
    {
      "font_class": "info-filled",
      "unicode": ""
    },
    {
      "font_class": "left",
      "unicode": ""
    },
    {
      "font_class": "link",
      "unicode": ""
    },
    {
      "font_class": "list",
      "unicode": ""
    },
    {
      "font_class": "location",
      "unicode": ""
    },
    {
      "font_class": "location-filled",
      "unicode": ""
    },
    {
      "font_class": "locked",
      "unicode": ""
    },
    {
      "font_class": "locked-filled",
      "unicode": ""
    },
    {
      "font_class": "loop",
      "unicode": ""
    },
    {
      "font_class": "mail-open",
      "unicode": ""
    },
    {
      "font_class": "mail-open-filled",
      "unicode": ""
    },
    {
      "font_class": "map",
      "unicode": ""
    },
    {
      "font_class": "map-filled",
      "unicode": ""
    },
    {
      "font_class": "map-pin",
      "unicode": ""
    },
    {
      "font_class": "map-pin-ellipse",
      "unicode": ""
    },
    {
      "font_class": "medal",
      "unicode": ""
    },
    {
      "font_class": "medal-filled",
      "unicode": ""
    },
    {
      "font_class": "mic",
      "unicode": ""
    },
    {
      "font_class": "mic-filled",
      "unicode": ""
    },
    {
      "font_class": "micoff",
      "unicode": ""
    },
    {
      "font_class": "micoff-filled",
      "unicode": ""
    },
    {
      "font_class": "minus",
      "unicode": ""
    },
    {
      "font_class": "minus-filled",
      "unicode": ""
    },
    {
      "font_class": "more",
      "unicode": ""
    },
    {
      "font_class": "more-filled",
      "unicode": ""
    },
    {
      "font_class": "navigate",
      "unicode": ""
    },
    {
      "font_class": "navigate-filled",
      "unicode": ""
    },
    {
      "font_class": "notification",
      "unicode": ""
    },
    {
      "font_class": "notification-filled",
      "unicode": ""
    },
    {
      "font_class": "paperclip",
      "unicode": ""
    },
    {
      "font_class": "paperplane",
      "unicode": ""
    },
    {
      "font_class": "paperplane-filled",
      "unicode": ""
    },
    {
      "font_class": "person",
      "unicode": ""
    },
    {
      "font_class": "person-filled",
      "unicode": ""
    },
    {
      "font_class": "personadd",
      "unicode": ""
    },
    {
      "font_class": "personadd-filled",
      "unicode": ""
    },
    {
      "font_class": "personadd-filled-copy",
      "unicode": ""
    },
    {
      "font_class": "phone",
      "unicode": ""
    },
    {
      "font_class": "phone-filled",
      "unicode": ""
    },
    {
      "font_class": "plus",
      "unicode": ""
    },
    {
      "font_class": "plus-filled",
      "unicode": ""
    },
    {
      "font_class": "plusempty",
      "unicode": ""
    },
    {
      "font_class": "pulldown",
      "unicode": ""
    },
    {
      "font_class": "pyq",
      "unicode": ""
    },
    {
      "font_class": "qq",
      "unicode": ""
    },
    {
      "font_class": "redo",
      "unicode": ""
    },
    {
      "font_class": "redo-filled",
      "unicode": ""
    },
    {
      "font_class": "refresh",
      "unicode": ""
    },
    {
      "font_class": "refresh-filled",
      "unicode": ""
    },
    {
      "font_class": "refreshempty",
      "unicode": ""
    },
    {
      "font_class": "reload",
      "unicode": ""
    },
    {
      "font_class": "right",
      "unicode": ""
    },
    {
      "font_class": "scan",
      "unicode": ""
    },
    {
      "font_class": "search",
      "unicode": ""
    },
    {
      "font_class": "settings",
      "unicode": ""
    },
    {
      "font_class": "settings-filled",
      "unicode": ""
    },
    {
      "font_class": "shop",
      "unicode": ""
    },
    {
      "font_class": "shop-filled",
      "unicode": ""
    },
    {
      "font_class": "smallcircle",
      "unicode": ""
    },
    {
      "font_class": "smallcircle-filled",
      "unicode": ""
    },
    {
      "font_class": "sound",
      "unicode": ""
    },
    {
      "font_class": "sound-filled",
      "unicode": ""
    },
    {
      "font_class": "spinner-cycle",
      "unicode": ""
    },
    {
      "font_class": "staff",
      "unicode": ""
    },
    {
      "font_class": "staff-filled",
      "unicode": ""
    },
    {
      "font_class": "star",
      "unicode": ""
    },
    {
      "font_class": "star-filled",
      "unicode": ""
    },
    {
      "font_class": "starhalf",
      "unicode": ""
    },
    {
      "font_class": "trash",
      "unicode": ""
    },
    {
      "font_class": "trash-filled",
      "unicode": ""
    },
    {
      "font_class": "tune",
      "unicode": ""
    },
    {
      "font_class": "tune-filled",
      "unicode": ""
    },
    {
      "font_class": "undo",
      "unicode": ""
    },
    {
      "font_class": "undo-filled",
      "unicode": ""
    },
    {
      "font_class": "up",
      "unicode": ""
    },
    {
      "font_class": "top",
      "unicode": ""
    },
    {
      "font_class": "upload",
      "unicode": ""
    },
    {
      "font_class": "upload-filled",
      "unicode": ""
    },
    {
      "font_class": "videocam",
      "unicode": ""
    },
    {
      "font_class": "videocam-filled",
      "unicode": ""
    },
    {
      "font_class": "vip",
      "unicode": ""
    },
    {
      "font_class": "vip-filled",
      "unicode": ""
    },
    {
      "font_class": "wallet",
      "unicode": ""
    },
    {
      "font_class": "wallet-filled",
      "unicode": ""
    },
    {
      "font_class": "weibo",
      "unicode": ""
    },
    {
      "font_class": "weixin",
      "unicode": ""
    }
  ];
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const getVal = (val) => {
    const reg = /^[0-9]*$/g;
    return typeof val === "number" || reg.test(val) ? val + "px" : val;
  };
  const _sfc_main$m = {
    name: "UniIcons",
    emits: ["click"],
    props: {
      type: {
        type: String,
        default: ""
      },
      color: {
        type: String,
        default: "#333333"
      },
      size: {
        type: [Number, String],
        default: 16
      },
      customPrefix: {
        type: String,
        default: ""
      },
      fontFamily: {
        type: String,
        default: ""
      }
    },
    data() {
      return {
        icons: fontData
      };
    },
    computed: {
      unicode() {
        let code = this.icons.find((v2) => v2.font_class === this.type);
        if (code) {
          return code.unicode;
        }
        return "";
      },
      iconSize() {
        return getVal(this.size);
      },
      styleObj() {
        if (this.fontFamily !== "") {
          return `color: ${this.color}; font-size: ${this.iconSize}; font-family: ${this.fontFamily};`;
        }
        return `color: ${this.color}; font-size: ${this.iconSize};`;
      }
    },
    methods: {
      _onClick() {
        this.$emit("click");
      }
    }
  };
  function _sfc_render$l(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "text",
      {
        style: vue.normalizeStyle($options.styleObj),
        class: vue.normalizeClass(["uni-icons", ["uniui-" + $props.type, $props.customPrefix, $props.customPrefix ? $props.type : ""]]),
        onClick: _cache[0] || (_cache[0] = (...args) => $options._onClick && $options._onClick(...args))
      },
      [
        vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
      ],
      6
      /* CLASS, STYLE */
    );
  }
  const __easycom_0$2 = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["render", _sfc_render$l], ["__scopeId", "data-v-946bce22"], ["__file", "D:/vue/skilio-uni-app/node_modules/@dcloudio/uni-ui/lib/uni-icons/uni-icons.vue"]]);
  const localHost = "10.172.156.130:8080";
  const env = {
    dev: {
      baseUrl: "http://" + localHost,
      wsUrl: "ws://" + localHost
    },
    prod: {
      baseUrl: localHost,
      wsUrl: "ws://" + localHost
    }
  };
  const currentEnv = "dev";
  const config = {
    baseUrl: env[currentEnv].baseUrl,
    wsUrl: env[currentEnv].wsUrl,
    localHost
  };
  const createRequest = (isBusinessRequest = true) => (options) => {
    const token = uni.getStorageSync("token");
    const header = {
      "wx_token": token,
      "Content-Type": "application/json",
      // 根据实际情况调整 Content-Type
      ...options.header
      // 允许外部传入自定义 header
    };
    const baseUrl2 = config.baseUrl;
    let url;
    if (isBusinessRequest === true && !options.url.startsWith("/wxUser")) {
      url = baseUrl2 + "/wxUser" + options.url;
    } else {
      url = baseUrl2 + options.url;
    }
    if (options.params) {
      const queryString = Object.keys(options.params).filter((key) => options.params[key] !== void 0).map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(options.params[key])}`).join("&");
      if (queryString) {
        url += (url.includes("?") ? "&" : "?") + queryString;
      }
      formatAppLog("log", "at utils/request.js:44", "完整请求URL:", url);
    }
    return new Promise((resolve, reject) => {
      uni.request({
        url,
        // 根据请求类型拼接完整请求地址
        method: options.method || "GET",
        // 默认 GET 请求
        data: options.data || {},
        // 请求参数
        header,
        // 请求头
        success: (res) => {
          if (res.statusCode === 200) {
            resolve(res.data);
          } else {
            reject(res);
          }
        },
        fail: (err) => {
          reject(err);
        }
      });
    });
  };
  const request = createRequest(true);
  const commonRequest = createRequest(false);
  request.get = (url, params, options = {}) => {
    return request({
      url,
      method: "GET",
      data: params,
      ...options
    });
  };
  request.post = (url, data, options = {}) => {
    return request({
      url,
      method: "POST",
      data,
      ...options
    });
  };
  request.put = (url, data, options = {}) => {
    return request({
      url,
      method: "PUT",
      data,
      ...options
    });
  };
  request.delete = (url, data, options = {}) => {
    return request({
      url,
      method: "DELETE",
      data,
      ...options
    });
  };
  commonRequest.get = (url, params, options = {}) => {
    return commonRequest({
      url,
      method: "GET",
      data: params,
      ...options
    });
  };
  commonRequest.post = (url, data, options = {}) => {
    return commonRequest({
      url,
      method: "POST",
      data,
      ...options
    });
  };
  commonRequest.put = (url, data, options = {}) => {
    return commonRequest({
      url,
      method: "PUT",
      data,
      ...options
    });
  };
  commonRequest.delete = (url, data, options = {}) => {
    return commonRequest({
      url,
      method: "DELETE",
      data,
      ...options
    });
  };
  function get(url, params, options) {
    return request.get(url, params, options);
  }
  function post(url, data, options) {
    return request.post(url, data, options);
  }
  function put(url, data, options) {
    return request.put(url, data, options);
  }
  function del(url, data, options) {
    return request.delete(url, data, options);
  }
  function commonGet(url, params, options) {
    return commonRequest.get(url, params, options);
  }
  function commonPost(url, data, options) {
    return commonRequest.post(url, data, options);
  }
  function commonPut(url, data, options) {
    return commonRequest.put(url, data, options);
  }
  const baseURL$1 = "/user";
  const getUserInfo = (forceRefresh = false) => {
    const cachedUserInfo = uni.getStorageSync("userInfo");
    if (cachedUserInfo && !forceRefresh) {
      return Promise.resolve(cachedUserInfo);
    }
    return get(baseURL$1 + "/getUserInfo").then((response) => {
      if (response && response.data) {
        uni.setStorageSync("userInfo", response.data);
        return response.data;
      } else {
        throw new Error("获取用户信息失败");
      }
    }).catch((error) => {
      formatAppLog("error", "at api/user.js:30", "获取用户信息失败:", error);
      if (cachedUserInfo) {
        return cachedUserInfo;
      }
      throw error;
    });
  };
  const updateUserInfo = (data) => {
    return put(baseURL$1 + "/update", data).then((response) => {
      getUserInfo(true);
      return response;
    });
  };
  const updatePassword = (data) => {
    return post(baseURL$1 + "/updatePassword", data);
  };
  const updateAvatarUrl = (avatarUrl) => {
    formatAppLog("log", "at api/user.js:88", "updateAvatarUrl方法修改用户头像", avatarUrl);
    return put(baseURL$1 + "/updateAvatar", avatarUrl).then((response) => {
      getUserInfo(true);
      return response;
    });
  };
  const updateAvatar = (file) => {
    return new Promise((resolve, reject) => {
      uni.uploadFile({
        url: config.baseUrl + "/wxUser/user/updateAvatar",
        // 完整后端接口路径
        filePath: file.path || file,
        // 支持传入文件对象或直接传入路径
        name: "file",
        // 文件对应的 key，对应后端接收的参数名
        header: {
          "Content-Type": "multipart/form-data",
          "wx_token": uni.getStorageSync("token")
        },
        success: (uploadRes) => {
          try {
            const result = typeof uploadRes.data === "string" ? JSON.parse(uploadRes.data) : uploadRes.data;
            getUserInfo(true);
            resolve(result);
          } catch (error) {
            reject(new Error("解析响应数据失败: " + error.message));
          }
        },
        fail: (error) => {
          reject(error);
        }
      });
    });
  };
  const _imports_0$4 = "/static/logo.png";
  const LOGIN_TIMEOUT = 15e3;
  const _sfc_main$l = {
    __name: "launch",
    setup(__props, { expose: __expose }) {
      __expose();
      const isLoading = vue.ref(false);
      const loadingText = vue.ref("请稍候...");
      const loginForm = vue.ref({
        username: "lisi",
        password: "1"
      });
      const isAndroid = vue.ref(false);
      const getPlatform = () => {
        try {
          const systemInfo = uni.getSystemInfoSync();
          isAndroid.value = systemInfo.platform === "android";
        } catch (e2) {
          formatAppLog("error", "at pages/launch/launch.vue:127", "获取平台信息失败:", e2);
          isAndroid.value = false;
        }
      };
      vue.onMounted(() => {
        getPlatform();
      });
      const checkLoginStatus = () => {
        const token = uni.getStorageSync("token");
        if (token && token.trim() !== "") {
          uni.switchTab({ url: "/pages/home/home" });
        }
      };
      const goToRegister = () => {
        uni.navigateTo({
          url: "/pages/register/register"
        });
      };
      const storeLocation = (longitude, latitude) => {
        uni.setStorageSync("userLongitude", longitude);
        uni.setStorageSync("userLatitude", latitude);
      };
      const getLocationInfo = () => {
        return new Promise((resolve, reject) => {
          uni.getLocation({
            type: "wgs84",
            // 使用WGS84坐标系
            success: (res) => {
              storeLocation(res.longitude, res.latitude);
              resolve(res);
            },
            fail: (error) => {
              formatAppLog("error", "at pages/launch/launch.vue:182", "定位失败", error);
              reject(error);
            }
          });
        });
      };
      const checkLocationPermission = () => {
        return new Promise((resolve, reject) => {
          const platform = uni.getSystemInfoSync().platform;
          if (platform === "android") {
            resolve(true);
          } else {
            uni.getSetting({
              success: (res) => {
                if (!res.authSetting["scope.userLocation"]) {
                  resolve(false);
                } else {
                  resolve(true);
                }
              },
              fail: (error) => {
                formatAppLog("error", "at pages/launch/launch.vue:213", "获取设置失败", error);
                reject(error);
              }
            });
          }
        });
      };
      const requestLocationAuth = () => {
        return new Promise((resolve, reject) => {
          const platform = uni.getSystemInfoSync().platform;
          if (platform === "android") {
            resolve();
          } else {
            uni.authorize({
              scope: "scope.userLocation",
              success: () => {
                resolve();
              },
              fail: (error) => {
                formatAppLog("error", "at pages/launch/launch.vue:242", "授权失败", error);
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
          formatAppLog("error", "at pages/launch/launch.vue:267", "位置处理失败", error);
          if (uni.getSystemInfoSync().platform === "android") {
            return false;
          }
          throw error;
        }
      };
      const handleAndroidLogin = () => {
        if (!loginForm.value.username || !loginForm.value.password) {
          uni.showToast({
            title: "请输入用户名和密码",
            icon: "none",
            duration: 2e3
          });
          return;
        }
        loadingText.value = "登录中，请稍候...";
        isLoading.value = true;
        const timeoutId = setTimeout(() => {
          isLoading.value = false;
          uni.showToast({
            title: "登录超时，请重试",
            icon: "none",
            duration: 2e3
          });
        }, LOGIN_TIMEOUT);
        const baseUrl2 = getApp().globalData.baseUrl;
        uni.request({
          url: `${baseUrl2}/wxUser/user/android-login`,
          method: "POST",
          data: {
            username: loginForm.value.username,
            password: loginForm.value.password
          },
          success: async (res) => {
            var _a;
            clearTimeout(timeoutId);
            const token = (_a = res.data.data) == null ? void 0 : _a.token;
            if (token) {
              try {
                uni.setStorageSync("token", token);
                await getUserInfo(true);
                await handleLocationProcess();
                uni.switchTab({ url: "/pages/home/home" });
              } catch (error) {
                formatAppLog("error", "at pages/launch/launch.vue:329", "登录流程失败:", error);
                uni.showToast({
                  title: "登录失败，请重试",
                  icon: "none",
                  duration: 2e3
                });
              }
            } else {
              uni.showToast({
                title: "用户名或密码错误",
                icon: "none",
                duration: 2e3
              });
            }
            isLoading.value = false;
          },
          fail: (error) => {
            formatAppLog("error", "at pages/launch/launch.vue:346", "登录请求失败:", error);
            clearTimeout(timeoutId);
            isLoading.value = false;
            uni.showToast({
              title: "网络错误，请重试",
              icon: "none",
              duration: 2e3
            });
          }
        });
      };
      const handleWxLogin = () => {
        loadingText.value = "登录中，请稍候...";
        isLoading.value = true;
        const timeoutId = setTimeout(() => {
          isLoading.value = false;
          uni.showToast({
            title: "登录超时，请重试",
            icon: "none",
            duration: 2e3
          });
        }, LOGIN_TIMEOUT);
        const baseUrl2 = getApp().globalData.baseUrl;
        uni.login({
          provider: "weixin",
          onlyAuthorize: true,
          success: function(event) {
            const { code } = event;
            uni.request({
              url: `${baseUrl2}/user/login`,
              method: "POST",
              data: { code },
              success: async (res) => {
                var _a;
                clearTimeout(timeoutId);
                const token = (_a = res.data.data) == null ? void 0 : _a.token;
                if (token) {
                  try {
                    uni.setStorageSync("token", token);
                    await getUserInfo(true);
                    await handleLocationProcess();
                    uni.switchTab({ url: "/pages/home/home" });
                  } catch (error) {
                    formatAppLog("error", "at pages/launch/launch.vue:404", "登录流程失败:", error);
                    uni.showToast({
                      title: "登录失败，请重试",
                      icon: "none",
                      duration: 2e3
                    });
                  }
                } else {
                  uni.showToast({
                    title: "登录失败，请重试",
                    icon: "none",
                    duration: 2e3
                  });
                }
                isLoading.value = false;
              },
              fail: (error) => {
                formatAppLog("error", "at pages/launch/launch.vue:421", "登录请求失败:", error);
                clearTimeout(timeoutId);
                isLoading.value = false;
                uni.showToast({
                  title: "网络错误，请重试",
                  icon: "none",
                  duration: 2e3
                });
              }
            });
          },
          fail: (error) => {
            formatAppLog("error", "at pages/launch/launch.vue:433", "微信登录失败:", error);
            clearTimeout(timeoutId);
            isLoading.value = false;
            uni.showToast({
              title: "登录失败，请重试",
              icon: "none",
              duration: 2e3
            });
          }
        });
      };
      checkLoginStatus();
      const __returned__ = { isLoading, loadingText, LOGIN_TIMEOUT, loginForm, isAndroid, getPlatform, checkLoginStatus, goToRegister, storeLocation, getLocationInfo, checkLocationPermission, requestLocationAuth, handleLocationProcess, handleAndroidLogin, handleWxLogin, get request() {
        return request;
      }, get getUserInfo() {
        return getUserInfo;
      }, ref: vue.ref, onMounted: vue.onMounted };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$k(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_0$2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 顶部Logo和标题 "),
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("image", {
          class: "logo",
          src: _imports_0$4
        }),
        vue.createElementVNode("text", { class: "app-name" }, "学链引擎"),
        vue.createElementVNode("text", { class: "slogan" }, "技能交换 成就彼此")
      ]),
      vue.createCommentVNode(" 登录面板 "),
      vue.createElementVNode("view", { class: "auth-panel" }, [
        vue.createElementVNode("view", { class: "panel-header" }, [
          vue.createElementVNode("text", { class: "panel-title" }, "登录"),
          vue.createElementVNode("text", { class: "panel-subtitle" }, "欢迎回来，请登录您的账号")
        ]),
        vue.createCommentVNode(" 安卓端账号密码登录表单 "),
        $setup.isAndroid ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "form"
        }, [
          vue.createElementVNode("view", { class: "input-wrapper" }, [
            vue.createElementVNode("view", { class: "input-box" }, [
              vue.createElementVNode("view", { class: "icon-wrapper" }, [
                vue.createVNode(_component_uni_icons, {
                  type: "person",
                  size: "22",
                  color: "#4a6cf7"
                })
              ]),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  class: "input",
                  type: "text",
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.loginForm.username = $event),
                  placeholder: "请输入用户名"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.loginForm.username]
              ])
            ])
          ]),
          vue.createElementVNode("view", { class: "input-wrapper" }, [
            vue.createElementVNode("view", { class: "input-box" }, [
              vue.createElementVNode("view", { class: "icon-wrapper" }, [
                vue.createVNode(_component_uni_icons, {
                  type: "locked",
                  size: "22",
                  color: "#4a6cf7"
                })
              ]),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  class: "input",
                  type: "password",
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.loginForm.password = $event),
                  placeholder: "请输入密码"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.loginForm.password]
              ])
            ])
          ]),
          vue.createElementVNode("view", { class: "forgot-password" }, [
            vue.createElementVNode("text", { class: "link" }, "忘记密码？")
          ]),
          vue.createElementVNode("button", {
            class: "login-btn",
            onClick: $setup.handleAndroidLogin,
            disabled: $setup.isLoading
          }, vue.toDisplayString($setup.isLoading ? "登录中..." : "登录"), 9, ["disabled"])
        ])) : (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          { key: 1 },
          [
            vue.createCommentVNode(" 微信小程序一键登录按钮 "),
            vue.createElementVNode("view", { class: "form" }, [
              vue.createElementVNode("button", {
                class: "login-btn wechat-btn",
                "open-type": "getUserInfo",
                onGetuserinfo: $setup.handleWxLogin,
                disabled: $setup.isLoading
              }, [
                vue.createVNode(_component_uni_icons, {
                  class: "wechat-icon",
                  type: "weixin",
                  size: "24",
                  color: "#ffffff"
                }),
                vue.createTextVNode(
                  " " + vue.toDisplayString($setup.isLoading ? "登录中..." : "微信一键登录"),
                  1
                  /* TEXT */
                )
              ], 40, ["disabled"])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        vue.createCommentVNode(" 底部注册入口 "),
        vue.createElementVNode("view", { class: "panel-footer" }, [
          vue.createElementVNode("text", { class: "footer-text" }, "还没有账号？"),
          vue.createElementVNode("text", {
            class: "footer-link",
            onClick: $setup.goToRegister
          }, "立即注册")
        ])
      ]),
      vue.createCommentVNode(" 功能介绍 "),
      vue.createElementVNode("view", { class: "features" }, [
        vue.createElementVNode("view", { class: "feature-item" }, [
          vue.createVNode(_component_uni_icons, {
            class: "feature-icon",
            type: "staff",
            size: "28",
            color: "#4a6cf7"
          }),
          vue.createElementVNode("text", { class: "feature-text" }, "分享技能")
        ]),
        vue.createElementVNode("view", { class: "feature-item" }, [
          vue.createVNode(_component_uni_icons, {
            class: "feature-icon",
            type: "refresh",
            size: "28",
            color: "#4a6cf7"
          }),
          vue.createElementVNode("text", { class: "feature-text" }, "交换学习")
        ]),
        vue.createElementVNode("view", { class: "feature-item" }, [
          vue.createVNode(_component_uni_icons, {
            class: "feature-icon",
            type: "upload",
            size: "28",
            color: "#4a6cf7"
          }),
          vue.createElementVNode("text", { class: "feature-text" }, "共同成长")
        ])
      ]),
      vue.createCommentVNode(" 加载提示框 "),
      $setup.isLoading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "loading-mask"
      }, [
        vue.createElementVNode("view", { class: "loading-content" }, [
          vue.createElementVNode("view", { class: "loading-spinner" }),
          vue.createElementVNode(
            "text",
            { class: "loading-text" },
            vue.toDisplayString($setup.loadingText),
            1
            /* TEXT */
          )
        ])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesLaunchLaunch = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["render", _sfc_render$k], ["__file", "D:/vue/skilio-uni-app/pages/launch/launch.vue"]]);
  const sendVerificationCode = (email) => {
    return commonPut("/email/send", email);
  };
  const signInByEmail = (registerData) => {
    return post("/user/signInByEmail", registerData);
  };
  const REGISTER_TIMEOUT = 15e3;
  const _sfc_main$k = {
    __name: "register",
    setup(__props, { expose: __expose }) {
      __expose();
      const test = async () => {
        const res = await signInByEmail();
        formatAppLog("log", "at pages/register/register.vue:240", res);
      };
      const registerMethod = vue.ref("email");
      const isLoading = vue.ref(false);
      const loadingText = vue.ref("请稍候...");
      const agreedToTerms = vue.ref(false);
      const emailIconColor = vue.computed(() => registerMethod.value === "email" ? "#fff" : "#999");
      const phoneIconColor = vue.computed(() => registerMethod.value === "phone" ? "#fff" : "#999");
      const emailCodeCountdown = vue.ref(0);
      const phoneCodeCountdown = vue.ref(0);
      const emailRegForm = vue.ref({
        username: "wkr",
        email: "2482545516@qq.com",
        code: "",
        password: "133496",
        confirmPassword: "133496",
        verificationId: "",
        // 用于存储验证码ID
        name: "",
        // 姓名（可选）
        sex: "",
        // 性别（可选）
        phone: ""
        // 手机号（可选）
      });
      const phoneRegForm = vue.ref({
        username: "",
        phone: "",
        code: "",
        password: "",
        confirmPassword: "",
        verificationId: ""
        // 用于存储验证码ID
      });
      const goBack = () => {
        uni.navigateBack({
          delta: 1
        });
      };
      const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
      };
      const isValidPhone = (phone) => {
        const phoneRegex = /^1[3-9]\d{9}$/;
        return phoneRegex.test(phone);
      };
      const handleSendEmailCode = async () => {
        if (!isValidEmail(emailRegForm.value.email)) {
          uni.showToast({
            title: "请输入有效的邮箱地址",
            icon: "none",
            duration: 2e3
          });
          return;
        }
        try {
          loadingText.value = "发送验证码中...";
          isLoading.value = true;
          formatAppLog("log", "at pages/register/register.vue:325", "准备发送验证码到邮箱:", emailRegForm.value.email);
          const res = await sendVerificationCode(emailRegForm.value.email);
          formatAppLog("log", "at pages/register/register.vue:331", "验证码发送响应:", JSON.stringify(res));
          isLoading.value = false;
          if (res.code === 1 || res.success === true) {
            emailRegForm.value.verificationId = res.data;
            emailCodeCountdown.value = 60;
            const timer = setInterval(() => {
              emailCodeCountdown.value--;
              if (emailCodeCountdown.value <= 0) {
                clearInterval(timer);
              }
            }, 1e3);
            uni.showToast({
              title: "验证码已发送",
              icon: "success",
              duration: 2e3
            });
          } else {
            formatAppLog("error", "at pages/register/register.vue:355", "验证码发送失败，返回数据:", res);
            uni.showToast({
              title: res.message || res.msg || "验证码发送失败",
              icon: "none",
              duration: 2e3
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/register/register.vue:363", "发送验证码失败:", error);
          isLoading.value = false;
          uni.showToast({
            title: "验证码发送失败，请重试",
            icon: "none",
            duration: 2e3
          });
        }
      };
      const handleSendPhoneCode = () => {
        if (!isValidPhone(phoneRegForm.value.phone)) {
          uni.showToast({
            title: "请输入有效的手机号",
            icon: "none",
            duration: 2e3
          });
          return;
        }
        phoneCodeCountdown.value = 60;
        const timer = setInterval(() => {
          phoneCodeCountdown.value--;
          if (phoneCodeCountdown.value <= 0) {
            clearInterval(timer);
          }
        }, 1e3);
        uni.showToast({
          title: "该功能尚未实现",
          icon: "none",
          duration: 2e3
        });
      };
      const handleRegister = () => {
        if (!agreedToTerms.value) {
          uni.showToast({
            title: "请先同意用户协议和隐私政策",
            icon: "none",
            duration: 2e3
          });
          return;
        }
        if (registerMethod.value === "email") {
          handleEmailRegister();
        } else {
          handlePhoneRegister();
        }
      };
      const handleEmailRegister = async () => {
        if (!emailRegForm.value.username) {
          uni.showToast({ title: "请输入用户名", icon: "none", duration: 2e3 });
          return;
        }
        if (!isValidEmail(emailRegForm.value.email)) {
          uni.showToast({ title: "请输入有效的邮箱地址", icon: "none", duration: 2e3 });
          return;
        }
        if (!emailRegForm.value.code) {
          uni.showToast({ title: "请输入验证码", icon: "none", duration: 2e3 });
          return;
        }
        if (!emailRegForm.value.password) {
          uni.showToast({ title: "请设置密码", icon: "none", duration: 2e3 });
          return;
        }
        if (emailRegForm.value.password !== emailRegForm.value.confirmPassword) {
          uni.showToast({ title: "两次密码输入不一致", icon: "none", duration: 2e3 });
          return;
        }
        if (!emailRegForm.value.verificationId) {
          uni.showToast({ title: "请先获取验证码", icon: "none", duration: 2e3 });
          return;
        }
        loadingText.value = "注册中，请稍候...";
        isLoading.value = true;
        const timeoutId = setTimeout(() => {
          isLoading.value = false;
          uni.showToast({
            title: "注册超时，请重试",
            icon: "none",
            duration: 2e3
          });
        }, REGISTER_TIMEOUT);
        const registerData = {
          username: emailRegForm.value.username,
          email: emailRegForm.value.email,
          password: emailRegForm.value.password,
          verificationCode: emailRegForm.value.code,
          verificationId: emailRegForm.value.verificationId,
          // 如果用户未填写姓名，则默认使用用户名
          name: emailRegForm.value.name || emailRegForm.value.username,
          sex: emailRegForm.value.sex || "",
          phone: emailRegForm.value.phone || ""
        };
        const res = await signInByEmail(registerData);
        formatAppLog("log", "at pages/register/register.vue:486", res);
        clearTimeout(timeoutId);
        try {
          if (res.code === 1) {
            const userData = res.data;
            const token = userData.token;
            if (token) {
              uni.setStorageSync("token", token);
              try {
                await getUserInfo(true);
                uni.showToast({
                  title: "注册成功",
                  icon: "success",
                  duration: 2e3
                });
                setTimeout(() => {
                  uni.switchTab({ url: "/pages/home/home" });
                }, 1500);
              } catch (error) {
                formatAppLog("error", "at pages/register/register.vue:517", "注册成功，但获取用户信息失败:", error);
                uni.showToast({
                  title: "注册成功，但登录失败，请手动登录",
                  icon: "none",
                  duration: 2e3
                });
                setTimeout(() => {
                  goBack();
                }, 1500);
              }
            } else {
              formatAppLog("error", "at pages/register/register.vue:529", "注册成功，但未返回token");
              uni.showToast({
                title: "注册成功，请登录",
                icon: "success",
                duration: 2e3
              });
              setTimeout(() => {
                goBack();
              }, 1500);
            }
          } else {
            uni.showToast({
              title: res.msg || "注册失败，请重试",
              icon: "none",
              duration: 2e3
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/register/register.vue:549", "处理注册响应出错:", error);
          uni.showToast({
            title: "注册过程中出现错误，请重试",
            icon: "none",
            duration: 2e3
          });
        }
        isLoading.value = false;
      };
      const handlePhoneRegister = () => {
        if (!phoneRegForm.value.username) {
          uni.showToast({ title: "请输入用户名", icon: "none", duration: 2e3 });
          return;
        }
        if (!isValidPhone(phoneRegForm.value.phone)) {
          uni.showToast({ title: "请输入有效的手机号", icon: "none", duration: 2e3 });
          return;
        }
        if (!phoneRegForm.value.code) {
          uni.showToast({ title: "请输入验证码", icon: "none", duration: 2e3 });
          return;
        }
        if (!phoneRegForm.value.password) {
          uni.showToast({ title: "请设置密码", icon: "none", duration: 2e3 });
          return;
        }
        if (phoneRegForm.value.password !== phoneRegForm.value.confirmPassword) {
          uni.showToast({ title: "两次密码输入不一致", icon: "none", duration: 2e3 });
          return;
        }
        uni.showToast({
          title: "该功能尚未实现",
          icon: "none",
          duration: 2e3
        });
      };
      const __returned__ = { test, registerMethod, isLoading, loadingText, REGISTER_TIMEOUT, agreedToTerms, emailIconColor, phoneIconColor, emailCodeCountdown, phoneCodeCountdown, emailRegForm, phoneRegForm, goBack, isValidEmail, isValidPhone, handleSendEmailCode, handleSendPhoneCode, handleRegister, handleEmailRegister, handlePhoneRegister, get request() {
        return request;
      }, get getUserInfo() {
        return getUserInfo;
      }, get sendVerificationCode() {
        return sendVerificationCode;
      }, ref: vue.ref, onMounted: vue.onMounted, computed: vue.computed, get signInByEmail() {
        return signInByEmail;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$j(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_0$2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 返回按钮 "),
      vue.createElementVNode("view", {
        class: "back-btn",
        onClick: $setup.goBack
      }, [
        vue.createVNode(_component_uni_icons, {
          type: "back",
          size: "24",
          color: "#4a6cf7"
        })
      ]),
      vue.createCommentVNode(" 顶部区域 "),
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "创建账号"),
        vue.createElementVNode("text", { class: "subtitle" }, "加入学链引擎，开启技能交换之旅")
      ]),
      vue.createCommentVNode(" 注册方式选择 "),
      vue.createElementVNode("view", { class: "register-tabs" }, [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["tab", { active: $setup.registerMethod === "email" }]),
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.registerMethod = "email")
          },
          [
            vue.createVNode(_component_uni_icons, {
              type: $setup.registerMethod === "email" ? "email-filled" : "email",
              size: "22",
              color: $setup.emailIconColor
            }, null, 8, ["type", "color"]),
            vue.createElementVNode("text", null, "邮箱注册")
          ],
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["tab", { active: $setup.registerMethod === "phone" }]),
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.registerMethod = "phone")
          },
          [
            vue.createVNode(_component_uni_icons, {
              type: $setup.registerMethod === "phone" ? "phone-filled" : "phone",
              size: "22",
              color: $setup.phoneIconColor
            }, null, 8, ["type", "color"]),
            vue.createElementVNode("text", null, "手机号注册")
          ],
          2
          /* CLASS */
        )
      ]),
      vue.createCommentVNode(" 邮箱注册表单 "),
      $setup.registerMethod === "email" ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "form-container"
      }, [
        vue.createElementVNode("view", { class: "input-wrapper" }, [
          vue.createElementVNode("view", { class: "input-box" }, [
            vue.createElementVNode("view", { class: "icon-wrapper" }, [
              vue.createVNode(_component_uni_icons, {
                type: "person",
                size: "22",
                color: "#4a6cf7"
              })
            ]),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                class: "input",
                type: "text",
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.emailRegForm.username = $event),
                placeholder: "请设置用户名"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.emailRegForm.username]
            ])
          ])
        ]),
        vue.createElementVNode("view", { class: "input-wrapper" }, [
          vue.createElementVNode("view", { class: "input-box" }, [
            vue.createElementVNode("view", { class: "icon-wrapper" }, [
              vue.createVNode(_component_uni_icons, {
                type: "email",
                size: "22",
                color: "#4a6cf7"
              })
            ]),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                class: "input",
                type: "text",
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.emailRegForm.email = $event),
                placeholder: "请输入邮箱"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.emailRegForm.email]
            ])
          ])
        ]),
        vue.createElementVNode("view", { class: "input-wrapper verification-wrapper" }, [
          vue.createElementVNode("view", { class: "input-box" }, [
            vue.createElementVNode("view", { class: "icon-wrapper" }, [
              vue.createVNode(_component_uni_icons, {
                type: "compose",
                size: "22",
                color: "#4a6cf7"
              })
            ]),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                class: "input",
                type: "text",
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.emailRegForm.code = $event),
                placeholder: "请输入验证码"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.emailRegForm.code]
            ])
          ]),
          vue.createElementVNode("button", {
            class: vue.normalizeClass(["code-btn", { "code-btn-active": !$setup.emailCodeCountdown && $setup.isValidEmail($setup.emailRegForm.email) }]),
            onClick: $setup.handleSendEmailCode,
            disabled: $setup.emailCodeCountdown > 0 || !$setup.isValidEmail($setup.emailRegForm.email)
          }, vue.toDisplayString($setup.emailCodeCountdown > 0 ? `${$setup.emailCodeCountdown}s` : "获取验证码"), 11, ["disabled"])
        ]),
        vue.createElementVNode("view", { class: "input-wrapper" }, [
          vue.createElementVNode("view", { class: "input-box" }, [
            vue.createElementVNode("view", { class: "icon-wrapper" }, [
              vue.createVNode(_component_uni_icons, {
                type: "locked",
                size: "22",
                color: "#4a6cf7"
              })
            ]),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                class: "input",
                type: "password",
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.emailRegForm.password = $event),
                placeholder: "请设置密码"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.emailRegForm.password]
            ])
          ])
        ]),
        vue.createElementVNode("view", { class: "input-wrapper" }, [
          vue.createElementVNode("view", { class: "input-box" }, [
            vue.createElementVNode("view", { class: "icon-wrapper" }, [
              vue.createVNode(_component_uni_icons, {
                type: "locked",
                size: "22",
                color: "#4a6cf7"
              })
            ]),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                class: "input",
                type: "password",
                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.emailRegForm.confirmPassword = $event),
                placeholder: "请确认密码"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.emailRegForm.confirmPassword]
            ])
          ])
        ])
      ])) : (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 1 },
        [
          vue.createCommentVNode(" 手机号注册表单 "),
          vue.createElementVNode("view", { class: "form-container" }, [
            vue.createElementVNode("view", { class: "input-wrapper" }, [
              vue.createElementVNode("view", { class: "input-box" }, [
                vue.createElementVNode("view", { class: "icon-wrapper" }, [
                  vue.createVNode(_component_uni_icons, {
                    type: "person",
                    size: "22",
                    color: "#4a6cf7"
                  })
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    class: "input",
                    type: "text",
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.phoneRegForm.username = $event),
                    placeholder: "请设置用户名"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.phoneRegForm.username]
                ])
              ])
            ]),
            vue.createElementVNode("view", { class: "input-wrapper" }, [
              vue.createElementVNode("view", { class: "input-box" }, [
                vue.createElementVNode("view", { class: "icon-wrapper" }, [
                  vue.createVNode(_component_uni_icons, {
                    type: "phone",
                    size: "22",
                    color: "#4a6cf7"
                  })
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    class: "input",
                    type: "text",
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.phoneRegForm.phone = $event),
                    placeholder: "请输入手机号"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.phoneRegForm.phone]
                ])
              ])
            ]),
            vue.createElementVNode("view", { class: "input-wrapper verification-wrapper" }, [
              vue.createElementVNode("view", { class: "input-box" }, [
                vue.createElementVNode("view", { class: "icon-wrapper" }, [
                  vue.createVNode(_component_uni_icons, {
                    type: "compose",
                    size: "22",
                    color: "#4a6cf7"
                  })
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    class: "input",
                    type: "text",
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.phoneRegForm.code = $event),
                    placeholder: "请输入验证码"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.phoneRegForm.code]
                ])
              ]),
              vue.createElementVNode("button", {
                class: vue.normalizeClass(["code-btn", { "code-btn-active": !$setup.phoneCodeCountdown && $setup.isValidPhone($setup.phoneRegForm.phone) }]),
                onClick: $setup.handleSendPhoneCode,
                disabled: $setup.phoneCodeCountdown > 0 || !$setup.isValidPhone($setup.phoneRegForm.phone)
              }, vue.toDisplayString($setup.phoneCodeCountdown > 0 ? `${$setup.phoneCodeCountdown}s` : "获取验证码"), 11, ["disabled"])
            ]),
            vue.createElementVNode("view", { class: "input-wrapper" }, [
              vue.createElementVNode("view", { class: "input-box" }, [
                vue.createElementVNode("view", { class: "icon-wrapper" }, [
                  vue.createVNode(_component_uni_icons, {
                    type: "locked",
                    size: "22",
                    color: "#4a6cf7"
                  })
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    class: "input",
                    type: "password",
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.phoneRegForm.password = $event),
                    placeholder: "请设置密码"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.phoneRegForm.password]
                ])
              ])
            ]),
            vue.createElementVNode("view", { class: "input-wrapper" }, [
              vue.createElementVNode("view", { class: "input-box" }, [
                vue.createElementVNode("view", { class: "icon-wrapper" }, [
                  vue.createVNode(_component_uni_icons, {
                    type: "locked",
                    size: "22",
                    color: "#4a6cf7"
                  })
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    class: "input",
                    type: "password",
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => $setup.phoneRegForm.confirmPassword = $event),
                    placeholder: "请确认密码"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.phoneRegForm.confirmPassword]
                ])
              ])
            ])
          ])
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      )),
      vue.createCommentVNode(" 注册按钮 "),
      vue.createElementVNode("button", {
        class: "register-btn",
        onClick: $setup.handleRegister,
        disabled: $setup.isLoading
      }, vue.toDisplayString($setup.isLoading ? "注册中..." : "立即注册"), 9, ["disabled"]),
      vue.createCommentVNode(" 用户协议 "),
      vue.createElementVNode("view", { class: "agreement" }, [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["checkbox", { checked: $setup.agreedToTerms }]),
            onClick: _cache[12] || (_cache[12] = ($event) => $setup.agreedToTerms = !$setup.agreedToTerms)
          },
          [
            $setup.agreedToTerms ? (vue.openBlock(), vue.createBlock(_component_uni_icons, {
              key: 0,
              type: "checkbox-filled",
              size: "18",
              color: "#4a6cf7"
            })) : vue.createCommentVNode("v-if", true)
          ],
          2
          /* CLASS */
        ),
        vue.createElementVNode("view", { class: "agreement-text" }, [
          vue.createElementVNode("text", null, "我已阅读并同意"),
          vue.createElementVNode("text", { class: "link" }, "《用户协议》"),
          vue.createElementVNode("text", null, "和"),
          vue.createElementVNode("text", { class: "link" }, "《隐私政策》")
        ])
      ]),
      vue.createCommentVNode(" 底部导航 "),
      vue.createElementVNode("view", { class: "footer" }, [
        vue.createElementVNode("text", null, "已有账号？"),
        vue.createElementVNode("text", {
          class: "link",
          onClick: $setup.goBack
        }, "立即登录")
      ]),
      vue.createElementVNode("button", { onClick: $setup.test }, "test"),
      vue.createCommentVNode(" 加载提示框 "),
      $setup.isLoading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 2,
        class: "loading-mask"
      }, [
        vue.createElementVNode("view", { class: "loading-content" }, [
          vue.createElementVNode("view", { class: "loading-spinner" }),
          vue.createElementVNode(
            "text",
            { class: "loading-text" },
            vue.toDisplayString($setup.loadingText),
            1
            /* TEXT */
          )
        ])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesRegisterRegister = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["render", _sfc_render$j], ["__file", "D:/vue/skilio-uni-app/pages/register/register.vue"]]);
  const baseUrl$2 = "/courses";
  const getTeachableCourses = () => {
    return get(baseUrl$2 + "/teachable");
  };
  const getLearningCourses = () => {
    return get(baseUrl$2 + "/learning");
  };
  const getAllCourses = () => {
    return get(baseUrl$2 + "/all");
  };
  const getUserByCourseId = (courseId) => {
    if (!courseId || courseId.trim() === "") {
      formatAppLog("log", "at api/course.js:35", "无效的课程ID，无法获取用户信息");
      return;
    }
    return get(baseUrl$2 + `/${String(courseId)}/user`);
  };
  const searchCourses = (keyword, type) => {
    if (!keyword) {
      return Promise.reject(new Error("搜索关键词不能为空"));
    }
    return get("/wxUser/courses/search", { keyword, type });
  };
  const getRecommendedCourses = (type, categoryId, searchKeyword) => {
    const params = { type };
    if (categoryId !== void 0 && categoryId !== null) {
      params.categoryId = categoryId;
    }
    if (searchKeyword && searchKeyword.trim()) {
      params.searchKeyword = searchKeyword.trim();
    }
    return get(baseUrl$2 + "/recommended", params);
  };
  function getCourseById(courseId) {
    return get(`/wxUser/courses/${courseId}`);
  }
  const getCoursesByCategoryId = (categoryId) => {
    return get(`/wxUser/courses/category/${categoryId}`);
  };
  const deleteCourse = (courseId) => {
    return del(`/wxUser/courses/${courseId}`);
  };
  const _imports_0$3 = "/static/icons/aislogo.png";
  const _imports_1$2 = "/static/icons/search.png";
  const _sfc_main$j = {
    __name: "home",
    setup(__props, { expose: __expose }) {
      __expose();
      const avatar = vue.ref("");
      const searchInput = vue.ref("");
      const token = uni.getStorageSync("token");
      const CategoriesList = vue.ref([]);
      const recommendedSkills = vue.ref([]);
      const popularSkills = vue.ref([]);
      const updateAvatar2 = () => {
        const userInfo = uni.getStorageSync("userInfo");
        if (userInfo && userInfo.avatarUrl) {
          avatar.value = userInfo.avatarUrl;
        }
      };
      const fetchCourses = async () => {
        try {
          const [teachRes, learnRes] = await Promise.all([
            getRecommendedCourses(1),
            // 我能教
            getRecommendedCourses(0)
            // 想学习
          ]);
          if (teachRes && teachRes.code === 1 && teachRes.data) {
            recommendedSkills.value = teachRes.data.map((course) => ({
              id: course.id,
              image: course.imageUrl || "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
              title: course.courseName,
              description: course.description || "暂无描述",
              type: "teach",
              typeText: "我能教",
              userImage: course.avatarUrl,
              userName: course.userName,
              price: course.skillcoinPrice || 10,
              categoryId: course.categoryId,
              categoryName: course.categoryName
            }));
          } else {
            formatAppLog("error", "at pages/home/home.vue:132", "获取我能教课程列表失败", teachRes);
            useDefaultTeachData();
          }
          if (learnRes && learnRes.code === 1 && learnRes.data) {
            popularSkills.value = learnRes.data.map((course) => ({
              id: course.id,
              image: course.imageUrl || "https://images.unsplash.com/photo-1551033406-611cf9a28f67",
              title: course.courseName,
              description: course.description || "暂无描述",
              type: "learn",
              typeText: "想学习",
              userImage: course.avatarUrl,
              userName: course.userName,
              price: course.skillcoinPrice || 10,
              categoryId: course.categoryId,
              categoryName: course.categoryName
            }));
          } else {
            formatAppLog("error", "at pages/home/home.vue:153", "获取想学习课程列表失败", learnRes);
            useDefaultLearnData();
          }
        } catch (error) {
          formatAppLog("error", "at pages/home/home.vue:158", "获取课程列表请求失败", error);
          useDefaultData();
        }
      };
      const useDefaultTeachData = () => {
        recommendedSkills.value = [
          // 原先默认的"我能教"数据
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
          // ... 其他默认数据
        ];
      };
      const useDefaultLearnData = () => {
        popularSkills.value = [
          // 原先默认的"想学习"数据
          {
            image: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            title: "手机摄影入门技巧",
            description: "想学习如何用手机拍出好看的照片，包括构图、光线运用和后期修图等基础知识。",
            type: "learn",
            typeText: "想学习",
            userImage: "https://randomuser.me/api/portraits/men/62.jpg",
            userName: "陈同学",
            price: 10
          }
          // ... 其他默认数据
        ];
      };
      const useDefaultData = () => {
        useDefaultTeachData();
        useDefaultLearnData();
      };
      onLoad(() => {
        if (!token) {
          uni.redirectTo({ url: "pages/launch/launch" });
          return;
        }
        updateAvatar2();
        uni.$on("userInfoUpdated", (newUserInfo) => {
          formatAppLog("log", "at pages/home/home.vue:217", "Home页面接收到用户信息更新事件", newUserInfo);
          updateAvatar2();
        });
        fetchCourses();
      });
      onShow(() => {
        updateAvatar2();
        fetchCourses();
      });
      vue.onUnmounted(() => {
        uni.$off("userInfoUpdated");
      });
      function goToSkillDetail(skill) {
        if (!skill) {
          formatAppLog("error", "at pages/home/home.vue:240", "Cannot navigate to skill detail: skill object is undefined.");
          return;
        }
        const params = {
          id: skill.id,
          image: skill.imageUrl || skill.image,
          // Use imageUrl if available, fallback to image
          title: skill.courseName || skill.title,
          // Use courseName if available, fallback to title
          description: skill.description,
          type: skill.type === 1 ? "teach" : skill.type === 0 ? "learn" : skill.type,
          // Handle numeric or string type
          userImage: skill.avatarUrl || skill.userImage,
          // Use avatarUrl if available, fallback to userImage
          userName: skill.userName,
          price: skill.skillcoinPrice || skill.price,
          // Use skillcoinPrice if available, fallback to price
          categoryId: skill.categoryId,
          // Add categoryId
          categoryName: skill.categoryName
          // Add categoryName
        };
        const queryString = Object.entries(params).filter(([_2, value]) => value !== void 0 && value !== null && value !== "" && value !== "undefined").map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&");
        uni.navigateTo({
          url: `/pages/item/item?${queryString}`
        });
      }
      function goToSearch() {
        if (!searchInput.value.trim()) {
          uni.showToast({
            title: "请输入搜索内容",
            icon: "none"
          });
          return;
        }
        formatAppLog("log", "at pages/home/home.vue:278", "Searching for:", searchInput.value);
        uni.navigateTo({
          url: `/pages/search/search?query=${encodeURIComponent(searchInput.value)}`
        });
      }
      const __returned__ = { avatar, searchInput, token, CategoriesList, recommendedSkills, popularSkills, updateAvatar: updateAvatar2, fetchCourses, useDefaultTeachData, useDefaultLearnData, useDefaultData, goToSkillDetail, goToSearch, onMounted: vue.onMounted, ref: vue.ref, onUnmounted: vue.onUnmounted, get onLoad() {
        return onLoad;
      }, get onShow() {
        return onShow;
      }, get getAllCourses() {
        return getAllCourses;
      }, get getRecommendedCourses() {
        return getRecommendedCourses;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$i(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 顶部导航栏 "),
      vue.createElementVNode("view", { class: "navbar" }, [
        vue.createElementVNode("view", { class: "navbar-content" }, [
          vue.createElementVNode("text", { class: "logo" }, [
            vue.createTextVNode("学链"),
            vue.createElementVNode("text", { class: "highlight" }, "引擎")
          ]),
          vue.createElementVNode("view", { class: "user-actions" }, [
            vue.createElementVNode("navigator", {
              "open-type": "switchTab",
              url: "/pages/profile/profile",
              class: "avatar"
            }, [
              vue.createElementVNode("image", {
                src: $setup.avatar,
                alt: "用户头像"
              }, null, 8, ["src"])
            ]),
            vue.createElementVNode("navigator", {
              url: "/pages/ai/ai",
              class: "avatar"
            }, [
              vue.createElementVNode("image", { src: _imports_0$3 })
            ])
          ])
        ])
      ]),
      vue.createCommentVNode(" 主要内容区 "),
      vue.createElementVNode("view", { class: "main-content" }, [
        vue.createCommentVNode(" 搜索区域 "),
        vue.createElementVNode("view", { class: "search-section" }, [
          vue.createElementVNode("view", { class: "search-box" }, [
            vue.createElementVNode("image", {
              class: "search-ai-icon",
              src: _imports_1$2
            }),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                type: "text",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.searchInput = $event),
                placeholder: "搜索你感兴趣的技能或者用户",
                onConfirm: $setup.goToSearch
              },
              null,
              544
              /* NEED_HYDRATION, NEED_PATCH */
            ), [
              [vue.vModelText, $setup.searchInput]
            ]),
            vue.createElementVNode("button", {
              class: "search-btn",
              onClick: $setup.goToSearch
            }, "搜索")
          ])
        ]),
        vue.createCommentVNode(" 推荐技能 "),
        vue.createElementVNode("view", { class: "section-title" }, [
          vue.createElementVNode("text", null, "为你推荐"),
          vue.createElementVNode("navigator", { url: "/pages/matching/matching?tab=all&source=recommended" }, "查看更多")
        ]),
        vue.createElementVNode("view", { class: "skill-cards" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.recommendedSkills, (skill, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "skill-card",
                key: index,
                onClick: ($event) => $setup.goToSkillDetail(skill)
              }, [
                vue.createElementVNode("view", { class: "card-image" }, [
                  vue.createElementVNode("image", {
                    src: skill.image,
                    alt: skill.title
                  }, null, 8, ["src", "alt"])
                ]),
                vue.createElementVNode("view", { class: "card-content" }, [
                  vue.createElementVNode(
                    "text",
                    {
                      class: vue.normalizeClass(["card-type", skill.type === "teach" ? "type-teach" : "type-learn"])
                    },
                    vue.toDisplayString(skill.typeText),
                    3
                    /* TEXT, CLASS */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "card-title" },
                    vue.toDisplayString(skill.title),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "card-description" },
                    vue.toDisplayString(skill.description),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("view", { class: "card-footer" }, [
                    vue.createElementVNode("view", { class: "user-info" }, [
                      vue.createElementVNode("image", {
                        src: skill.userImage,
                        alt: "用户头像"
                      }, null, 8, ["src"]),
                      vue.createElementVNode(
                        "text",
                        null,
                        vue.toDisplayString(skill.userName),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode(
                      "text",
                      { class: "skill-price" },
                      vue.toDisplayString(skill.price) + "币/小时",
                      1
                      /* TEXT */
                    )
                  ])
                ])
              ], 8, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        vue.createCommentVNode(" 热门想学 "),
        vue.createElementVNode("view", { class: "section-title" }, [
          vue.createElementVNode("text", null, "热门想学"),
          vue.createElementVNode("navigator", { url: "/pages/matching/matching?tab=learn&source=popular" }, "查看更多")
        ]),
        vue.createElementVNode("view", { class: "skill-cards" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.popularSkills, (skill, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "skill-card",
                key: index,
                onClick: ($event) => $setup.goToSkillDetail(skill)
              }, [
                vue.createElementVNode("view", { class: "card-image" }, [
                  vue.createElementVNode("image", {
                    src: skill.image,
                    alt: skill.title
                  }, null, 8, ["src", "alt"])
                ]),
                vue.createElementVNode("view", { class: "card-content" }, [
                  vue.createElementVNode(
                    "text",
                    {
                      class: vue.normalizeClass(["card-type", skill.type === "teach" ? "type-teach" : "type-learn"])
                    },
                    vue.toDisplayString(skill.typeText),
                    3
                    /* TEXT, CLASS */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "card-title" },
                    vue.toDisplayString(skill.title),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "card-description" },
                    vue.toDisplayString(skill.description),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("view", { class: "card-footer" }, [
                    vue.createElementVNode("view", { class: "user-info" }, [
                      vue.createElementVNode("image", {
                        src: skill.userImage,
                        alt: "用户头像"
                      }, null, 8, ["src"]),
                      vue.createElementVNode(
                        "text",
                        null,
                        vue.toDisplayString(skill.userName),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode(
                      "text",
                      { class: "skill-price" },
                      vue.toDisplayString(skill.price) + "币/小时",
                      1
                      /* TEXT */
                    )
                  ])
                ])
              ], 8, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])
    ]);
  }
  const PagesHomeHome = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["render", _sfc_render$i], ["__scopeId", "data-v-07e72d3c"], ["__file", "D:/vue/skilio-uni-app/pages/home/home.vue"]]);
  function getChatSessionsList() {
    return get("/wxUser/chat/getChatList");
  }
  function sendMessage(userId, message) {
    formatAppLog("log", "at api/chat.js:19", `API调用：发送消息给用户${userId}, 内容: ${message}`);
    return post("/wxUser/chat/sendMessage", null, {
      params: {
        userId,
        message
      }
    });
  }
  function getUnreadChatRecords(sessionId) {
    return get(`/wxUser/chat/getUnreadChatRecords/${sessionId}`);
  }
  function markAsRead(sessionId) {
    return get(`/wxUser/chat/markAsRead/${sessionId}`);
  }
  function createSessions(sessionData) {
    formatAppLog("log", "at api/chat.js:53", "创建聊天会话，数据:", sessionData);
    return post("/wxUser/chat/createSessions", sessionData);
  }
  function inviteCustomer(sessionsId) {
    formatAppLog("log", "at api/chat.js:63", `API调用：发起教学邀请，会话ID: ${sessionsId}`);
    return get(`/wxUser/orders/invite/${sessionsId}`);
  }
  function cancelReservation(sessionId) {
    formatAppLog("log", "at api/chat.js:73", `API调用：取消预约，会话ID: ${sessionId}`);
    return del(`/wxUser/chat/cancelReservation/${sessionId}`);
  }
  function acceptLectures(sessionsId) {
    formatAppLog("log", "at api/chat.js:83", `API调用：接受授课，会话ID: ${sessionsId}`);
    const sessionIdStr = String(sessionsId);
    return get(`/wxUser/orders/acceptLectures/${sessionIdStr}`);
  }
  let instance = null;
  class WebSocketClient {
    constructor(options = {}) {
      if (instance) {
        formatAppLog("log", "at utils/websocket.js:8", "WebSocket实例已存在，返回现有实例");
        return instance;
      }
      this.url = options.url || "";
      this.protocols = options.protocols || [];
      this.header = this.getAuthHeader(options.header || {});
      this.reconnectInterval = options.reconnectInterval || 5e3;
      this.maxReconnectAttempts = options.maxReconnectAttempts || 5;
      this.reconnectAttempts = 0;
      this.socketTask = null;
      this.isConnected = false;
      this.messageQueue = [];
      this.callbacks = {
        onOpen: [],
        onClose: [],
        onError: [],
        onMessage: []
      };
      instance = this;
    }
    // 静态方法，获取实例
    static getInstance(options = {}) {
      if (!instance) {
        instance = new WebSocketClient(options);
      } else if (options.url && options.url !== instance.url) {
        formatAppLog("log", "at utils/websocket.js:38", "WebSocket URL变化，重新创建连接");
        instance.close();
        instance.url = options.url;
        instance.connect();
      }
      return instance;
    }
    // 获取带认证信息的请求头
    getAuthHeader(header = {}) {
      try {
        const token = uni.getStorageSync("token");
        if (token) {
          return {
            ...header,
            "Authorization": `Bearer ${token}`
          };
        }
      } catch (e2) {
        formatAppLog("error", "at utils/websocket.js:59", "获取token失败:", e2);
      }
      return header;
    }
    // 连接 WebSocket
    connect() {
      if (this.socketTask) {
        formatAppLog("log", "at utils/websocket.js:67", "WebSocket已连接，避免重复连接");
        return;
      }
      this.header = this.getAuthHeader(this.header);
      formatAppLog("log", "at utils/websocket.js:73", "正在连接WebSocket:", this.url);
      formatAppLog("log", "at utils/websocket.js:74", "WebSocket请求头:", this.header);
      this.socketTask = uni.connectSocket({
        url: this.url,
        protocols: this.protocols,
        header: this.header,
        success: () => {
          formatAppLog("log", "at utils/websocket.js:81", "WebSocket 连接成功");
        },
        fail: (err) => {
          formatAppLog("error", "at utils/websocket.js:84", "WebSocket 连接失败", err);
          this.handleError(err);
        }
      });
      this.bindEvents();
    }
    // 绑定事件
    bindEvents() {
      this.socketTask.onOpen(() => {
        formatAppLog("log", "at utils/websocket.js:95", "WebSocket 已连接");
        this.isConnected = true;
        this.reconnectAttempts = 0;
        this.flushMessageQueue();
        this.callbacks.onOpen.forEach((callback) => callback());
      });
      this.socketTask.onClose((res) => {
        formatAppLog("log", "at utils/websocket.js:103", "WebSocket 已关闭", res);
        this.isConnected = false;
        this.socketTask = null;
        this.handleClose();
      });
      this.socketTask.onError((err) => {
        formatAppLog("error", "at utils/websocket.js:110", "WebSocket 错误", err);
        this.handleError(err);
      });
      this.socketTask.onMessage((res) => {
        formatAppLog("log", "at utils/websocket.js:115", "收到WebSocket消息:", res.data);
        if (typeof res.data === "string") {
          formatAppLog("log", "at utils/websocket.js:117", "消息类型: string");
          formatAppLog("log", "at utils/websocket.js:118", "消息内容:", res.data);
        } else {
          formatAppLog("log", "at utils/websocket.js:120", "消息类型:", typeof res.data);
          formatAppLog("log", "at utils/websocket.js:121", "消息内容:", JSON.stringify(res.data));
        }
        this.callbacks.onMessage.forEach((callback) => callback(res.data));
      });
    }
    // 发送消息
    send(data) {
      if (!this.isConnected) {
        this.messageQueue.push(data);
        return;
      }
      this.socketTask.send({
        data,
        success: () => {
          formatAppLog("log", "at utils/websocket.js:137", "消息发送成功");
        },
        fail: (err) => {
          formatAppLog("error", "at utils/websocket.js:140", "消息发送失败", err);
          this.handleError(err);
        }
      });
    }
    // 关闭连接
    close() {
      if (this.socketTask) {
        this.socketTask.close({
          success: () => {
            formatAppLog("log", "at utils/websocket.js:151", "WebSocket 已关闭");
          },
          fail: (err) => {
            formatAppLog("error", "at utils/websocket.js:154", "WebSocket 关闭失败", err);
          }
        });
        this.socketTask = null;
      }
      this.isConnected = false;
    }
    // 处理错误
    handleError(err) {
      formatAppLog("error", "at utils/websocket.js:164", "WebSocket错误详情:", err);
      this.callbacks.onError.forEach((callback) => callback(err));
      this.reconnect();
    }
    // 处理关闭
    handleClose() {
      this.callbacks.onClose.forEach((callback) => callback());
      this.reconnect();
    }
    // 重连
    reconnect() {
      if (this.reconnectAttempts < this.maxReconnectAttempts) {
        this.reconnectAttempts++;
        formatAppLog("log", "at utils/websocket.js:179", `尝试重新连接 (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
        setTimeout(() => {
          this.connect();
        }, this.reconnectInterval);
      } else {
        formatAppLog("error", "at utils/websocket.js:184", "达到最大重连次数，停止重连");
        this.callbacks.onError.forEach((callback) => callback(new Error("达到最大重连次数")));
      }
    }
    // 清空消息队列
    flushMessageQueue() {
      while (this.messageQueue.length > 0) {
        const message = this.messageQueue.shift();
        this.send(message);
      }
    }
    // 注册回调函数
    onOpen(callback) {
      this.callbacks.onOpen.push(callback);
      if (this.isConnected) {
        callback();
      }
      return this;
    }
    onClose(callback) {
      this.callbacks.onClose.push(callback);
      return this;
    }
    onError(callback) {
      this.callbacks.onError.push(callback);
      return this;
    }
    onMessage(callback) {
      this.callbacks.onMessage.push(callback);
      return this;
    }
    // 检查连接状态
    connectionStatus() {
      return {
        isConnected: this.isConnected,
        attempts: this.reconnectAttempts,
        maxAttempts: this.maxReconnectAttempts
      };
    }
    // 重置回调
    resetCallbacks() {
      this.callbacks = {
        onOpen: [],
        onClose: [],
        onError: [],
        onMessage: []
      };
      return this;
    }
  }
  const _imports_0$2 = "/static/icons/搜索_填充.png";
  const _imports_1$1 = "/static/icons/loading.gif";
  const _imports_2$2 = "/static/icons/error.png";
  const _imports_3$1 = "/static/icons/课程.png";
  const _imports_4$1 = "/static/empty-message.png";
  const _sfc_main$i = {
    __name: "message",
    setup(__props, { expose: __expose }) {
      const chatList = vue.ref([]);
      const loading = vue.ref(false);
      const error = vue.ref(null);
      const currentUserId = vue.ref(null);
      const refreshing = vue.ref(false);
      const hasMore = vue.ref(false);
      const wsClient = vue.ref(null);
      const loadChatListFromCache = () => {
        try {
          const cachedChatList = uni.getStorageSync("chat_list");
          if (cachedChatList) {
            return JSON.parse(cachedChatList);
          }
        } catch (e2) {
          formatAppLog("error", "at pages/message/message.vue:122", "从缓存加载聊天列表失败:", e2);
        }
        return null;
      };
      const saveChatListToCache = () => {
        try {
          uni.setStorageSync("chat_list", JSON.stringify(chatList.value));
          formatAppLog("log", "at pages/message/message.vue:131", "聊天列表已保存到本地缓存");
        } catch (e2) {
          formatAppLog("error", "at pages/message/message.vue:133", "保存聊天列表到缓存失败:", e2);
        }
      };
      const loadChatMessagesFromCache = (chatId) => {
        try {
          const cachedMessages = uni.getStorageSync(`chat_messages_${chatId}`);
          if (cachedMessages) {
            return JSON.parse(cachedMessages);
          }
        } catch (e2) {
          formatAppLog("error", "at pages/message/message.vue:145", `加载聊天 ${chatId} 的消息历史失败:`, e2);
        }
        return [];
      };
      const saveChatMessageToCache = (chatId, message) => {
        try {
          formatAppLog("log", "at pages/message/message.vue:153", `保存消息到缓存，聊天ID:${chatId}，消息:`, message);
          const messages = loadChatMessagesFromCache(chatId);
          const messageContent = message.chatMessage || message.lastMessage || message.message || "";
          if (!messageContent) {
            formatAppLog("warn", "at pages/message/message.vue:161", "消息内容为空，不保存到缓存");
            return;
          }
          const userInfo = uni.getStorageSync("userInfo");
          const currentUserId2 = userInfo == null ? void 0 : userInfo.id;
          const fromUserId = message.fromUserId || message.userId || null;
          const isSelf = fromUserId && String(fromUserId) === String(currentUserId2);
          formatAppLog("log", "at pages/message/message.vue:174", `消息方向判断 - 发送者ID: ${fromUserId}, 当前用户ID: ${currentUserId2}, 是否自己发送: ${isSelf}`);
          const recentMessagesForCheck = messages.slice(-10);
          const isDuplicate = recentMessagesForCheck.some((msg) => {
            const contentMatches = msg.content === messageContent;
            const senderMatches = isSelf && msg.isSelf || !isSelf && !msg.isSelf && msg.fromUserId === fromUserId;
            const timeClose = Date.now() - msg.time < 1e4;
            return contentMatches && senderMatches && timeClose;
          });
          if (isDuplicate) {
            formatAppLog("log", "at pages/message/message.vue:190", "检测到重复消息，不添加到缓存");
            return;
          }
          messages.push({
            id: `msg-${Date.now()}`,
            content: messageContent,
            time: Date.now(),
            fromUserId,
            isSelf
            // 正确判断消息是否来自自己
          });
          const limitedMessages = messages.slice(-100);
          uni.setStorageSync(`chat_messages_${chatId}`, JSON.stringify(limitedMessages));
          formatAppLog("log", "at pages/message/message.vue:208", `聊天 ${chatId} 的消息已保存到本地缓存`);
        } catch (e2) {
          formatAppLog("error", "at pages/message/message.vue:210", `保存聊天 ${chatId} 的消息失败:`, e2);
        }
      };
      const getUserIdFromCache = () => {
        try {
          const userInfo = uni.getStorageSync("userInfo");
          if (userInfo && userInfo.id) {
            currentUserId.value = userInfo.id;
            formatAppLog("log", "at pages/message/message.vue:220", "当前用户ID:", currentUserId.value);
            return userInfo.id;
          } else {
            formatAppLog("warn", "at pages/message/message.vue:223", "用户信息不存在或没有ID");
            return null;
          }
        } catch (err) {
          formatAppLog("error", "at pages/message/message.vue:227", "获取用户ID失败:", err);
          return null;
        }
      };
      const initWebSocket = () => {
        if (!currentUserId.value) {
          formatAppLog("error", "at pages/message/message.vue:235", "未找到用户ID，无法初始化WebSocket");
          return;
        }
        formatAppLog("log", "at pages/message/message.vue:239", "初始化WebSocket连接，用户ID:", currentUserId.value);
        wsClient.value = WebSocketClient.getInstance({
          url: `${config.wsUrl}/wxWebSocket/${currentUserId.value}`,
          reconnectInterval: 5e3,
          maxReconnectAttempts: 5
        });
        wsClient.value.resetCallbacks();
        wsClient.value.onOpen(() => {
          formatAppLog("log", "at pages/message/message.vue:253", "message.vue: WebSocket连接成功");
        });
        wsClient.value.onMessage((data) => {
          try {
            formatAppLog("log", "at pages/message/message.vue:259", "message.vue 收到WebSocket消息:", data);
            let message;
            if (typeof data === "string") {
              try {
                message = JSON.parse(data);
                formatAppLog("log", "at pages/message/message.vue:267", "消息解析结果:", message);
              } catch (parseError) {
                formatAppLog("error", "at pages/message/message.vue:269", "JSON解析失败:", parseError);
                formatAppLog("log", "at pages/message/message.vue:270", "原始消息内容:", data);
                if (data.includes("chatId") && data.includes("chatMessage")) {
                  const chatIdMatch = data.match(/chatId[":\s]+([^,\s}]+)/);
                  const chatMessageMatch = data.match(/chatMessage[":\s]+([^,\s}]+)/);
                  const fromUserIdMatch = data.match(/fromUserId[":\s]+([^,\s}]+)/);
                  if (chatIdMatch && chatMessageMatch) {
                    message = {
                      chatId: chatIdMatch[1].replace(/['"]/g, ""),
                      chatMessage: chatMessageMatch[1].replace(/['"]/g, ""),
                      fromUserId: fromUserIdMatch ? fromUserIdMatch[1].replace(/['"]/g, "") : null
                    };
                    formatAppLog("log", "at pages/message/message.vue:284", "手动解析的消息:", message);
                  } else {
                    formatAppLog("warn", "at pages/message/message.vue:286", "无法从文本中提取消息内容");
                    return;
                  }
                } else {
                  formatAppLog("warn", "at pages/message/message.vue:290", "无法处理的消息格式");
                  return;
                }
              }
            } else if (typeof data === "object") {
              message = data;
            } else {
              formatAppLog("warn", "at pages/message/message.vue:298", "未知的消息类型:", typeof data);
              return;
            }
            if (message.type === "chat_created" || message.type === "new_session") {
              formatAppLog("log", "at pages/message/message.vue:304", "收到会话创建通知，刷新聊天列表");
              fetchChatList();
              return;
            }
            if (!message || !message.chatId && !message.sessionId) {
              formatAppLog("warn", "at pages/message/message.vue:312", "消息格式不正确，缺少chatId或sessionId:", message);
              return;
            }
            formatAppLog("log", "at pages/message/message.vue:316", "开始处理消息:", message);
            updateChatList(message);
            setTimeout(() => {
              uni.$emit("forceUIUpdate", { timestamp: Date.now() });
            }, 100);
          } catch (err) {
            formatAppLog("error", "at pages/message/message.vue:327", "处理WebSocket消息失败:", err);
            formatAppLog("log", "at pages/message/message.vue:328", "消息数据:", data);
          }
        });
        wsClient.value.onClose(() => {
          formatAppLog("log", "at pages/message/message.vue:334", "WebSocket连接已关闭");
        });
        wsClient.value.onError((err) => {
          formatAppLog("error", "at pages/message/message.vue:339", "WebSocket错误:", err);
        });
        wsClient.value.connect();
        formatAppLog("log", "at pages/message/message.vue:344", "WebSocket连接已初始化");
      };
      const updateChatList = (message) => {
        formatAppLog("log", "at pages/message/message.vue:349", "准备更新聊天列表:", message);
        let chatId, lastMessage, fromUserId;
        if (message.chatId || message.sessionId) {
          chatId = message.chatId || message.sessionId;
          lastMessage = message.chatMessage || message.lastMessage || message.message || "";
          fromUserId = message.fromUserId || message.userId || null;
        } else {
          formatAppLog("warn", "at pages/message/message.vue:360", "无效的消息格式:", message);
          return;
        }
        formatAppLog("log", "at pages/message/message.vue:364", `更新聊天 ${chatId}, 消息: ${lastMessage}, 发送者: ${fromUserId}`);
        const chatIndex = chatList.value.findIndex((item) => String(item.id) === String(chatId));
        if (chatIndex === -1) {
          formatAppLog("warn", "at pages/message/message.vue:369", `未找到ID为 ${chatId} 的聊天，将刷新聊天列表`);
          fetchChatList();
          return;
        }
        formatAppLog("log", "at pages/message/message.vue:375", `找到聊天项，索引: ${chatIndex}, 当前最后消息: ${chatList.value[chatIndex].lastMessage}`);
        if (lastMessage === chatList.value[chatIndex].lastMessage) {
          const lastProcessTime = chatList.value[chatIndex]._lastProcessTime || 0;
          const now = Date.now();
          if (now - lastProcessTime < 5e3) {
            formatAppLog("log", "at pages/message/message.vue:383", "检测到重复消息处理，忽略");
            return;
          }
        }
        chatList.value[chatIndex]._lastProcessTime = Date.now();
        chatList.value[chatIndex].lastMessage = lastMessage;
        chatList.value[chatIndex].time = formatTime(/* @__PURE__ */ new Date());
        if (message.courseId && !chatList.value[chatIndex].courseName) {
          chatList.value[chatIndex].courseId = message.courseId;
          chatList.value[chatIndex].courseName = chatList.value[chatIndex].courseName || "未知课程";
          formatAppLog("log", "at pages/message/message.vue:400", `更新聊天 ${chatId} 的课程名称为: ${chatList.value[chatIndex].courseName}`);
        }
        const isFromCurrentUser = fromUserId && String(fromUserId) === String(currentUserId.value);
        formatAppLog("log", "at pages/message/message.vue:405", `消息发送者检查 - 发送者: ${fromUserId}, 当前用户: ${currentUserId.value}, 是当前用户: ${isFromCurrentUser}`);
        if (!isFromCurrentUser) {
          chatList.value[chatIndex].unread = (chatList.value[chatIndex].unread || 0) + 1;
          formatAppLog("log", "at pages/message/message.vue:410", `聊天 ${chatId} 未读消息数增加到: ${chatList.value[chatIndex].unread}`);
        } else {
          formatAppLog("log", "at pages/message/message.vue:412", `消息由当前用户发送，不增加未读计数`);
        }
        chatList.value = JSON.parse(JSON.stringify(chatList.value));
        formatAppLog("log", "at pages/message/message.vue:417", "聊天列表已更新，强制刷新UI");
        saveChatMessageToCache(chatId, {
          chatId,
          chatMessage: lastMessage,
          fromUserId
        });
        saveChatListToCache();
        setTimeout(() => {
          uni.$emit("forceUIUpdate", { timestamp: Date.now() });
        }, 100);
        vue.nextTick(() => {
          formatAppLog("log", "at pages/message/message.vue:437", "nextTick: 确保UI已刷新");
        });
      };
      const fetchChatList = async () => {
        loading.value = true;
        error.value = null;
        try {
          if (!currentUserId.value) {
            const userId = getUserIdFromCache();
            if (!userId) {
              error.value = "用户未登录";
              loading.value = false;
              return;
            }
          }
          const cachedList = loadChatListFromCache();
          if (cachedList && cachedList.length > 0) {
            chatList.value = cachedList;
            formatAppLog("log", "at pages/message/message.vue:461", "从缓存加载了聊天列表");
          }
          const res = await getChatSessionsList();
          if (res && res.code === 1 && res.data) {
            formatAppLog("log", "at pages/message/message.vue:467", "服务器返回的聊天会话数据:", res.data);
            chatList.value = res.data.map((chat) => {
              const courseName = chat.courseName || "未知课程";
              formatAppLog("log", "at pages/message/message.vue:471", `聊天ID: ${chat.id}, 课程名称: ${courseName}`);
              return {
                id: chat.id,
                name: chat.toUserName,
                avatar: chat.toUserAvatarUrl || "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
                lastMessage: chat.lastMessage,
                time: formatTime(chat.updateTime),
                unread: chat.unReadCount,
                courseId: chat.courseId,
                courseName,
                toUserId: chat.toUserId
              };
            });
            saveChatListToCache();
            initWebSocket();
            hasMore.value = chatList.value.length >= 10;
          } else {
            error.value = "获取聊天列表失败";
            formatAppLog("error", "at pages/message/message.vue:496", "获取聊天列表返回错误", res);
          }
        } catch (err) {
          error.value = "获取聊天列表失败";
          formatAppLog("error", "at pages/message/message.vue:500", "获取聊天列表异常", err);
          throw err;
        } finally {
          loading.value = false;
          refreshing.value = false;
        }
      };
      const onRefresh = () => {
        refreshing.value = true;
        fetchChatList().then(() => {
          refreshing.value = false;
          uni.stopPullDownRefresh();
        }).catch((err) => {
          formatAppLog("error", "at pages/message/message.vue:515", "刷新失败:", err);
          refreshing.value = false;
          uni.stopPullDownRefresh();
        });
      };
      const loadMore = () => {
        if (!hasMore.value || loading.value)
          return;
        formatAppLog("log", "at pages/message/message.vue:526", "加载更多聊天记录");
      };
      const formatTime = (timeString) => {
        if (!timeString)
          return "";
        const date = new Date(timeString);
        const now = /* @__PURE__ */ new Date();
        const diff = now - date;
        if (diff < 24 * 60 * 60 * 1e3 && date.getDate() === now.getDate()) {
          return `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
        }
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);
        if (date.getDate() === yesterday.getDate() && date.getMonth() === yesterday.getMonth() && date.getFullYear() === yesterday.getFullYear()) {
          return "昨天";
        }
        if (diff < 7 * 24 * 60 * 60 * 1e3) {
          const days = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
          return days[date.getDay()];
        }
        return `${date.getMonth() + 1}月${date.getDate()}日`;
      };
      const createChatSession = async (courseId, toUserId) => {
        try {
          if (!currentUserId.value) {
            formatAppLog("error", "at pages/message/message.vue:565", "当前用户ID为空，无法创建聊天");
            return null;
          }
          if (!courseId || !toUserId) {
            formatAppLog("error", "at pages/message/message.vue:570", "缺少必要参数：courseId或toUserId");
            return null;
          }
          formatAppLog("log", "at pages/message/message.vue:574", `创建聊天会话: 课程ID=${courseId}, 接收者ID=${toUserId}`);
          const sessionData = {
            courseId,
            toUserId
          };
          const res = await createSessions(sessionData);
          if (res && res.code === 1) {
            formatAppLog("log", "at pages/message/message.vue:585", "创建聊天会话成功:", res);
            await fetchChatList();
            return res.data;
          } else {
            formatAppLog("error", "at pages/message/message.vue:590", "创建聊天会话失败:", res);
            uni.showToast({
              title: "创建聊天失败，请重试",
              icon: "none"
            });
            return null;
          }
        } catch (err) {
          formatAppLog("error", "at pages/message/message.vue:598", "创建聊天会话异常:", err);
          uni.showToast({
            title: "创建聊天失败，请重试",
            icon: "none"
          });
          return null;
        }
      };
      const startChatFromCourse = async (courseId, toUserId, toUserName, courseName) => {
        try {
          const existingChat = chatList.value.find(
            (chat) => String(chat.toUserId) === String(toUserId) && String(chat.courseId) === String(courseId)
          );
          if (existingChat) {
            formatAppLog("log", "at pages/message/message.vue:618", "找到现有聊天:", existingChat);
            handleNavigateToChat(existingChat);
            return true;
          }
          formatAppLog("log", "at pages/message/message.vue:624", "没有找到现有聊天，创建新聊天");
          const newSessionId = await createChatSession(courseId, toUserId);
          if (newSessionId) {
            await fetchChatList();
            const newChat = chatList.value.find(
              (chat) => String(chat.toUserId) === String(toUserId) && String(chat.courseId) === String(courseId)
            );
            if (newChat) {
              handleNavigateToChat(newChat);
              return true;
            } else {
              const manualChat = {
                id: newSessionId,
                toUserId,
                name: toUserName,
                courseId,
                courseName,
                avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
                unread: 0
              };
              handleNavigateToChat(manualChat);
              return true;
            }
          }
          return false;
        } catch (err) {
          formatAppLog("error", "at pages/message/message.vue:654", "从课程开始聊天失败:", err);
          return false;
        }
      };
      const handleNavigateToChat = (chatItem) => {
        uni.navigateTo({
          url: `/pages/chat/chat?id=${chatItem.id}&name=${chatItem.name}&toUserId=${chatItem.toUserId}&courseId=${chatItem.courseId}&courseName=${encodeURIComponent(chatItem.courseName)}&avatar=${encodeURIComponent(chatItem.avatar)}`,
          success: () => {
            formatAppLog("log", "at pages/message/message.vue:664", "跳转成功");
            chatItem.unread = 0;
            saveChatListToCache();
          },
          fail: (err) => {
            formatAppLog("error", "at pages/message/message.vue:671", "跳转失败", err);
            uni.showToast({
              title: "跳转聊天页面失败",
              icon: "none"
            });
          }
        });
      };
      const handleChat = (index) => {
        const chatItem = chatList.value[index];
        handleNavigateToChat(chatItem);
      };
      const goToHome = () => {
        uni.switchTab({
          url: "/pages/home/home"
        });
      };
      const handleRefresh = () => {
        fetchChatList().then(() => {
          uni.stopPullDownRefresh();
        }).catch((err) => {
          formatAppLog("error", "at pages/message/message.vue:698", "刷新失败:", err);
          uni.stopPullDownRefresh();
        });
      };
      const checkLoginStatus = () => {
        const token = uni.getStorageSync("token");
        if (!token) {
          uni.showToast({
            title: "您尚未登录，请先登录",
            icon: "none",
            duration: 2e3
          });
          setTimeout(() => {
            uni.navigateTo({
              url: "/pages/launch/launch"
            });
          }, 1500);
          return false;
        }
        return true;
      };
      onShow(() => {
        formatAppLog("log", "at pages/message/message.vue:725", "message页面显示，检查是否需要刷新聊天列表");
        try {
          const needRefresh = uni.getStorageSync("needRefreshChatList");
          if (needRefresh) {
            formatAppLog("log", "at pages/message/message.vue:731", "检测到刷新标记，刷新聊天列表");
            fetchChatList();
            uni.setStorageSync("needRefreshChatList", false);
          }
        } catch (e2) {
          formatAppLog("error", "at pages/message/message.vue:737", "检查刷新标记失败:", e2);
        }
        const app = getApp();
        if (app && app.globalData && app.globalData.needRefreshChatList) {
          formatAppLog("log", "at pages/message/message.vue:743", "检测到全局刷新标记，刷新聊天列表");
          fetchChatList();
          app.globalData.needRefreshChatList = false;
        }
        if (currentUserId.value) {
          if (wsClient.value) {
            const status = wsClient.value.connectionStatus();
            formatAppLog("log", "at pages/message/message.vue:753", "WebSocket连接状态检查:", status);
            if (status !== "OPEN") {
              formatAppLog("log", "at pages/message/message.vue:756", "WebSocket连接已断开，重新初始化");
              initWebSocket();
            } else {
              formatAppLog("log", "at pages/message/message.vue:759", "WebSocket连接正常，无需重连");
            }
          } else {
            formatAppLog("log", "at pages/message/message.vue:762", "WebSocket客户端未初始化，初始化中...");
            initWebSocket();
          }
          setTimeout(() => {
            chatList.value = JSON.parse(JSON.stringify(chatList.value));
            formatAppLog("log", "at pages/message/message.vue:769", "页面切换时强制刷新UI");
          }, 300);
        }
      });
      vue.onMounted(() => {
        if (checkLoginStatus()) {
          getUserIdFromCache();
          fetchChatList();
        }
        uni.$on("userInfoUpdated", () => {
          getUserIdFromCache();
          fetchChatList();
        });
        uni.$on("refreshChatList", (data) => {
          formatAppLog("log", "at pages/message/message.vue:789", "收到聊天列表刷新事件:", data);
          if (data && data.toUserId && String(data.toUserId) === String(currentUserId.value)) {
            formatAppLog("log", "at pages/message/message.vue:792", "当前用户是接收方，刷新聊天列表");
            fetchChatList();
          } else {
            formatAppLog("log", "at pages/message/message.vue:795", "当前用户不是接收方，无需刷新");
          }
        });
        uni.$on("global:refreshChatList", (data) => {
          formatAppLog("log", "at pages/message/message.vue:801", "收到全局聊天列表刷新事件:", data);
          if (data && data.toUserId && String(data.toUserId) === String(currentUserId.value)) {
            formatAppLog("log", "at pages/message/message.vue:804", "当前用户是接收方，刷新聊天列表");
            fetchChatList();
          } else {
            formatAppLog("log", "at pages/message/message.vue:807", "当前用户不是接收方，无需刷新");
          }
        });
        uni.$on("forceUIUpdate", (data) => {
          formatAppLog("log", "at pages/message/message.vue:813", "收到强制UI更新事件:", data);
          chatList.value = JSON.parse(JSON.stringify(chatList.value));
          vue.nextTick(() => {
            formatAppLog("log", "at pages/message/message.vue:819", "强制UI更新完成");
          });
        });
      });
      vue.onUnmounted(() => {
        uni.$off("userInfoUpdated");
        uni.$off("refreshChatList");
        uni.$off("global:refreshChatList");
        uni.$off("forceUIUpdate");
        refreshing.value = false;
        if (wsClient.value) {
          wsClient.value.resetCallbacks();
        }
      });
      onUnload(() => {
        formatAppLog("log", "at pages/message/message.vue:842", "message页面卸载，清理WebSocket状态");
        refreshing.value = false;
        if (wsClient.value) {
          wsClient.value.resetCallbacks();
        }
      });
      __expose({
        onPullDownRefresh: handleRefresh,
        startChatFromCourse
        // 导出此方法供外部调用
      });
      const __returned__ = { chatList, loading, error, currentUserId, refreshing, hasMore, wsClient, loadChatListFromCache, saveChatListToCache, loadChatMessagesFromCache, saveChatMessageToCache, getUserIdFromCache, initWebSocket, updateChatList, fetchChatList, onRefresh, loadMore, formatTime, createChatSession, startChatFromCourse, handleNavigateToChat, handleChat, goToHome, handleRefresh, checkLoginStatus, ref: vue.ref, onMounted: vue.onMounted, onUnmounted: vue.onUnmounted, nextTick: vue.nextTick, get getChatSessionsList() {
        return getChatSessionsList;
      }, get createSessions() {
        return createSessions;
      }, get WebSocketClient() {
        return WebSocketClient;
      }, get config() {
        return config;
      }, get onLoad() {
        return onLoad;
      }, get onUnload() {
        return onUnload;
      }, get onShow() {
        return onShow;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$h(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "message-container" }, [
      vue.createCommentVNode(" 搜索框 "),
      vue.createElementVNode("view", { class: "search-box" }, [
        vue.createElementVNode("view", { class: "search-input" }, [
          vue.createElementVNode("image", {
            class: "search-icon",
            src: _imports_0$2
          }),
          vue.createElementVNode("input", {
            type: "text",
            placeholder: "搜索消息"
          })
        ])
      ]),
      vue.createCommentVNode(" 加载中状态 "),
      $setup.loading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "loading-state"
      }, [
        vue.createElementVNode("image", {
          src: _imports_1$1,
          mode: "aspectFit",
          class: "loading-icon"
        }),
        vue.createElementVNode("text", { class: "loading-text" }, "正在加载聊天记录...")
      ])) : $setup.error ? (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 1 },
        [
          vue.createCommentVNode(" 错误状态 "),
          vue.createElementVNode("view", { class: "error-state" }, [
            vue.createElementVNode("image", {
              src: _imports_2$2,
              mode: "aspectFit",
              class: "error-icon"
            }),
            vue.createElementVNode("text", { class: "error-title" }, "加载失败"),
            vue.createElementVNode(
              "text",
              { class: "error-message" },
              vue.toDisplayString($setup.error),
              1
              /* TEXT */
            ),
            vue.createElementVNode("view", {
              class: "error-btn",
              onClick: $setup.fetchChatList
            }, "重新加载")
          ])
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      )) : $setup.chatList.length > 0 ? (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 2 },
        [
          vue.createCommentVNode(" 消息列表 "),
          vue.createElementVNode("scroll-view", {
            "scroll-y": "",
            class: "message-list",
            onScrolltolower: $setup.loadMore,
            "refresher-enabled": "",
            "refresher-triggered": $setup.refreshing,
            onRefresherrefresh: $setup.onRefresh,
            "refresher-background": "#f8f9fc"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.chatList, (item, index) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  class: "message-item",
                  key: index,
                  onClick: ($event) => $setup.handleChat(index),
                  "hover-class": "message-item-hover"
                }, [
                  vue.createCommentVNode(" 头像区域 "),
                  vue.createElementVNode("view", { class: "avatar-area" }, [
                    vue.createElementVNode("image", {
                      src: item.avatar,
                      class: "avatar",
                      mode: "aspectFill",
                      "lazy-load": ""
                    }, null, 8, ["src"]),
                    item.unread > 0 ? (vue.openBlock(), vue.createElementBlock(
                      "view",
                      {
                        key: 0,
                        class: "badge"
                      },
                      vue.toDisplayString(item.unread > 99 ? "99+" : item.unread),
                      1
                      /* TEXT */
                    )) : vue.createCommentVNode("v-if", true)
                  ]),
                  vue.createCommentVNode(" 内容区域 "),
                  vue.createElementVNode("view", { class: "content-area" }, [
                    vue.createCommentVNode(" 用户名和时间 "),
                    vue.createElementVNode("view", { class: "message-header" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "username" },
                        vue.toDisplayString(item.name),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "time" },
                        vue.toDisplayString(item.time),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createCommentVNode(" 课程标签 "),
                    item.courseName ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 0,
                      class: "course-label"
                    }, [
                      vue.createElementVNode("image", {
                        class: "course-icon",
                        src: _imports_3$1
                      }),
                      vue.createElementVNode("text", { class: "course-name" }, [
                        vue.createElementVNode("text", { class: "course-icon-text" }, "课程"),
                        vue.createTextVNode(
                          " " + vue.toDisplayString(item.courseName),
                          1
                          /* TEXT */
                        )
                      ])
                    ])) : vue.createCommentVNode("v-if", true),
                    vue.createCommentVNode(" 最后一条消息 "),
                    vue.createElementVNode("view", { class: "message-preview" }, [
                      vue.createElementVNode(
                        "text",
                        {
                          class: vue.normalizeClass(["message-text", { "unread": item.unread > 0 }])
                        },
                        vue.toDisplayString(item.lastMessage),
                        3
                        /* TEXT, CLASS */
                      )
                    ])
                  ])
                ], 8, ["onClick"]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            vue.createCommentVNode(" 加载更多 "),
            $setup.hasMore ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "load-more"
            }, [
              vue.createElementVNode("text", { class: "load-more-text" }, "加载更多...")
            ])) : vue.createCommentVNode("v-if", true)
          ], 40, ["refresher-triggered"])
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      )) : (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 3 },
        [
          vue.createCommentVNode(" 空状态 "),
          vue.createElementVNode("view", { class: "empty-state" }, [
            vue.createElementVNode("image", {
              src: _imports_4$1,
              mode: "aspectFit",
              class: "empty-icon"
            }),
            vue.createElementVNode("text", { class: "empty-title" }, "暂无消息"),
            vue.createElementVNode("text", { class: "empty-desc" }, "快去找老师交流学习吧"),
            vue.createElementVNode("view", {
              class: "action-button",
              onClick: $setup.goToHome
            }, [
              vue.createElementVNode("text", { class: "button-text" }, "浏览课程")
            ])
          ])
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      ))
    ]);
  }
  const PagesMessageMessage = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$h], ["__file", "D:/vue/skilio-uni-app/pages/message/message.vue"]]);
  const _sfc_main$h = {
    __name: "chat",
    setup(__props, { expose: __expose }) {
      __expose();
      const chatInfo = vue.reactive({
        id: "",
        name: "",
        avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png",
        toUserId: "",
        courseId: "",
        courseName: ""
      });
      const userInfo = vue.reactive({
        id: "self",
        name: "我",
        avatar: "https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/shuijiao.jpg"
      });
      const courseInfo = vue.reactive({
        id: "",
        userId: "",
        userName: "",
        avatarUrl: "",
        categoryName: "",
        courseName: "",
        description: "",
        imageUrl: "",
        skillcoinPrice: 0,
        loading: false,
        error: null,
        type: 1,
        courseType: 1,
        isTeacher: false
      });
      const teacherName = vue.computed(() => {
        return courseInfo.userName || courseInfo.teacherName || courseInfo.teacher && courseInfo.teacher.name || chatInfo.name || "未知教师";
      });
      const messages = vue.ref([]);
      const inputMessage = vue.ref("");
      const scrollToMessage = vue.ref("");
      const isLoading = vue.ref(false);
      const messageInput = vue.ref(null);
      const inputFocus = vue.ref(true);
      const showEmojiPanel = vue.ref(false);
      const wsClient = vue.ref(null);
      const currentUserId = vue.ref(null);
      const emojiList = [
        "😀",
        "😃",
        "😄",
        "😁",
        "😆",
        "😅",
        "😂",
        "🤣",
        "😊",
        "😇",
        "🙂",
        "🙃",
        "😉",
        "😌",
        "😍",
        "🥰",
        "😘",
        "😗",
        "😙",
        "😚",
        "😋",
        "😛",
        "😝",
        "😜",
        "🤪",
        "🤨",
        "🧐",
        "🤓",
        "😎",
        "🤩",
        "🥳",
        "😏",
        "😒",
        "😞",
        "😔",
        "😟",
        "😕",
        "🙁",
        "☹️",
        "😣",
        "😖",
        "😫",
        "😩",
        "🥺",
        "😢",
        "😭",
        "😤",
        "😠",
        "😡",
        "🤬",
        "🤯",
        "😳",
        "🥵",
        "🥶",
        "😱",
        "😨",
        "😰",
        "😥",
        "😓",
        "🤗",
        "🤔",
        "🤭",
        "🤫",
        "🤥",
        "😶",
        "😐",
        "😑",
        "😬",
        "🙄",
        "😯",
        "😦",
        "😧",
        "😮",
        "😲",
        "🥱",
        "😴",
        "🤤",
        "😪",
        "😵",
        "🤐",
        "🥴",
        "🤢",
        "🤮",
        "🤧",
        "😷",
        "🤒",
        "🤕",
        "🤑",
        "🤠",
        "👍"
      ];
      const getLocalMessages = () => {
        try {
          const localMessages = uni.getStorageSync(`chat_messages_${chatInfo.id}`);
          if (localMessages) {
            return JSON.parse(localMessages);
          }
        } catch (e2) {
          formatAppLog("error", "at pages/chat/chat.vue:285", "获取本地聊天记录失败:", e2);
        }
        return [];
      };
      const saveLocalMessages = () => {
        try {
          const invitationCount = messages.value.filter((msg) => msg.isInvitation).length;
          formatAppLog("log", "at pages/chat/chat.vue:295", `准备保存 ${messages.value.length} 条消息，其中包含 ${invitationCount} 条邀请消息`);
          if (invitationCount > 0) {
            const invitationMsg = messages.value.find((msg) => msg.isInvitation);
            formatAppLog("log", "at pages/chat/chat.vue:300", "准备保存的邀请消息示例:", JSON.stringify(invitationMsg));
          }
          uni.setStorageSync(`chat_messages_${chatInfo.id}`, JSON.stringify(messages.value));
          formatAppLog("log", "at pages/chat/chat.vue:304", `聊天 ${chatInfo.id} 的消息已保存到本地缓存`);
          const savedMessages = uni.getStorageSync(`chat_messages_${chatInfo.id}`);
          if (savedMessages) {
            const parsedMessages = JSON.parse(savedMessages);
            const savedInvitationCount = parsedMessages.filter((msg) => msg.isInvitation).length;
            formatAppLog("log", "at pages/chat/chat.vue:311", `验证: 已保存 ${parsedMessages.length} 条消息，其中包含 ${savedInvitationCount} 条邀请消息`);
          }
        } catch (e2) {
          formatAppLog("error", "at pages/chat/chat.vue:314", "保存聊天记录失败:", e2);
        }
      };
      const loadUnreadMessages = async () => {
        try {
          const chatItem = uni.getStorageSync("chat_list") || "[]";
          const chatList = JSON.parse(chatItem);
          const currentChat = chatList.find((item) => String(item.id) === String(chatInfo.id));
          if (currentChat && currentChat.unread === 0) {
            formatAppLog("log", "at pages/chat/chat.vue:328", "消息已在message页面标记为已读，仍然调用markAsRead以确保后端状态一致");
            formatAppLog("log", "at pages/chat/chat.vue:330", "将在10秒后标记消息为已读");
            setTimeout(async () => {
              try {
                await markAsRead(chatInfo.id);
                formatAppLog("log", "at pages/chat/chat.vue:334", "消息已标记为已读（10秒延迟后）");
              } catch (error) {
                formatAppLog("error", "at pages/chat/chat.vue:336", "标记消息为已读失败:", error);
              }
            }, 1e4);
            return;
          }
          const res = await getUnreadChatRecords(chatInfo.id);
          if (res && res.code === 1 && res.data && res.data.length > 0) {
            const localMessages = getLocalMessages();
            const lastLocalMessageTime = localMessages.length > 0 ? localMessages[localMessages.length - 1].time : 0;
            formatAppLog("log", "at pages/chat/chat.vue:351", `获取到${res.data.length}条未读消息`);
            const unreadMessages = res.data.map((msg) => {
              let msgTime;
              try {
                msgTime = new Date(msg.createTime).getTime();
                if (isNaN(msgTime)) {
                  const dateStr = msg.createTime.replace(" ", "T");
                  msgTime = new Date(dateStr).getTime();
                }
              } catch (e2) {
                formatAppLog("error", "at pages/chat/chat.vue:365", "解析消息时间失败:", e2);
                msgTime = Date.now();
              }
              return {
                id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                content: msg.message,
                time: msgTime,
                isSelf: false,
                fromUserId: msg.userId || null
              };
            });
            formatAppLog("log", "at pages/chat/chat.vue:378", "处理后的未读消息:", unreadMessages);
            const newMessages = unreadMessages.filter((newMsg) => {
              const recentLocalMessages = localMessages.slice(-20);
              const isDuplicate = recentLocalMessages.some((localMsg) => {
                const contentMatches = localMsg.content === newMsg.content;
                const senderMatches = localMsg.fromUserId === newMsg.fromUserId;
                const timeClose = Math.abs(localMsg.time - newMsg.time) < 3e4;
                return contentMatches && senderMatches && timeClose;
              });
              return !isDuplicate;
            });
            if (newMessages.length === 0) {
              formatAppLog("log", "at pages/chat/chat.vue:399", "所有未读消息已通过WebSocket接收，无需重复添加");
            } else {
              formatAppLog("log", "at pages/chat/chat.vue:401", `添加${newMessages.length}条新未读消息，过滤掉${unreadMessages.length - newMessages.length}条重复消息`);
              messages.value = [...messages.value, ...newMessages];
              saveLocalMessages();
              vue.nextTick(() => {
                scrollToBottom();
              });
            }
            formatAppLog("log", "at pages/chat/chat.vue:413", "将在10秒后标记消息为已读");
            setTimeout(async () => {
              try {
                await markAsRead(chatInfo.id);
                formatAppLog("log", "at pages/chat/chat.vue:417", "消息已标记为已读（10秒延迟后）");
                if (currentChat) {
                  currentChat.unread = 0;
                  uni.setStorageSync("chat_list", JSON.stringify(chatList));
                  formatAppLog("log", "at pages/chat/chat.vue:423", "本地未读计数已更新为0");
                }
              } catch (error) {
                formatAppLog("error", "at pages/chat/chat.vue:426", "标记消息为已读失败:", error);
              }
            }, 1e4);
          } else {
            formatAppLog("log", "at pages/chat/chat.vue:430", "没有未读消息或获取失败");
            formatAppLog("log", "at pages/chat/chat.vue:432", "将在10秒后标记消息为已读（确保状态一致）");
            setTimeout(async () => {
              try {
                await markAsRead(chatInfo.id);
                formatAppLog("log", "at pages/chat/chat.vue:436", "消息已标记为已读（10秒延迟后）");
              } catch (error) {
                formatAppLog("error", "at pages/chat/chat.vue:438", "标记消息为已读失败:", error);
              }
            }, 1e4);
          }
        } catch (err) {
          formatAppLog("error", "at pages/chat/chat.vue:443", "加载未读消息失败:", err);
          formatAppLog("log", "at pages/chat/chat.vue:445", "出错后将在10秒后标记消息为已读");
          setTimeout(async () => {
            try {
              await markAsRead(chatInfo.id);
              formatAppLog("log", "at pages/chat/chat.vue:449", "消息已标记为已读（出错恢复，10秒延迟后）");
            } catch (markError) {
              formatAppLog("error", "at pages/chat/chat.vue:451", "标记为已读失败:", markError);
            }
          }, 1e4);
        }
      };
      const loadChatHistory = async () => {
        var _a;
        const userId = (_a = uni.getStorageSync("userInfo")) == null ? void 0 : _a.id;
        currentUserId.value = userId;
        const localMessages = getLocalMessages();
        if (localMessages && localMessages.length > 0) {
          formatAppLog("log", "at pages/chat/chat.vue:466", "原始本地消息:", JSON.stringify(localMessages));
          messages.value = localMessages.map((msg) => {
            const isSelf = msg.fromUserId ? String(msg.fromUserId) === String(currentUserId.value) : Boolean(msg.isSelf);
            const newMsg = {
              id: msg.id || `msg-${Date.now()}`,
              content: msg.content,
              time: msg.time,
              isSelf,
              fromUserId: msg.fromUserId,
              // 保留特殊消息属性
              isSystem: msg.isSystem || false,
              isInvitation: msg.isInvitation || false,
              isSender: msg.isSender || false,
              invitationData: msg.invitationData || null,
              invitationStatus: msg.invitationStatus || "pending"
            };
            if (msg.isInvitation || msg.content === "教学邀请卡片") {
              formatAppLog("log", "at pages/chat/chat.vue:490", "检测到邀请消息:", msg);
              if (newMsg.invitationData && newMsg.invitationData.order) {
                if (newMsg.invitationData.order.status === 2) {
                  newMsg.invitationStatus = "teaching";
                } else if (newMsg.invitationData.order.status === 0) {
                  newMsg.invitationStatus = "cancelled";
                }
                if (newMsg.invitationStatus === "teaching" && !newMsg.invitationData.videoKey) {
                  const storedVideoKey = uni.getStorageSync(`video_key_${chatInfo.id}`);
                  if (storedVideoKey) {
                    formatAppLog("log", "at pages/chat/chat.vue:505", "从本地存储恢复视频密钥:", storedVideoKey);
                    newMsg.invitationData.videoKey = storedVideoKey;
                  }
                }
              }
              formatAppLog("log", "at pages/chat/chat.vue:511", "转换后的邀请消息:", newMsg);
            }
            return newMsg;
          });
          const invitationMessages = messages.value.filter((msg) => msg.isInvitation);
          formatAppLog("log", "at pages/chat/chat.vue:519", `检测到 ${invitationMessages.length} 条邀请消息`);
          formatAppLog("log", "at pages/chat/chat.vue:521", `从本地加载了 ${messages.value.length} 条消息`);
        }
        await loadUnreadMessages();
        vue.nextTick(() => {
          scrollToBottom();
        });
      };
      const loadMoreMessages = async () => {
        if (isLoading.value || messages.value.length === 0)
          return;
        isLoading.value = true;
        try {
          await new Promise((resolve) => setTimeout(resolve, 1e3));
          formatAppLog("log", "at pages/chat/chat.vue:544", "加载更多历史消息...");
          uni.showToast({
            title: "没有更多历史消息",
            icon: "none"
          });
        } catch (err) {
          formatAppLog("error", "at pages/chat/chat.vue:550", "加载更多历史消息失败:", err);
          uni.showToast({
            title: "加载历史消息失败",
            icon: "none"
          });
        } finally {
          isLoading.value = false;
        }
      };
      const sendMessageToServer = async (content) => {
        try {
          if (!chatInfo.toUserId) {
            formatAppLog("error", "at pages/chat/chat.vue:565", "接收者ID为空，无法发送消息");
            return false;
          }
          formatAppLog("log", "at pages/chat/chat.vue:569", `发送消息到用户ID: ${chatInfo.toUserId}, 内容: ${content}`);
          const messageObj = {
            chatId: chatInfo.id,
            chatMessage: content,
            fromUserId: currentUserId.value,
            toUserId: chatInfo.toUserId,
            courseId: chatInfo.courseId
          };
          const res = await sendMessage(chatInfo.toUserId, JSON.stringify(messageObj));
          if (res && res.code === 1) {
            formatAppLog("log", "at pages/chat/chat.vue:583", "消息发送成功:", res);
            return true;
          } else {
            formatAppLog("error", "at pages/chat/chat.vue:586", "消息发送失败:", res);
            return false;
          }
        } catch (err) {
          formatAppLog("error", "at pages/chat/chat.vue:590", "发送消息异常:", err);
          return false;
        }
      };
      const handleSendMessage = async () => {
        if (!inputMessage.value.trim())
          return;
        if (!currentUserId.value) {
          uni.showToast({
            title: "用户未登录，无法发送消息",
            icon: "none"
          });
          return;
        }
        if (!chatInfo.toUserId) {
          uni.showToast({
            title: "接收者信息不完整，无法发送消息",
            icon: "none"
          });
          return;
        }
        const newMessage = {
          id: `msg-${Date.now()}`,
          content: inputMessage.value,
          time: Date.now(),
          isSelf: true,
          fromUserId: currentUserId.value
        };
        messages.value.push(newMessage);
        const savedMessage = inputMessage.value;
        inputMessage.value = "";
        saveLocalMessages();
        showEmojiPanel.value = false;
        vue.nextTick(() => {
          scrollToBottom();
        });
        const success = await sendMessageToServer(savedMessage);
        if (!success) {
          uni.showToast({
            title: "消息发送失败",
            icon: "none"
          });
          const failedMessage = messages.value[messages.value.length - 1];
          if (failedMessage && failedMessage.id === newMessage.id) {
            failedMessage.sendFailed = true;
            saveLocalMessages();
          }
        }
      };
      const scrollToBottom = () => {
        if (messages.value.length > 0) {
          scrollToMessage.value = `msg-${messages.value.length - 1}`;
          setTimeout(() => {
            try {
              const query = uni.createSelectorQuery();
              query.selectViewport().scrollOffset();
              query.select(".message-list").boundingClientRect();
              query.select(`#msg-${messages.value.length - 1}`).boundingClientRect();
              query.exec((res) => {
                if (res && res[1] && res[2]) {
                  const scrollTop = res[2].top + res[0].scrollTop - res[1].top;
                  uni.pageScrollTo({
                    scrollTop,
                    duration: 100
                  });
                }
              });
            } catch (e2) {
              formatAppLog("log", "at pages/chat/chat.vue:683", "createSelectorQuery方法失败，尝试最后的方法", e2);
              try {
                const messageScroll = uni.createSelectorQuery().select(".message-list");
                if (messageScroll) {
                  messageScroll.boundingClientRect((data) => {
                    if (data) {
                      uni.pageScrollTo({
                        scrollTop: data.height * 2,
                        // 足够大的值确保滚动到底部
                        duration: 100
                      });
                    }
                  }).exec();
                }
              } catch (e3) {
                formatAppLog("error", "at pages/chat/chat.vue:699", "所有滚动方法均失败", e3);
              }
            }
          }, 100);
        }
      };
      const handleBack = () => {
        uni.navigateBack();
      };
      const showTimeDivider = (index) => {
        if (index === 0)
          return true;
        if (index >= messages.value.length)
          return false;
        const currentMsg = messages.value[index];
        const prevMsg = messages.value[index - 1];
        return currentMsg.time - prevMsg.time > 5 * 60 * 1e3;
      };
      const formatChatTime = (timestamp) => {
        const date = new Date(timestamp);
        const now = /* @__PURE__ */ new Date();
        if (date.toDateString() === now.toDateString()) {
          return date.toTimeString().substring(0, 5);
        }
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);
        if (date.toDateString() === yesterday.toDateString()) {
          return `昨天 ${date.toTimeString().substring(0, 5)}`;
        }
        const weekDays = ["日", "一", "二", "三", "四", "五", "六"];
        const dayDiff = Math.floor((now - date) / (24 * 3600 * 1e3));
        if (dayDiff < 7) {
          return `星期${weekDays[date.getDay()]} ${date.toTimeString().substring(0, 5)}`;
        }
        return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")} ${date.toTimeString().substring(0, 5)}`;
      };
      const toggleEmojiPanel = () => {
        showEmojiPanel.value = !showEmojiPanel.value;
        if (showEmojiPanel.value) {
          inputFocus.value = false;
        }
      };
      const insertEmoji = (emoji) => {
        inputMessage.value += emoji;
      };
      const initWebSocket = () => {
        var _a;
        const userId = currentUserId.value || ((_a = uni.getStorageSync("userInfo")) == null ? void 0 : _a.id);
        if (!userId) {
          formatAppLog("error", "at pages/chat/chat.vue:768", "未找到用户ID，无法初始化WebSocket");
          return;
        }
        currentUserId.value = userId;
        formatAppLog("log", "at pages/chat/chat.vue:773", "初始化WebSocket连接，用户ID:", userId);
        wsClient.value = WebSocketClient.getInstance({
          url: `${config.wsUrl}/wxWebSocket/${userId}`,
          reconnectInterval: 5e3,
          maxReconnectAttempts: 5
        });
        wsClient.value.resetCallbacks();
        wsClient.value.onOpen(() => {
          formatAppLog("log", "at pages/chat/chat.vue:787", "chat.vue: WebSocket连接成功");
          const status = wsClient.value.connectionStatus();
          formatAppLog("log", "at pages/chat/chat.vue:790", "WebSocket连接状态:", status);
        });
        wsClient.value.onMessage((data) => {
          var _a2, _b;
          try {
            formatAppLog("log", "at pages/chat/chat.vue:796", "chat.vue 收到WebSocket消息:", data);
            let message;
            if (typeof data === "string") {
              try {
                message = JSON.parse(data);
                formatAppLog("log", "at pages/chat/chat.vue:802", "消息解析结果:", message);
              } catch (parseError) {
                formatAppLog("error", "at pages/chat/chat.vue:804", "JSON解析失败:", parseError);
                formatAppLog("log", "at pages/chat/chat.vue:805", "原始消息内容:", data);
                message = {
                  chatId: chatInfo.id,
                  chatMessage: data,
                  fromUserId: null
                };
              }
            } else {
              message = data;
            }
            if (message.type === "invitation") {
              formatAppLog("log", "at pages/chat/chat.vue:819", "收到教学邀请:", message);
              uni.showModal({
                title: "教学邀请",
                content: `您收到了「${((_a2 = message.course) == null ? void 0 : _a2.courseName) || "课程"}」的教学邀请，请查看详情`,
                confirmText: "查看详情",
                success: (res) => {
                  if (res.confirm) {
                    vue.nextTick(() => {
                      scrollToBottom();
                    });
                  }
                }
              });
              const systemNotification = {
                id: `msg-${Date.now()}-system`,
                content: `📣 系统通知：您收到了「${((_b = message.course) == null ? void 0 : _b.courseName) || "未知课程"}」的教学邀请`,
                time: Date.now(),
                isSelf: false,
                isSystem: true
              };
              messages.value.push(systemNotification);
              const invitationMessage = {
                id: `msg-${Date.now()}-invitation`,
                content: "教学邀请卡片",
                time: Date.now() + 100,
                // 确保排序在系统通知之后
                isSelf: false,
                isSender: false,
                // 标记为接收者，显示按钮
                isInvitation: true,
                invitationStatus: "pending",
                // 设置初始状态为待确认
                invitationData: {
                  course: message.course || {},
                  order: message.order || {}
                }
              };
              formatAppLog("log", "at pages/chat/chat.vue:862", "添加邀请卡片消息:", invitationMessage);
              messages.value.push(invitationMessage);
              saveLocalMessages();
              formatAppLog("log", "at pages/chat/chat.vue:867", "保存后的邀请消息列表:", messages.value.filter((msg) => msg.isInvitation));
              vue.nextTick(() => {
                scrollToBottom();
              });
              return;
            }
            if (message.type === "reservation_cancelled") {
              formatAppLog("log", "at pages/chat/chat.vue:879", "收到预约取消通知:", message);
              uni.showModal({
                title: "预约已取消",
                content: `「${message.courseName || "未知课程"}」的预约已被取消`,
                showCancel: false,
                success: (res) => {
                  if (res.confirm) {
                    vue.nextTick(() => {
                      scrollToBottom();
                    });
                  }
                }
              });
              const systemMessage = {
                id: `msg-${Date.now()}-system`,
                content: `📣 系统通知：${message.cancelledBy || "对方"}已取消「${message.courseName || "未知课程"}」的预约`,
                time: Date.now(),
                isSelf: false,
                isSystem: true
              };
              messages.value.push(systemMessage);
              const invitationMessages = messages.value.filter(
                (msg) => {
                  var _a3, _b2;
                  return msg.isInvitation && ((_b2 = (_a3 = msg.invitationData) == null ? void 0 : _a3.course) == null ? void 0 : _b2.courseName) === message.courseName;
                }
              );
              if (invitationMessages.length > 0) {
                invitationMessages.forEach((invMsg) => {
                  invMsg.invitationStatus = "cancelled";
                  if (invMsg.invitationData && invMsg.invitationData.order) {
                    invMsg.invitationData.order.status = 0;
                  }
                });
              }
              saveLocalMessages();
              vue.nextTick(() => {
                scrollToBottom();
              });
              return;
            }
            if (message.type === "videoKey") {
              formatAppLog("log", "at pages/chat/chat.vue:936", "收到视频密钥通知:", message);
              const videoKey = message.videoKey;
              formatAppLog("log", "at pages/chat/chat.vue:940", "接收到视频密钥:", videoKey);
              if (videoKey) {
                uni.setStorageSync(`video_key_${chatInfo.id}`, videoKey);
              }
              uni.showModal({
                title: "授课确认",
                content: "对方已接受授课邀请，请创建视频会议",
                showCancel: false,
                success: (res) => {
                  if (res.confirm) {
                    vue.nextTick(() => {
                      scrollToBottom();
                    });
                  }
                }
              });
              const systemMessage = {
                id: `msg-${Date.now()}-system`,
                content: `📣 系统通知：对方已接受授课邀请，请创建视频会议`,
                time: Date.now(),
                isSelf: false,
                isSystem: true
              };
              messages.value.push(systemMessage);
              const invitationMessages = messages.value.filter((msg) => msg.isInvitation);
              if (invitationMessages.length > 0) {
                invitationMessages.forEach((invMsg) => {
                  if (invMsg.invitationStatus !== "cancelled") {
                    invMsg.invitationStatus = "teaching";
                    if (invMsg.invitationData && invMsg.invitationData.order) {
                      invMsg.invitationData.order.status = 2;
                    }
                    invMsg.invitationData.videoKey = videoKey;
                  }
                });
              }
              saveLocalMessages();
              vue.nextTick(() => {
                scrollToBottom();
              });
              return;
            }
            if (message.type === "meetingCode") {
              formatAppLog("log", "at pages/chat/chat.vue:1003", "收到会议码通知:", message);
              const meetingCode = message.meetingCode;
              formatAppLog("log", "at pages/chat/chat.vue:1007", "接收到会议码:", meetingCode);
              const sessionsId = message.sessionsId;
              uni.showModal({
                title: "视频会议",
                content: `视频会议已创建，会议号: ${meetingCode}，授课正在进行中`,
                showCancel: false,
                success: (res) => {
                  if (res.confirm) {
                    vue.nextTick(() => {
                      scrollToBottom();
                    });
                  }
                }
              });
              const systemMessage = {
                id: `msg-${Date.now()}-system`,
                content: `📣 系统通知：视频会议已创建，会议号: ${meetingCode}，授课正在进行中`,
                time: Date.now(),
                isSelf: false,
                isSystem: true
              };
              messages.value.push(systemMessage);
              const invitationMessages = messages.value.filter((msg) => msg.isInvitation);
              if (invitationMessages.length > 0) {
                invitationMessages.forEach((invMsg) => {
                  if (invMsg.invitationStatus !== "cancelled") {
                    invMsg.invitationData.meetingCode = meetingCode;
                    invMsg.invitationStatus = "teaching";
                    if (invMsg.invitationData && invMsg.invitationData.order) {
                      invMsg.invitationData.order.status = 2;
                    }
                  }
                });
              }
              saveLocalMessages();
              vue.nextTick(() => {
                scrollToBottom();
              });
              return;
            }
            if (!message.chatId && !message.sessionId) {
              formatAppLog("warn", "at pages/chat/chat.vue:1066", "消息格式不正确，缺少chatId或sessionId:", message);
              return;
            }
            const messageChatId = message.chatId || message.sessionId;
            formatAppLog("log", "at pages/chat/chat.vue:1072", `当前聊天ID: ${chatInfo.id}, 消息chatId: ${messageChatId}`);
            if (String(messageChatId) === String(chatInfo.id)) {
              formatAppLog("log", "at pages/chat/chat.vue:1076", "处理当前聊天的消息");
              if (message.type === "messages_cleared") {
                formatAppLog("log", "at pages/chat/chat.vue:1080", "收到消息已读通知:", message);
                return;
              }
              const chatContent = message.chatMessage || message.lastMessage || message.message || "";
              formatAppLog("log", "at pages/chat/chat.vue:1088", "消息内容:", chatContent);
              if (!chatContent) {
                formatAppLog("warn", "at pages/chat/chat.vue:1091", "消息内容为空");
                return;
              }
              const msgFromUserId = message.fromUserId || message.userId || null;
              formatAppLog("log", "at pages/chat/chat.vue:1097", `消息发送者ID: ${msgFromUserId}, 当前用户ID: ${currentUserId.value}`);
              const isSelf = msgFromUserId && String(msgFromUserId) === String(currentUserId.value);
              formatAppLog("log", "at pages/chat/chat.vue:1101", "是否为自己发送的消息:", isSelf);
              const recentMessages = messages.value.slice(-10);
              const isDuplicate = recentMessages.some((msg) => {
                const contentMatches = msg.content === chatContent;
                const senderMatches = isSelf && msg.isSelf || !isSelf && !msg.isSelf && msg.fromUserId === msgFromUserId;
                const timeClose = Date.now() - msg.time < 1e4;
                return contentMatches && senderMatches && timeClose;
              });
              if (isDuplicate) {
                formatAppLog("log", "at pages/chat/chat.vue:1118", "检测到重复消息，忽略");
                return;
              }
              const newMessage = {
                id: `msg-${Date.now()}`,
                content: chatContent,
                time: Date.now(),
                isSelf,
                fromUserId: msgFromUserId
              };
              formatAppLog("log", "at pages/chat/chat.vue:1130", "添加新消息到聊天列表:", newMessage);
              messages.value.push(newMessage);
              saveLocalMessages();
              vue.nextTick(() => {
                scrollToBottom();
              });
              if (!isSelf) {
                formatAppLog("log", "at pages/chat/chat.vue:1141", "收到新消息，将在10秒后标记为已读");
                const chatItem = uni.getStorageSync("chat_list") || "[]";
                const chatList = JSON.parse(chatItem);
                const currentChat = chatList.find((item) => String(item.id) === String(chatInfo.id));
                if (currentChat) {
                  currentChat.unread = (currentChat.unread || 0) + 1;
                  uni.setStorageSync("chat_list", JSON.stringify(chatList));
                }
                setTimeout(async () => {
                  try {
                    formatAppLog("log", "at pages/chat/chat.vue:1156", "10秒延迟结束，现在标记消息为已读");
                    await markAsRead(chatInfo.id);
                    formatAppLog("log", "at pages/chat/chat.vue:1158", "消息已成功标记为已读");
                    if (currentChat) {
                      currentChat.unread = 0;
                      uni.setStorageSync("chat_list", JSON.stringify(chatList));
                      formatAppLog("log", "at pages/chat/chat.vue:1164", "本地未读计数已更新为0");
                    }
                  } catch (error) {
                    formatAppLog("error", "at pages/chat/chat.vue:1167", "标记消息为已读失败:", error);
                  }
                }, 1e4);
              }
            } else {
              formatAppLog("log", "at pages/chat/chat.vue:1172", "消息不属于当前聊天，忽略");
            }
          } catch (err) {
            formatAppLog("error", "at pages/chat/chat.vue:1175", "处理WebSocket消息失败:", err);
          }
        });
        wsClient.value.onError((err) => {
          formatAppLog("error", "at pages/chat/chat.vue:1181", "WebSocket连接错误:", err);
        });
        wsClient.value.connect();
        formatAppLog("log", "at pages/chat/chat.vue:1186", "WebSocket连接已初始化");
      };
      const initChatSession = async () => {
        if (!chatInfo.id && chatInfo.toUserId && chatInfo.courseId) {
          try {
            formatAppLog("log", "at pages/chat/chat.vue:1194", "创建新的聊天会话");
            const sessionData = {
              toUserId: chatInfo.toUserId,
              courseId: chatInfo.courseId,
              message: "您好，我对这门课程很感兴趣，想了解更多信息。"
              // 默认消息
            };
            const res = await createSessions(sessionData);
            if (res && res.code === 1 && res.data) {
              formatAppLog("log", "at pages/chat/chat.vue:1203", "聊天会话创建成功:", res);
              chatInfo.id = res.data;
              messages.value.push({
                id: `msg-${Date.now()}`,
                content: sessionData.message,
                time: Date.now(),
                isSelf: true,
                fromUserId: currentUserId.value
              });
              saveLocalMessages();
              vue.nextTick(() => {
                scrollToBottom();
              });
            } else {
              formatAppLog("error", "at pages/chat/chat.vue:1220", "创建聊天会话失败:", res);
              uni.showToast({
                title: "创建聊天会话失败",
                icon: "none"
              });
            }
          } catch (err) {
            formatAppLog("error", "at pages/chat/chat.vue:1227", "创建聊天会话异常:", err);
            uni.showToast({
              title: "创建聊天会话失败",
              icon: "none"
            });
          }
        }
      };
      const fetchCourseInfo = async () => {
        var _a;
        if (!chatInfo.courseId) {
          formatAppLog("log", "at pages/chat/chat.vue:1239", "没有课程ID，不加载课程信息");
          return;
        }
        try {
          courseInfo.loading = true;
          courseInfo.error = null;
          formatAppLog("log", "at pages/chat/chat.vue:1247", `获取课程详情，课程ID: ${chatInfo.courseId}`);
          const res = await getCourseById(chatInfo.courseId);
          if (res && res.code === 1 && res.data) {
            formatAppLog("log", "at pages/chat/chat.vue:1251", "获取课程详情成功, 完整响应:", JSON.stringify(res.data));
            courseInfo.id = res.data.id;
            courseInfo.userId = res.data.userId;
            courseInfo.userName = res.data.userName || res.data.teacherName || "未知教师";
            courseInfo.avatarUrl = res.data.avatarUrl;
            courseInfo.categoryName = res.data.categoryName || "未分类";
            courseInfo.courseName = res.data.courseName;
            courseInfo.description = res.data.description || "暂无描述";
            courseInfo.imageUrl = res.data.imageUrl;
            courseInfo.skillcoinPrice = res.data.skillcoinPrice;
            courseInfo.type = res.data.type || 1;
            courseInfo.courseType = res.data.courseType || res.data.type || 1;
            const currentUserId2 = (_a = uni.getStorageSync("userInfo")) == null ? void 0 : _a.id;
            courseInfo.isTeacher = currentUserId2 && String(currentUserId2) === String(courseInfo.userId);
            chatInfo.courseName = res.data.courseName;
            formatAppLog("log", "at pages/chat/chat.vue:1273", "解析后的教师名称:", courseInfo.userName);
            formatAppLog("log", "at pages/chat/chat.vue:1274", "课程类型:", courseInfo.type, "是否为教师:", courseInfo.isTeacher);
          } else {
            formatAppLog("error", "at pages/chat/chat.vue:1276", "获取课程详情失败:", res);
            courseInfo.error = "获取课程信息失败";
          }
        } catch (err) {
          formatAppLog("error", "at pages/chat/chat.vue:1280", "获取课程详情异常:", err);
          courseInfo.error = "获取课程信息失败";
        } finally {
          courseInfo.loading = false;
        }
      };
      const viewCourseDetail = () => {
        const courseId = courseInfo.id || chatInfo.courseId;
        if (!courseId) {
          uni.showToast({
            title: "课程信息不完整",
            icon: "none"
          });
          return;
        }
        formatAppLog("log", "at pages/chat/chat.vue:1300", `导航到课程详情页，课程ID: ${courseId}`);
        const params = {
          id: courseId,
          title: encodeURIComponent(courseInfo.courseName || chatInfo.courseName || "未知课程"),
          type: "teach",
          // 默认为教学类型
          userName: encodeURIComponent(teacherName.value),
          price: courseInfo.skillcoinPrice || 0,
          categoryName: encodeURIComponent(courseInfo.categoryName || ""),
          image: encodeURIComponent(courseInfo.imageUrl || "")
        };
        const queryString = Object.entries(params).filter(([_2, value]) => value !== void 0 && value !== "undefined").map(([key, value]) => `${key}=${value}`).join("&");
        uni.navigateTo({
          url: `/pages/item/item?${queryString}`,
          fail: (err) => {
            formatAppLog("error", "at pages/chat/chat.vue:1322", "导航到课程详情页失败:", err);
            uni.showToast({
              title: "页面跳转失败",
              icon: "none"
            });
          }
        });
      };
      const startTeaching = () => {
        if (!chatInfo.id) {
          uni.showToast({
            title: "聊天会话未初始化",
            icon: "none"
          });
          return;
        }
        formatAppLog("log", "at pages/chat/chat.vue:1342", `发起教学，会话ID: ${chatInfo.id}`);
        uni.showModal({
          title: "发起教学",
          content: `确定要为"${courseInfo.courseName || chatInfo.courseName}"课程发起教学吗？`,
          success: (res) => {
            if (res.confirm) {
              inviteCustomer(chatInfo.id).then((res2) => {
                if (res2 && res2.code === 1) {
                  uni.showToast({
                    title: "教学邀请已发送",
                    icon: "success"
                  });
                  const systemMessage = {
                    id: `msg-${Date.now()}-system`,
                    content: `📣 系统通知：您已发起「${courseInfo.courseName || chatInfo.courseName}」的教学邀请`,
                    time: Date.now(),
                    isSelf: false,
                    isSystem: true
                  };
                  const orderId = res2.data || "";
                  formatAppLog("log", "at pages/chat/chat.vue:1370", "获取到的订单ID:", orderId);
                  const orderInfo = {
                    id: orderId,
                    // 使用API返回的订单ID
                    createTime: (/* @__PURE__ */ new Date()).toISOString(),
                    status: 1,
                    // 待确认状态
                    totalAmount: courseInfo.skillcoinPrice || 0
                  };
                  const courseData = {
                    id: courseInfo.id || chatInfo.courseId,
                    courseName: courseInfo.courseName || chatInfo.courseName,
                    imageUrl: courseInfo.imageUrl || "",
                    description: courseInfo.description || "暂无描述",
                    skillcoinPrice: courseInfo.skillcoinPrice || 0
                  };
                  const invitationMessage = {
                    id: `msg-${Date.now()}-invitation`,
                    content: "教学邀请卡片",
                    time: Date.now() + 100,
                    // 确保排序在系统通知之后
                    isSelf: false,
                    isSender: true,
                    // 标记为发送者，用于隐藏按钮
                    isInvitation: true,
                    invitationStatus: "pending",
                    // 设置初始状态为待确认
                    invitationData: {
                      course: courseData,
                      order: orderInfo
                    }
                  };
                  messages.value.push(systemMessage);
                  messages.value.push(invitationMessage);
                  formatAppLog("log", "at pages/chat/chat.vue:1407", "发送的邀请卡片消息:", invitationMessage);
                  saveLocalMessages();
                  formatAppLog("log", "at pages/chat/chat.vue:1411", "保存后的邀请消息列表:", messages.value.filter((msg) => msg.isInvitation));
                  vue.nextTick(() => {
                    scrollToBottom();
                  });
                  const teachingMessage = `请确认您是否有时间参加「${courseInfo.courseName || chatInfo.courseName}」的教学？`;
                  inputMessage.value = teachingMessage;
                  handleSendMessage();
                } else {
                  uni.showToast({
                    title: (res2 == null ? void 0 : res2.msg) || "教学邀请失败",
                    icon: "none"
                  });
                }
              }).catch((err) => {
                formatAppLog("error", "at pages/chat/chat.vue:1430", "发起教学邀请失败:", err);
                uni.showToast({
                  title: "网络错误，请重试",
                  icon: "none"
                });
              });
            }
          }
        });
      };
      const formatOrderTime = (timestamp) => {
        if (!timestamp)
          return "未知时间";
        try {
          let date;
          if (typeof timestamp === "string") {
            date = new Date(timestamp);
            if (isNaN(date.getTime())) {
              const fixedTimestamp = timestamp.replace(" ", "T");
              date = new Date(fixedTimestamp);
            }
          } else {
            date = new Date(timestamp);
          }
          if (!isNaN(date.getTime())) {
            const year = date.getFullYear();
            const month = (date.getMonth() + 1).toString().padStart(2, "0");
            const day = date.getDate().toString().padStart(2, "0");
            const hours = date.getHours().toString().padStart(2, "0");
            const minutes = date.getMinutes().toString().padStart(2, "0");
            const seconds = date.getSeconds().toString().padStart(2, "0");
            return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
          }
          return "时间格式错误";
        } catch (e2) {
          formatAppLog("error", "at pages/chat/chat.vue:1474", "格式化订单时间失败:", e2);
          return "时间格式错误";
        }
      };
      onLoad((options) => {
        if (options.id) {
          chatInfo.id = options.id;
        }
        if (options.name) {
          chatInfo.name = options.name;
        }
        if (options.toUserId) {
          chatInfo.toUserId = options.toUserId;
        }
        if (options.courseId) {
          chatInfo.courseId = options.courseId;
        }
        if (options.courseName) {
          chatInfo.courseName = decodeURIComponent(options.courseName);
        }
        if (options.avatar) {
          chatInfo.avatar = decodeURIComponent(options.avatar);
        }
        const userInfoStorage = uni.getStorageSync("userInfo");
        if (userInfoStorage) {
          userInfo.id = userInfoStorage.id;
          userInfo.name = userInfoStorage.nickname || userInfoStorage.name || "我";
          userInfo.avatar = userInfoStorage.avatarUrl || userInfoStorage.avatar || userInfo.avatar;
          currentUserId.value = userInfoStorage.id;
          formatAppLog("log", "at pages/chat/chat.vue:1507", "当前用户信息:", userInfo);
        }
        formatAppLog("log", "at pages/chat/chat.vue:1510", "聊天信息:", chatInfo);
        uni.setNavigationBarTitle({
          title: chatInfo.name
        });
        fetchCourseInfo();
        initChatSession().then(() => {
          loadChatHistory();
          initWebSocket();
        });
      });
      onUnload(() => {
        saveLocalMessages();
        if (wsClient.value) {
          wsClient.value.resetCallbacks();
        }
      });
      const handleCancelReservation = (msg) => {
        var _a;
        if (!chatInfo.id) {
          uni.showToast({
            title: "聊天会话未初始化",
            icon: "none"
          });
          return;
        }
        uni.showModal({
          title: "取消预约",
          content: `确定要取消「${((_a = msg.invitationData.course) == null ? void 0 : _a.courseName) || "未知课程"}」的预约吗？订单和会话中的消息将被删除。`,
          success: (res) => {
            if (res.confirm) {
              uni.showLoading({
                title: "取消中..."
              });
              cancelReservation(chatInfo.id).then((res2) => {
                var _a2, _b, _c;
                uni.hideLoading();
                if (res2 && res2.code === 1) {
                  uni.showToast({
                    title: "预约已取消",
                    icon: "success"
                  });
                  const systemMessage = {
                    id: `msg-${Date.now()}-system`,
                    content: `📣 系统通知：您已取消「${((_a2 = msg.invitationData.course) == null ? void 0 : _a2.courseName) || "未知课程"}」的预约`,
                    time: Date.now(),
                    isSelf: false,
                    isSystem: true
                  };
                  messages.value.push(systemMessage);
                  msg.invitationData.order.status = 0;
                  msg.invitationStatus = "cancelled";
                  saveLocalMessages();
                  vue.nextTick(() => {
                    scrollToBottom();
                  });
                  const cancelMessage = {
                    id: `msg-${Date.now()}`,
                    content: `我已取消「${((_b = msg.invitationData.course) == null ? void 0 : _b.courseName) || "未知课程"}」的预约。`,
                    time: Date.now() + 200,
                    // 确保排序在系统通知之后
                    isSelf: true,
                    // 标记为自己发送的消息
                    fromUserId: currentUserId.value
                  };
                  messages.value.push(cancelMessage);
                  saveLocalMessages();
                  vue.nextTick(() => {
                    scrollToBottom();
                  });
                  sendMessageToServer(`我已取消「${((_c = msg.invitationData.course) == null ? void 0 : _c.courseName) || "未知课程"}」的预约。`);
                } else {
                  uni.showToast({
                    title: (res2 == null ? void 0 : res2.msg) || "取消预约失败",
                    icon: "none"
                  });
                }
              }).catch((err) => {
                uni.hideLoading();
                formatAppLog("error", "at pages/chat/chat.vue:1621", "取消预约失败:", err);
                uni.showToast({
                  title: "网络错误，请重试",
                  icon: "none"
                });
              });
            }
          }
        });
      };
      const handleAcceptLectures = (msg) => {
        var _a;
        if (!chatInfo.id) {
          uni.showToast({
            title: "聊天会话未初始化",
            icon: "none"
          });
          return;
        }
        uni.showModal({
          title: "确认授课",
          content: `确定要接受「${((_a = msg.invitationData.course) == null ? void 0 : _a.courseName) || "未知课程"}」的授课邀请吗？`,
          success: (res) => {
            if (res.confirm) {
              uni.showLoading({
                title: "处理中..."
              });
              acceptLectures(chatInfo.id).then((res2) => {
                var _a2, _b, _c;
                uni.hideLoading();
                if (res2 && res2.code === 1) {
                  const videoKey = res2.data;
                  formatAppLog("log", "at pages/chat/chat.vue:1660", "获取到视频密钥:", videoKey);
                  if (videoKey) {
                    uni.setStorageSync(`video_key_${chatInfo.id}`, videoKey);
                    msg.invitationData.videoKey = videoKey;
                  }
                  uni.showToast({
                    title: "已确认授课",
                    icon: "success"
                  });
                  const systemMessage = {
                    id: `msg-${Date.now()}-system`,
                    content: `📣 系统通知：您已确认「${((_a2 = msg.invitationData.course) == null ? void 0 : _a2.courseName) || "未知课程"}」的授课邀请，等待授课人创建视频会议`,
                    time: Date.now(),
                    isSelf: false,
                    isSystem: true
                  };
                  messages.value.push(systemMessage);
                  msg.invitationData.order.status = 2;
                  msg.invitationStatus = "teaching";
                  saveLocalMessages();
                  const acceptMessage = {
                    id: `msg-${Date.now()}`,
                    content: `我已确认「${((_b = msg.invitationData.course) == null ? void 0 : _b.courseName) || "未知课程"}」的授课邀请，请创建视频会议。视频密钥：${videoKey}`,
                    time: Date.now() + 200,
                    // 确保排序在系统通知之后
                    isSelf: true,
                    // 标记为自己发送的消息
                    fromUserId: currentUserId.value
                  };
                  messages.value.push(acceptMessage);
                  saveLocalMessages();
                  vue.nextTick(() => {
                    scrollToBottom();
                  });
                  sendMessageToServer(`我已确认「${((_c = msg.invitationData.course) == null ? void 0 : _c.courseName) || "未知课程"}」的授课邀请，请创建视频会议。视频密钥：${videoKey}`);
                } else {
                  uni.showToast({
                    title: (res2 == null ? void 0 : res2.msg) || "确认授课失败",
                    icon: "none"
                  });
                }
              }).catch((err) => {
                uni.hideLoading();
                formatAppLog("error", "at pages/chat/chat.vue:1722", "确认授课失败:", err);
                uni.showToast({
                  title: "网络错误，请重试",
                  icon: "none"
                });
              });
            }
          }
        });
      };
      const __returned__ = { chatInfo, userInfo, courseInfo, teacherName, messages, inputMessage, scrollToMessage, isLoading, messageInput, inputFocus, showEmojiPanel, wsClient, currentUserId, emojiList, getLocalMessages, saveLocalMessages, loadUnreadMessages, loadChatHistory, loadMoreMessages, sendMessageToServer, handleSendMessage, scrollToBottom, handleBack, showTimeDivider, formatChatTime, toggleEmojiPanel, insertEmoji, initWebSocket, initChatSession, fetchCourseInfo, viewCourseDetail, startTeaching, formatOrderTime, handleCancelReservation, handleAcceptLectures, ref: vue.ref, reactive: vue.reactive, onMounted: vue.onMounted, computed: vue.computed, nextTick: vue.nextTick, get onLoad() {
        return onLoad;
      }, get onShow() {
        return onShow;
      }, get onUnload() {
        return onUnload;
      }, get WebSocketClient() {
        return WebSocketClient;
      }, get config() {
        return config;
      }, get sendMessage() {
        return sendMessage;
      }, get getUnreadChatRecords() {
        return getUnreadChatRecords;
      }, get markAsRead() {
        return markAsRead;
      }, get createSessions() {
        return createSessions;
      }, get inviteCustomer() {
        return inviteCustomer;
      }, get cancelReservation() {
        return cancelReservation;
      }, get acceptLectures() {
        return acceptLectures;
      }, get getCourseById() {
        return getCourseById;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "chat-container" }, [
      vue.createCommentVNode(" 聊天消息列表 "),
      vue.createElementVNode("scroll-view", {
        class: "message-list",
        "scroll-y": "",
        "scroll-into-view": $setup.scrollToMessage,
        onScrolltoupper: $setup.loadMoreMessages,
        "scroll-with-animation": "",
        ref: "messageScroll"
      }, [
        vue.createCommentVNode(" 课程信息卡片 "),
        $setup.chatInfo.courseId && !$setup.courseInfo.loading ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "course-card"
        }, [
          vue.createElementVNode("view", { class: "course-card-content" }, [
            vue.createCommentVNode(" 课程图片 "),
            vue.createElementVNode("image", {
              class: "course-image",
              src: $setup.courseInfo.imageUrl || "/static/placeholder.png",
              mode: "aspectFill"
            }, null, 8, ["src"]),
            vue.createCommentVNode(" 课程信息 "),
            vue.createElementVNode("view", { class: "course-info" }, [
              vue.createElementVNode(
                "text",
                { class: "course-name" },
                vue.toDisplayString($setup.courseInfo.courseName || $setup.chatInfo.courseName),
                1
                /* TEXT */
              ),
              vue.createElementVNode("view", { class: "course-meta" }, [
                vue.createElementVNode(
                  "text",
                  { class: "course-category" },
                  vue.toDisplayString($setup.courseInfo.categoryName),
                  1
                  /* TEXT */
                ),
                $setup.courseInfo.skillcoinPrice > 0 ? (vue.openBlock(), vue.createElementBlock(
                  "text",
                  {
                    key: 0,
                    class: "course-price"
                  },
                  vue.toDisplayString($setup.courseInfo.skillcoinPrice) + " 技能币",
                  1
                  /* TEXT */
                )) : (vue.openBlock(), vue.createElementBlock("text", {
                  key: 1,
                  class: "course-price-free"
                }, "免费"))
              ]),
              vue.createElementVNode("text", { class: "course-teacher" }, [
                vue.createElementVNode("text", { class: "teacher-label" }, "教师:"),
                vue.createElementVNode(
                  "text",
                  { class: "teacher-name" },
                  vue.toDisplayString($setup.teacherName),
                  1
                  /* TEXT */
                )
              ])
            ]),
            vue.createCommentVNode(" 按钮区域 "),
            vue.createElementVNode("view", { class: "course-buttons" }, [
              vue.createCommentVNode(" 发起教学按钮 - 仅在当前用户是教师且课程类型为教授时显示 "),
              $setup.courseInfo.isTeacher && ($setup.courseInfo.type === 1 || $setup.courseInfo.courseType === 1) ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "start-teaching-btn",
                onClick: $setup.startTeaching
              }, [
                vue.createElementVNode("text", { class: "btn-text" }, "发起教学")
              ])) : vue.createCommentVNode("v-if", true),
              vue.createCommentVNode(" 查看按钮 "),
              vue.createElementVNode("view", {
                class: "view-course-btn",
                onClick: $setup.viewCourseDetail
              }, [
                vue.createElementVNode("text", { class: "btn-text" }, "查看")
              ])
            ])
          ])
        ])) : $setup.courseInfo.loading ? (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          { key: 1 },
          [
            vue.createCommentVNode(" 课程信息加载中 "),
            vue.createElementVNode("view", { class: "course-card-loading" }, [
              vue.createElementVNode("text", null, "加载课程信息...")
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 加载更多提示 "),
        $setup.isLoading ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 2,
          class: "loading-more"
        }, [
          vue.createElementVNode("text", null, "加载更多消息...")
        ])) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 消息列表 "),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.messages, (msg, index) => {
            var _a, _b, _c, _d, _e2, _f;
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "message-item",
              key: index,
              id: `msg-${index}`
            }, [
              vue.createCommentVNode(" 时间分割线 "),
              $setup.showTimeDivider(index) ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "time-divider"
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "time-text" },
                  vue.toDisplayString($setup.formatChatTime(msg.time)),
                  1
                  /* TEXT */
                )
              ])) : vue.createCommentVNode("v-if", true),
              vue.createCommentVNode(" 消息气泡 "),
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["message-content", { "message-self": msg.isSelf, "message-system": msg.isSystem }])
                },
                [
                  vue.createCommentVNode(" 头像 - 系统消息不显示头像 "),
                  !msg.isSystem && !msg.isInvitation ? (vue.openBlock(), vue.createElementBlock("image", {
                    key: 0,
                    class: "avatar",
                    src: msg.isSelf ? $setup.userInfo.avatar : $setup.chatInfo.avatar,
                    mode: "aspectFill"
                  }, null, 8, ["src"])) : vue.createCommentVNode("v-if", true),
                  vue.createCommentVNode(" 消息内容 "),
                  !msg.isInvitation ? (vue.openBlock(), vue.createElementBlock(
                    "view",
                    {
                      key: 1,
                      class: vue.normalizeClass(["bubble", { "bubble-self": msg.isSelf, "bubble-system": msg.isSystem }])
                    },
                    [
                      vue.createElementVNode(
                        "text",
                        {
                          class: vue.normalizeClass(["message-text", { "system-text": msg.isSystem }])
                        },
                        vue.toDisplayString(msg.content),
                        3
                        /* TEXT, CLASS */
                      )
                    ],
                    2
                    /* CLASS */
                  )) : (vue.openBlock(), vue.createElementBlock(
                    vue.Fragment,
                    { key: 2 },
                    [
                      vue.createCommentVNode(" 教学邀请卡片 "),
                      vue.createElementVNode(
                        "view",
                        {
                          class: vue.normalizeClass(["invitation-card", { "cancelled": msg.invitationStatus === "cancelled", "teaching": msg.invitationStatus === "teaching" }])
                        },
                        [
                          vue.createElementVNode("view", { class: "invitation-header" }, [
                            vue.createElementVNode("text", { class: "invitation-title" }, "🎓 教学邀请"),
                            vue.createElementVNode(
                              "text",
                              {
                                class: vue.normalizeClass(["invitation-status", {
                                  "status-cancelled": msg.invitationStatus === "cancelled",
                                  "status-teaching": msg.invitationStatus === "teaching",
                                  "status-active": msg.invitationData.meetingCode
                                }])
                              },
                              vue.toDisplayString(msg.invitationStatus === "cancelled" ? "已取消" : msg.invitationData.meetingCode ? "授课进行中" : msg.invitationStatus === "teaching" ? "等待视频会议" : "待确认"),
                              3
                              /* TEXT, CLASS */
                            )
                          ]),
                          vue.createElementVNode("view", { class: "invitation-course-info" }, [
                            vue.createElementVNode("image", {
                              class: "invitation-course-image",
                              src: ((_a = msg.invitationData.course) == null ? void 0 : _a.imageUrl) || "/static/placeholder.png",
                              mode: "aspectFill"
                            }, null, 8, ["src"]),
                            vue.createElementVNode("view", { class: "invitation-course-details" }, [
                              vue.createElementVNode(
                                "text",
                                { class: "invitation-course-name" },
                                vue.toDisplayString(((_b = msg.invitationData.course) == null ? void 0 : _b.courseName) || "未知课程"),
                                1
                                /* TEXT */
                              ),
                              vue.createElementVNode(
                                "text",
                                { class: "invitation-course-price" },
                                vue.toDisplayString(((_c = msg.invitationData.course) == null ? void 0 : _c.skillcoinPrice) || 0) + " 技能币",
                                1
                                /* TEXT */
                              )
                            ])
                          ]),
                          vue.createElementVNode("view", { class: "invitation-order-info" }, [
                            vue.createElementVNode("view", { class: "invitation-info-item" }, [
                              vue.createElementVNode("text", { class: "invitation-info-label" }, "订单编号:"),
                              vue.createElementVNode(
                                "text",
                                { class: "invitation-info-value" },
                                vue.toDisplayString(((_d = msg.invitationData.order) == null ? void 0 : _d.id) || "暂无"),
                                1
                                /* TEXT */
                              )
                            ]),
                            vue.createElementVNode("view", { class: "invitation-info-item" }, [
                              vue.createElementVNode("text", { class: "invitation-info-label" }, "创建时间:"),
                              vue.createElementVNode(
                                "text",
                                { class: "invitation-info-value" },
                                vue.toDisplayString($setup.formatOrderTime((_e2 = msg.invitationData.order) == null ? void 0 : _e2.createTime)),
                                1
                                /* TEXT */
                              )
                            ]),
                            vue.createElementVNode("view", { class: "invitation-info-item" }, [
                              vue.createElementVNode("text", { class: "invitation-info-label" }, "课程描述:"),
                              vue.createElementVNode(
                                "text",
                                { class: "invitation-info-value description" },
                                vue.toDisplayString(((_f = msg.invitationData.course) == null ? void 0 : _f.description) || "暂无课程描述"),
                                1
                                /* TEXT */
                              )
                            ]),
                            vue.createCommentVNode(" 添加视频密钥显示，仅在授课中状态显示 "),
                            msg.invitationStatus === "teaching" && msg.invitationData.videoKey ? (vue.openBlock(), vue.createElementBlock("view", {
                              key: 0,
                              class: "invitation-info-item"
                            }, [
                              vue.createElementVNode("text", { class: "invitation-info-label" }, "视频密钥:"),
                              vue.createElementVNode(
                                "text",
                                { class: "invitation-info-value video-key" },
                                vue.toDisplayString(msg.invitationData.videoKey),
                                1
                                /* TEXT */
                              )
                            ])) : vue.createCommentVNode("v-if", true),
                            vue.createCommentVNode(" 添加会议码显示 "),
                            msg.invitationData.meetingCode ? (vue.openBlock(), vue.createElementBlock("view", {
                              key: 1,
                              class: "invitation-info-item"
                            }, [
                              vue.createElementVNode("text", { class: "invitation-info-label" }, "会议号:"),
                              vue.createElementVNode(
                                "text",
                                { class: "invitation-info-value meeting-code" },
                                vue.toDisplayString(msg.invitationData.meetingCode),
                                1
                                /* TEXT */
                              )
                            ])) : vue.createCommentVNode("v-if", true)
                          ]),
                          vue.createCommentVNode(" 操作按钮 - 只有接收方能看到，且只在未取消和未授课状态下显示 "),
                          !msg.isSender && !$setup.courseInfo.isTeacher && msg.invitationStatus !== "cancelled" && msg.invitationStatus !== "teaching" ? (vue.openBlock(), vue.createElementBlock("view", {
                            key: 0,
                            class: "invitation-actions"
                          }, [
                            vue.createElementVNode("view", {
                              class: "invitation-action-btn cancel-btn",
                              onClick: ($event) => $setup.handleCancelReservation(msg)
                            }, [
                              vue.createElementVNode("text", null, "取消预约")
                            ], 8, ["onClick"]),
                            vue.createElementVNode("view", {
                              class: "invitation-action-btn confirm-btn",
                              onClick: ($event) => $setup.handleAcceptLectures(msg)
                            }, [
                              vue.createElementVNode("text", null, "确认授课")
                            ], 8, ["onClick"])
                          ])) : vue.createCommentVNode("v-if", true)
                        ],
                        2
                        /* CLASS */
                      )
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  ))
                ],
                2
                /* CLASS */
              )
            ], 8, ["id"]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        vue.createCommentVNode(" 底部空白区域，防止最后的消息被输入框遮挡 "),
        vue.createElementVNode("view", { class: "message-bottom-space" })
      ], 40, ["scroll-into-view"]),
      vue.createCommentVNode(" 底部输入框 "),
      vue.createElementVNode("view", { class: "input-area" }, [
        vue.createElementVNode("view", { class: "input-box" }, [
          vue.withDirectives(vue.createElementVNode("input", {
            class: "message-input",
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.inputMessage = $event),
            placeholder: "请输入消息...",
            "confirm-type": "send",
            onConfirm: $setup.handleSendMessage,
            focus: $setup.inputFocus
          }, null, 40, ["focus"]), [
            [vue.vModelText, $setup.inputMessage]
          ]),
          vue.createElementVNode("view", {
            class: "emoji-button",
            onClick: $setup.toggleEmojiPanel
          }, [
            vue.createElementVNode("text", { class: "iconfont" }, "😀")
          ])
        ]),
        vue.createElementVNode("view", {
          class: "send-button",
          onClick: $setup.handleSendMessage
        }, [
          vue.createElementVNode("text", null, "发送")
        ])
      ]),
      vue.createCommentVNode(" 表情面板 "),
      $setup.showEmojiPanel ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "emoji-panel"
      }, [
        vue.createElementVNode("scroll-view", {
          "scroll-y": "",
          class: "emoji-container"
        }, [
          vue.createElementVNode("view", { class: "emoji-grid" }, [
            (vue.openBlock(), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.emojiList, (emoji, index) => {
                return vue.createElementVNode("view", {
                  class: "emoji-item",
                  key: index,
                  onClick: ($event) => $setup.insertEmoji(emoji)
                }, [
                  vue.createElementVNode(
                    "text",
                    null,
                    vue.toDisplayString(emoji),
                    1
                    /* TEXT */
                  )
                ], 8, ["onClick"]);
              }),
              64
              /* STABLE_FRAGMENT */
            ))
          ])
        ])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesChatChat = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g], ["__file", "D:/vue/skilio-uni-app/pages/chat/chat.vue"]]);
  const _sfc_main$g = {
    __name: "matching",
    setup(__props, { expose: __expose }) {
      __expose();
      const activeTab = vue.ref("all");
      const filterIndex = vue.ref(0);
      const source = vue.ref("");
      const teachList = vue.ref([]);
      const learnList = vue.ref([]);
      const showEmpty = vue.ref(false);
      const pageTitle = vue.ref("");
      const pageDescription = vue.ref("");
      const searchKeyword = vue.ref("");
      const categoryId = vue.ref(null);
      const generateMatchRate = () => {
        return Math.floor(Math.random() * 30) + 70;
      };
      const splitTags = (categoryName) => {
        if (!categoryName)
          return ["技能"];
        return [categoryName];
      };
      const processCoursesData = (courses, type) => {
        if (!courses || !courses.length)
          return [];
        return courses.map((course) => {
          const matchRate = generateMatchRate();
          const tags = splitTags(course.categoryName);
          return {
            id: course.id,
            skill: course.courseName,
            matchRate,
            tags,
            avatar: course.userAvatar || "https://randomuser.me/api/portraits/men/32.jpg",
            name: course.userName || "未知用户",
            bio: course.description || "暂无介绍",
            type: type === 1 ? "teach" : "learn",
            imageUrl: course.imageUrl,
            price: course.skillcoinPrice || 10,
            categoryId: course.categoryId,
            categoryName: course.categoryName
          };
        });
      };
      const loadRecommendedData = async () => {
        try {
          if (activeTab.value === "all" || activeTab.value === "teach") {
            const teachRes = await getRecommendedCourses(1, categoryId.value, searchKeyword.value);
            if (teachRes && teachRes.code === 1 && teachRes.data) {
              teachList.value = processCoursesData(teachRes.data, 1);
            } else {
              formatAppLog("error", "at pages/matching/matching.vue:225", '获取"我能教"课程列表失败', teachRes);
              teachList.value = [];
            }
          }
          if (activeTab.value === "all" || activeTab.value === "learn") {
            const learnRes = await getRecommendedCourses(0, categoryId.value, searchKeyword.value);
            if (learnRes && learnRes.code === 1 && learnRes.data) {
              learnList.value = processCoursesData(learnRes.data, 0);
            } else {
              formatAppLog("error", "at pages/matching/matching.vue:235", '获取"想学习"课程列表失败', learnRes);
              learnList.value = [];
            }
          }
          checkEmptyState();
        } catch (error) {
          formatAppLog("error", "at pages/matching/matching.vue:243", "加载推荐数据失败", error);
          showEmpty.value = true;
        }
      };
      const loadPopularData = async () => {
        try {
          const learnRes = await getRecommendedCourses(0, categoryId.value, searchKeyword.value);
          if (learnRes && learnRes.code === 1 && learnRes.data) {
            learnList.value = processCoursesData(learnRes.data, 0);
            if (activeTab.value === "all") {
              teachList.value = [];
            }
          } else {
            formatAppLog("error", "at pages/matching/matching.vue:260", "获取热门想学课程列表失败", learnRes);
            learnList.value = [];
          }
          checkEmptyState();
        } catch (error) {
          formatAppLog("error", "at pages/matching/matching.vue:267", "加载热门数据失败", error);
          showEmpty.value = true;
        }
      };
      const loadDefaultData = async () => {
        await loadRecommendedData();
      };
      const setPageHeaderBySource = (sourceValue) => {
        if (sourceValue === "recommended") {
          pageTitle.value = "推荐技能匹配";
          pageDescription.value = "为你精选的推荐技能和优质导师";
        } else if (sourceValue === "popular") {
          pageTitle.value = "热门想学技能";
          pageDescription.value = "当前最受欢迎的学习需求";
        } else {
          setDefaultPageHeader();
        }
      };
      const setDefaultPageHeader = () => {
        pageTitle.value = "为你找到的技能匹配";
        pageDescription.value = "根据你的技能需求和偏好推荐以下匹配";
      };
      const loadDataBySource = (sourceValue) => {
        if (sourceValue === "recommended") {
          loadRecommendedData();
        } else if (sourceValue === "popular") {
          loadPopularData();
        } else {
          loadDefaultData();
        }
      };
      const switchTab = (tab) => {
        activeTab.value = tab;
        loadDataBySource(source.value);
      };
      const selectFilter = async (index) => {
        filterIndex.value = index;
        await loadDataBySource(source.value);
      };
      const checkEmptyState = () => {
        if (activeTab.value === "all") {
          showEmpty.value = teachList.value.length === 0 && learnList.value.length === 0;
        } else if (activeTab.value === "teach") {
          showEmpty.value = teachList.value.length === 0;
        } else {
          showEmpty.value = learnList.value.length === 0;
        }
      };
      const navigateToDetail = (item) => {
        uni.navigateTo({
          url: `/pages/item/item?id=${item.id}&title=${encodeURIComponent(item.skill)}&type=${item.type}&imageUrl=${encodeURIComponent(item.imageUrl || "")}&userImage=${encodeURIComponent(item.avatar)}&userName=${encodeURIComponent(item.name)}&price=${item.price}&description=${encodeURIComponent(item.bio)}${item.categoryId ? `&categoryId=${item.categoryId}` : ""}${item.categoryName ? `&categoryName=${encodeURIComponent(item.categoryName)}` : ""}`
        });
      };
      const viewDetail = (item) => {
        navigateToDetail(item);
      };
      const contactUser = (item) => {
        uni.navigateTo({
          url: `/pages/chat/contact?id=${item.id}&name=${encodeURIComponent(item.name)}&avatar=${encodeURIComponent(item.avatar)}`
        });
      };
      const publishSkill = () => {
        uni.navigateTo({
          url: "/pages/release/release"
        });
      };
      vue.watch([activeTab, teachList, learnList], () => {
        checkEmptyState();
      });
      onLoad((options) => {
        formatAppLog("log", "at pages/matching/matching.vue:366", "Matching page options:", options);
        if (options.tab) {
          activeTab.value = options.tab;
        }
        if (options.categoryId) {
          categoryId.value = parseInt(options.categoryId);
        }
        if (options.keyword) {
          searchKeyword.value = options.keyword;
        }
        if (options.source) {
          source.value = options.source;
          setPageHeaderBySource(options.source);
          loadDataBySource(options.source);
        } else {
          setDefaultPageHeader();
          loadDefaultData();
        }
      });
      const __returned__ = { activeTab, filterIndex, source, teachList, learnList, showEmpty, pageTitle, pageDescription, searchKeyword, categoryId, generateMatchRate, splitTags, processCoursesData, loadRecommendedData, loadPopularData, loadDefaultData, setPageHeaderBySource, setDefaultPageHeader, loadDataBySource, switchTab, selectFilter, checkEmptyState, navigateToDetail, viewDetail, contactUser, publishSkill, ref: vue.ref, computed: vue.computed, watch: vue.watch, get onLoad() {
        return onLoad;
      }, get getRecommendedCourses() {
        return getRecommendedCourses;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 页面标题 "),
      vue.createElementVNode("view", { class: "page-header" }, [
        vue.createElementVNode(
          "text",
          { class: "page-title" },
          vue.toDisplayString($setup.pageTitle),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "text",
          { class: "page-description" },
          vue.toDisplayString($setup.pageDescription),
          1
          /* TEXT */
        )
      ]),
      vue.createCommentVNode(" 匹配类型标签 "),
      vue.createElementVNode("scroll-view", {
        class: "match-tabs",
        "scroll-x": "",
        "show-scrollbar": "false",
        enhanced: ""
      }, [
        vue.createElementVNode(
          "text",
          {
            class: vue.normalizeClass(["match-tab", { active: $setup.activeTab === "all" }]),
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.switchTab("all"))
          },
          "全部",
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "text",
          {
            class: vue.normalizeClass(["match-tab", { active: $setup.activeTab === "teach" }]),
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.switchTab("teach"))
          },
          "我能教",
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "text",
          {
            class: vue.normalizeClass(["match-tab", { active: $setup.activeTab === "learn" }]),
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.switchTab("learn"))
          },
          "想学习",
          2
          /* CLASS */
        )
      ]),
      vue.createCommentVNode(" 筛选区域 "),
      vue.createElementVNode("scroll-view", {
        class: "filter-section",
        "scroll-x": "",
        "show-scrollbar": "false",
        enhanced: ""
      }, [
        vue.createElementVNode("view", { class: "filter-options" }, [
          vue.createElementVNode(
            "text",
            {
              class: vue.normalizeClass(["filter-option", { active: $setup.filterIndex === 0 }]),
              onClick: _cache[3] || (_cache[3] = ($event) => $setup.selectFilter(0))
            },
            "全部",
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "text",
            {
              class: vue.normalizeClass(["filter-option", { active: $setup.filterIndex === 1 }]),
              onClick: _cache[4] || (_cache[4] = ($event) => $setup.selectFilter(1))
            },
            [
              vue.createElementVNode("text", { class: "filter-icon" }, "⚡"),
              vue.createTextVNode(" 匹配度优先 ")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "text",
            {
              class: vue.normalizeClass(["filter-option", { active: $setup.filterIndex === 2 }]),
              onClick: _cache[5] || (_cache[5] = ($event) => $setup.selectFilter(2))
            },
            [
              vue.createElementVNode("text", { class: "filter-icon" }, "⭐"),
              vue.createTextVNode(" 评分优先 ")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "text",
            {
              class: vue.normalizeClass(["filter-option", { active: $setup.filterIndex === 3 }]),
              onClick: _cache[6] || (_cache[6] = ($event) => $setup.selectFilter(3))
            },
            [
              vue.createElementVNode("text", { class: "filter-icon" }, "💰"),
              vue.createTextVNode(" 价格低到高 ")
            ],
            2
            /* CLASS */
          )
        ])
      ]),
      vue.createCommentVNode(" 匹配结果列表 "),
      vue.createElementVNode("scroll-view", {
        class: "match-list",
        "scroll-y": "",
        enhanced: "",
        "show-scrollbar": "false"
      }, [
        vue.createCommentVNode(" 我能教列表 "),
        $setup.activeTab === "all" || $setup.activeTab === "teach" ? (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          { key: 0 },
          vue.renderList($setup.teachList, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "match-item",
              key: item.id,
              onClick: ($event) => $setup.navigateToDetail(item)
            }, [
              vue.createElementVNode("view", { class: "match-banner high" }),
              vue.createElementVNode("view", { class: "match-header" }, [
                vue.createElementVNode("view", { class: "match-score score-high" }, [
                  vue.createElementVNode("text", { class: "icon" }, "⚡"),
                  vue.createTextVNode(
                    " " + vue.toDisplayString(item.matchRate) + "% 匹配 ",
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode(
                  "text",
                  { class: "match-skill" },
                  vue.toDisplayString(item.skill),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "match-skill-tags" }, [
                  (vue.openBlock(true), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList(item.tags, (tag, index) => {
                      return vue.openBlock(), vue.createElementBlock(
                        "text",
                        {
                          class: "match-tag",
                          key: index
                        },
                        vue.toDisplayString(tag),
                        1
                        /* TEXT */
                      );
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ]),
              vue.createElementVNode("view", { class: "match-user" }, [
                vue.createElementVNode("image", {
                  class: "user-avatar",
                  src: item.avatar,
                  mode: "aspectFill"
                }, null, 8, ["src"]),
                vue.createElementVNode("view", { class: "user-info" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "user-name" },
                    vue.toDisplayString(item.name),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "user-bio" },
                    vue.toDisplayString(item.bio),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              vue.createElementVNode("view", { class: "match-footer" }, [
                vue.createElementVNode("text", { class: "match-type type-teach" }, "我能教"),
                vue.createElementVNode("view", { class: "match-actions" }, [
                  vue.createElementVNode("text", {
                    class: "btn btn-outline",
                    onClick: vue.withModifiers(($event) => $setup.viewDetail(item), ["stop"])
                  }, "查看详情", 8, ["onClick"]),
                  vue.createElementVNode("text", {
                    class: "btn btn-primary",
                    onClick: vue.withModifiers(($event) => $setup.contactUser(item), ["stop"])
                  }, "立即联系", 8, ["onClick"])
                ])
              ])
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        )) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 想学习列表 "),
        $setup.activeTab === "all" || $setup.activeTab === "learn" ? (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          { key: 1 },
          vue.renderList($setup.learnList, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "match-item",
              key: item.id,
              onClick: ($event) => $setup.navigateToDetail(item)
            }, [
              vue.createElementVNode("view", { class: "match-banner high" }),
              vue.createElementVNode("view", { class: "match-header" }, [
                vue.createElementVNode("view", { class: "match-score score-high" }, [
                  vue.createElementVNode("text", { class: "icon" }, "⚡"),
                  vue.createTextVNode(
                    " " + vue.toDisplayString(item.matchRate) + "% 匹配 ",
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode(
                  "text",
                  { class: "match-skill" },
                  vue.toDisplayString(item.skill),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "match-skill-tags" }, [
                  (vue.openBlock(true), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList(item.tags, (tag, index) => {
                      return vue.openBlock(), vue.createElementBlock(
                        "text",
                        {
                          class: "match-tag",
                          key: index
                        },
                        vue.toDisplayString(tag),
                        1
                        /* TEXT */
                      );
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ]),
              vue.createElementVNode("view", { class: "match-user" }, [
                vue.createElementVNode("image", {
                  class: "user-avatar",
                  src: item.avatar,
                  mode: "aspectFill"
                }, null, 8, ["src"]),
                vue.createElementVNode("view", { class: "user-info" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "user-name" },
                    vue.toDisplayString(item.name),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "user-bio" },
                    vue.toDisplayString(item.bio),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              vue.createElementVNode("view", { class: "match-footer" }, [
                vue.createElementVNode("text", { class: "match-type type-learn" }, "想学习"),
                vue.createElementVNode("view", { class: "match-actions" }, [
                  vue.createElementVNode("text", {
                    class: "btn btn-outline",
                    onClick: vue.withModifiers(($event) => $setup.viewDetail(item), ["stop"])
                  }, "查看详情", 8, ["onClick"]),
                  vue.createElementVNode("text", {
                    class: "btn btn-primary",
                    onClick: vue.withModifiers(($event) => $setup.contactUser(item), ["stop"])
                  }, "立即联系", 8, ["onClick"])
                ])
              ])
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        )) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 空状态 "),
        $setup.showEmpty ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 2,
          class: "empty-state"
        }, [
          vue.createElementVNode("view", { class: "empty-icon" }, "🔍"),
          vue.createElementVNode("text", { class: "empty-title" }, "暂无匹配结果"),
          vue.createElementVNode("text", { class: "empty-description" }, "调整筛选条件或发布新需求"),
          vue.createElementVNode("text", {
            class: "btn btn-primary",
            onClick: $setup.publishSkill
          }, "发布新技能")
        ])) : vue.createCommentVNode("v-if", true)
      ])
    ]);
  }
  const PagesMatchingMatching = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f], ["__file", "D:/vue/skilio-uni-app/pages/matching/matching.vue"]]);
  const easycom = {
    autoscan: true,
    custom: {
      "^uni-(.*)": "@dcloudio/uni-ui/lib/uni-$1/uni-$1.vue"
    }
  };
  const pages = [
    {
      path: "pages/launch/launch",
      style: {
        navigationBarTitleText: "登入"
      }
    },
    {
      path: "pages/register/register",
      style: {
        navigationBarTitleText: "注册",
        navigationStyle: "custom"
      }
    },
    {
      path: "pages/home/home",
      style: {
        navigationBarTitleText: "主页"
      }
    },
    {
      path: "pages/message/message",
      style: {
        navigationBarTitleText: "消息",
        enablePullDownRefresh: true,
        backgroundTextStyle: "dark"
      }
    },
    {
      path: "pages/chat/chat",
      style: {
        navigationBarTitleText: "消息"
      }
    },
    {
      path: "pages/matching/matching",
      style: {
        navigationBarTitleText: "匹配"
      }
    },
    {
      path: "pages/release/release",
      style: {
        navigationBarTitleText: "发布"
      }
    },
    {
      path: "pages/ai/ai",
      style: {
        navigationBarTitleText: "智慧AI"
      }
    },
    {
      path: "pages/leaderboard/leaderboard",
      style: {
        navigationBarTitleText: "排行榜"
      }
    },
    {
      path: "pages/item/item",
      style: {
        navigationBarTitleText: "技能项"
      }
    },
    {
      path: "pages/profile/profile",
      style: {
        navigationBarTitleText: "个人资料"
      }
    },
    {
      path: "pages/settings/settings",
      style: {
        navigationBarTitleText: "设置"
      }
    },
    {
      path: "pages/achievements/achievements",
      style: {
        navigationBarTitleText: "成就"
      }
    },
    {
      path: "pages/wallet/wallet",
      style: {
        navigationBarTitleText: "钱包"
      }
    },
    {
      path: "pages/search/search",
      style: {
        navigationBarTitleText: "搜索"
      }
    },
    {
      path: "pages/booking_transaction/booking_transaction",
      style: {
        navigationBarTitleText: "预约"
      }
    }
  ];
  const globalStyle = {
    navigationBarTextStyle: "black",
    navigationBarTitleText: "uni-app",
    navigationBarBackgroundColor: "#F8F8F8",
    backgroundColor: "#F8F8F8"
  };
  const uniIdRouter = {};
  const tabBar = {
    selectedColor: "#1296db",
    list: [
      {
        pagePath: "pages/home/home",
        iconPath: "/static/home/homeIcon.png",
        selectedIconPath: "/static/home/homeSelectedIcon.png",
        text: "主页"
      },
      {
        pagePath: "pages/release/release",
        iconPath: "/static/release/releaseIcon.png",
        selectedIconPath: "/static/release/releaseSelectedIcon.png",
        text: "发布"
      },
      {
        pagePath: "pages/message/message",
        iconPath: "/static/message/messageIcon.png",
        selectedIconPath: "/static/message/messageSelectedIocn.png",
        text: "消息"
      },
      {
        pagePath: "pages/leaderboard/leaderboard",
        iconPath: "/static/leaderboard/leaderboardIcon.png",
        selectedIconPath: "/static/leaderboard/leaderboardSelectedIcon.png",
        text: "排行榜"
      },
      {
        pagePath: "pages/profile/profile",
        iconPath: "/static/my/myIcon.png",
        selectedIconPath: "/static/my/mySelectedIcon.png",
        text: "我的"
      }
    ]
  };
  const e = {
    easycom,
    pages,
    globalStyle,
    uniIdRouter,
    tabBar
  };
  var define_process_env_UNI_SECURE_NETWORK_CONFIG_default = [];
  function t(e2) {
    return e2 && e2.__esModule && Object.prototype.hasOwnProperty.call(e2, "default") ? e2.default : e2;
  }
  function n(e2, t2, n2) {
    return e2(n2 = { path: t2, exports: {}, require: function(e3, t3) {
      return function() {
        throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs");
      }(null == t3 && n2.path);
    } }, n2.exports), n2.exports;
  }
  var s = n(function(e2, t2) {
    var n2;
    e2.exports = (n2 = n2 || function(e3, t3) {
      var n3 = Object.create || /* @__PURE__ */ function() {
        function e4() {
        }
        return function(t4) {
          var n4;
          return e4.prototype = t4, n4 = new e4(), e4.prototype = null, n4;
        };
      }(), s2 = {}, r2 = s2.lib = {}, i2 = r2.Base = { extend: function(e4) {
        var t4 = n3(this);
        return e4 && t4.mixIn(e4), t4.hasOwnProperty("init") && this.init !== t4.init || (t4.init = function() {
          t4.$super.init.apply(this, arguments);
        }), t4.init.prototype = t4, t4.$super = this, t4;
      }, create: function() {
        var e4 = this.extend();
        return e4.init.apply(e4, arguments), e4;
      }, init: function() {
      }, mixIn: function(e4) {
        for (var t4 in e4)
          e4.hasOwnProperty(t4) && (this[t4] = e4[t4]);
        e4.hasOwnProperty("toString") && (this.toString = e4.toString);
      }, clone: function() {
        return this.init.prototype.extend(this);
      } }, o2 = r2.WordArray = i2.extend({ init: function(e4, n4) {
        e4 = this.words = e4 || [], this.sigBytes = n4 != t3 ? n4 : 4 * e4.length;
      }, toString: function(e4) {
        return (e4 || c2).stringify(this);
      }, concat: function(e4) {
        var t4 = this.words, n4 = e4.words, s3 = this.sigBytes, r3 = e4.sigBytes;
        if (this.clamp(), s3 % 4)
          for (var i3 = 0; i3 < r3; i3++) {
            var o3 = n4[i3 >>> 2] >>> 24 - i3 % 4 * 8 & 255;
            t4[s3 + i3 >>> 2] |= o3 << 24 - (s3 + i3) % 4 * 8;
          }
        else
          for (i3 = 0; i3 < r3; i3 += 4)
            t4[s3 + i3 >>> 2] = n4[i3 >>> 2];
        return this.sigBytes += r3, this;
      }, clamp: function() {
        var t4 = this.words, n4 = this.sigBytes;
        t4[n4 >>> 2] &= 4294967295 << 32 - n4 % 4 * 8, t4.length = e3.ceil(n4 / 4);
      }, clone: function() {
        var e4 = i2.clone.call(this);
        return e4.words = this.words.slice(0), e4;
      }, random: function(t4) {
        for (var n4, s3 = [], r3 = function(t5) {
          var n5 = 987654321, s4 = 4294967295;
          return function() {
            var r4 = ((n5 = 36969 * (65535 & n5) + (n5 >> 16) & s4) << 16) + (t5 = 18e3 * (65535 & t5) + (t5 >> 16) & s4) & s4;
            return r4 /= 4294967296, (r4 += 0.5) * (e3.random() > 0.5 ? 1 : -1);
          };
        }, i3 = 0; i3 < t4; i3 += 4) {
          var a3 = r3(4294967296 * (n4 || e3.random()));
          n4 = 987654071 * a3(), s3.push(4294967296 * a3() | 0);
        }
        return new o2.init(s3, t4);
      } }), a2 = s2.enc = {}, c2 = a2.Hex = { stringify: function(e4) {
        for (var t4 = e4.words, n4 = e4.sigBytes, s3 = [], r3 = 0; r3 < n4; r3++) {
          var i3 = t4[r3 >>> 2] >>> 24 - r3 % 4 * 8 & 255;
          s3.push((i3 >>> 4).toString(16)), s3.push((15 & i3).toString(16));
        }
        return s3.join("");
      }, parse: function(e4) {
        for (var t4 = e4.length, n4 = [], s3 = 0; s3 < t4; s3 += 2)
          n4[s3 >>> 3] |= parseInt(e4.substr(s3, 2), 16) << 24 - s3 % 8 * 4;
        return new o2.init(n4, t4 / 2);
      } }, u2 = a2.Latin1 = { stringify: function(e4) {
        for (var t4 = e4.words, n4 = e4.sigBytes, s3 = [], r3 = 0; r3 < n4; r3++) {
          var i3 = t4[r3 >>> 2] >>> 24 - r3 % 4 * 8 & 255;
          s3.push(String.fromCharCode(i3));
        }
        return s3.join("");
      }, parse: function(e4) {
        for (var t4 = e4.length, n4 = [], s3 = 0; s3 < t4; s3++)
          n4[s3 >>> 2] |= (255 & e4.charCodeAt(s3)) << 24 - s3 % 4 * 8;
        return new o2.init(n4, t4);
      } }, h2 = a2.Utf8 = { stringify: function(e4) {
        try {
          return decodeURIComponent(escape(u2.stringify(e4)));
        } catch (e5) {
          throw new Error("Malformed UTF-8 data");
        }
      }, parse: function(e4) {
        return u2.parse(unescape(encodeURIComponent(e4)));
      } }, l2 = r2.BufferedBlockAlgorithm = i2.extend({ reset: function() {
        this._data = new o2.init(), this._nDataBytes = 0;
      }, _append: function(e4) {
        "string" == typeof e4 && (e4 = h2.parse(e4)), this._data.concat(e4), this._nDataBytes += e4.sigBytes;
      }, _process: function(t4) {
        var n4 = this._data, s3 = n4.words, r3 = n4.sigBytes, i3 = this.blockSize, a3 = r3 / (4 * i3), c3 = (a3 = t4 ? e3.ceil(a3) : e3.max((0 | a3) - this._minBufferSize, 0)) * i3, u3 = e3.min(4 * c3, r3);
        if (c3) {
          for (var h3 = 0; h3 < c3; h3 += i3)
            this._doProcessBlock(s3, h3);
          var l3 = s3.splice(0, c3);
          n4.sigBytes -= u3;
        }
        return new o2.init(l3, u3);
      }, clone: function() {
        var e4 = i2.clone.call(this);
        return e4._data = this._data.clone(), e4;
      }, _minBufferSize: 0 });
      r2.Hasher = l2.extend({ cfg: i2.extend(), init: function(e4) {
        this.cfg = this.cfg.extend(e4), this.reset();
      }, reset: function() {
        l2.reset.call(this), this._doReset();
      }, update: function(e4) {
        return this._append(e4), this._process(), this;
      }, finalize: function(e4) {
        return e4 && this._append(e4), this._doFinalize();
      }, blockSize: 16, _createHelper: function(e4) {
        return function(t4, n4) {
          return new e4.init(n4).finalize(t4);
        };
      }, _createHmacHelper: function(e4) {
        return function(t4, n4) {
          return new d2.HMAC.init(e4, n4).finalize(t4);
        };
      } });
      var d2 = s2.algo = {};
      return s2;
    }(Math), n2);
  }), r = s, i = (n(function(e2, t2) {
    var n2;
    e2.exports = (n2 = r, function(e3) {
      var t3 = n2, s2 = t3.lib, r2 = s2.WordArray, i2 = s2.Hasher, o2 = t3.algo, a2 = [];
      !function() {
        for (var t4 = 0; t4 < 64; t4++)
          a2[t4] = 4294967296 * e3.abs(e3.sin(t4 + 1)) | 0;
      }();
      var c2 = o2.MD5 = i2.extend({ _doReset: function() {
        this._hash = new r2.init([1732584193, 4023233417, 2562383102, 271733878]);
      }, _doProcessBlock: function(e4, t4) {
        for (var n3 = 0; n3 < 16; n3++) {
          var s3 = t4 + n3, r3 = e4[s3];
          e4[s3] = 16711935 & (r3 << 8 | r3 >>> 24) | 4278255360 & (r3 << 24 | r3 >>> 8);
        }
        var i3 = this._hash.words, o3 = e4[t4 + 0], c3 = e4[t4 + 1], p2 = e4[t4 + 2], f2 = e4[t4 + 3], g2 = e4[t4 + 4], m2 = e4[t4 + 5], y2 = e4[t4 + 6], _2 = e4[t4 + 7], w2 = e4[t4 + 8], v2 = e4[t4 + 9], I2 = e4[t4 + 10], S2 = e4[t4 + 11], T2 = e4[t4 + 12], b2 = e4[t4 + 13], E2 = e4[t4 + 14], k2 = e4[t4 + 15], P2 = i3[0], C2 = i3[1], A2 = i3[2], O2 = i3[3];
        P2 = u2(P2, C2, A2, O2, o3, 7, a2[0]), O2 = u2(O2, P2, C2, A2, c3, 12, a2[1]), A2 = u2(A2, O2, P2, C2, p2, 17, a2[2]), C2 = u2(C2, A2, O2, P2, f2, 22, a2[3]), P2 = u2(P2, C2, A2, O2, g2, 7, a2[4]), O2 = u2(O2, P2, C2, A2, m2, 12, a2[5]), A2 = u2(A2, O2, P2, C2, y2, 17, a2[6]), C2 = u2(C2, A2, O2, P2, _2, 22, a2[7]), P2 = u2(P2, C2, A2, O2, w2, 7, a2[8]), O2 = u2(O2, P2, C2, A2, v2, 12, a2[9]), A2 = u2(A2, O2, P2, C2, I2, 17, a2[10]), C2 = u2(C2, A2, O2, P2, S2, 22, a2[11]), P2 = u2(P2, C2, A2, O2, T2, 7, a2[12]), O2 = u2(O2, P2, C2, A2, b2, 12, a2[13]), A2 = u2(A2, O2, P2, C2, E2, 17, a2[14]), P2 = h2(P2, C2 = u2(C2, A2, O2, P2, k2, 22, a2[15]), A2, O2, c3, 5, a2[16]), O2 = h2(O2, P2, C2, A2, y2, 9, a2[17]), A2 = h2(A2, O2, P2, C2, S2, 14, a2[18]), C2 = h2(C2, A2, O2, P2, o3, 20, a2[19]), P2 = h2(P2, C2, A2, O2, m2, 5, a2[20]), O2 = h2(O2, P2, C2, A2, I2, 9, a2[21]), A2 = h2(A2, O2, P2, C2, k2, 14, a2[22]), C2 = h2(C2, A2, O2, P2, g2, 20, a2[23]), P2 = h2(P2, C2, A2, O2, v2, 5, a2[24]), O2 = h2(O2, P2, C2, A2, E2, 9, a2[25]), A2 = h2(A2, O2, P2, C2, f2, 14, a2[26]), C2 = h2(C2, A2, O2, P2, w2, 20, a2[27]), P2 = h2(P2, C2, A2, O2, b2, 5, a2[28]), O2 = h2(O2, P2, C2, A2, p2, 9, a2[29]), A2 = h2(A2, O2, P2, C2, _2, 14, a2[30]), P2 = l2(P2, C2 = h2(C2, A2, O2, P2, T2, 20, a2[31]), A2, O2, m2, 4, a2[32]), O2 = l2(O2, P2, C2, A2, w2, 11, a2[33]), A2 = l2(A2, O2, P2, C2, S2, 16, a2[34]), C2 = l2(C2, A2, O2, P2, E2, 23, a2[35]), P2 = l2(P2, C2, A2, O2, c3, 4, a2[36]), O2 = l2(O2, P2, C2, A2, g2, 11, a2[37]), A2 = l2(A2, O2, P2, C2, _2, 16, a2[38]), C2 = l2(C2, A2, O2, P2, I2, 23, a2[39]), P2 = l2(P2, C2, A2, O2, b2, 4, a2[40]), O2 = l2(O2, P2, C2, A2, o3, 11, a2[41]), A2 = l2(A2, O2, P2, C2, f2, 16, a2[42]), C2 = l2(C2, A2, O2, P2, y2, 23, a2[43]), P2 = l2(P2, C2, A2, O2, v2, 4, a2[44]), O2 = l2(O2, P2, C2, A2, T2, 11, a2[45]), A2 = l2(A2, O2, P2, C2, k2, 16, a2[46]), P2 = d2(P2, C2 = l2(C2, A2, O2, P2, p2, 23, a2[47]), A2, O2, o3, 6, a2[48]), O2 = d2(O2, P2, C2, A2, _2, 10, a2[49]), A2 = d2(A2, O2, P2, C2, E2, 15, a2[50]), C2 = d2(C2, A2, O2, P2, m2, 21, a2[51]), P2 = d2(P2, C2, A2, O2, T2, 6, a2[52]), O2 = d2(O2, P2, C2, A2, f2, 10, a2[53]), A2 = d2(A2, O2, P2, C2, I2, 15, a2[54]), C2 = d2(C2, A2, O2, P2, c3, 21, a2[55]), P2 = d2(P2, C2, A2, O2, w2, 6, a2[56]), O2 = d2(O2, P2, C2, A2, k2, 10, a2[57]), A2 = d2(A2, O2, P2, C2, y2, 15, a2[58]), C2 = d2(C2, A2, O2, P2, b2, 21, a2[59]), P2 = d2(P2, C2, A2, O2, g2, 6, a2[60]), O2 = d2(O2, P2, C2, A2, S2, 10, a2[61]), A2 = d2(A2, O2, P2, C2, p2, 15, a2[62]), C2 = d2(C2, A2, O2, P2, v2, 21, a2[63]), i3[0] = i3[0] + P2 | 0, i3[1] = i3[1] + C2 | 0, i3[2] = i3[2] + A2 | 0, i3[3] = i3[3] + O2 | 0;
      }, _doFinalize: function() {
        var t4 = this._data, n3 = t4.words, s3 = 8 * this._nDataBytes, r3 = 8 * t4.sigBytes;
        n3[r3 >>> 5] |= 128 << 24 - r3 % 32;
        var i3 = e3.floor(s3 / 4294967296), o3 = s3;
        n3[15 + (r3 + 64 >>> 9 << 4)] = 16711935 & (i3 << 8 | i3 >>> 24) | 4278255360 & (i3 << 24 | i3 >>> 8), n3[14 + (r3 + 64 >>> 9 << 4)] = 16711935 & (o3 << 8 | o3 >>> 24) | 4278255360 & (o3 << 24 | o3 >>> 8), t4.sigBytes = 4 * (n3.length + 1), this._process();
        for (var a3 = this._hash, c3 = a3.words, u3 = 0; u3 < 4; u3++) {
          var h3 = c3[u3];
          c3[u3] = 16711935 & (h3 << 8 | h3 >>> 24) | 4278255360 & (h3 << 24 | h3 >>> 8);
        }
        return a3;
      }, clone: function() {
        var e4 = i2.clone.call(this);
        return e4._hash = this._hash.clone(), e4;
      } });
      function u2(e4, t4, n3, s3, r3, i3, o3) {
        var a3 = e4 + (t4 & n3 | ~t4 & s3) + r3 + o3;
        return (a3 << i3 | a3 >>> 32 - i3) + t4;
      }
      function h2(e4, t4, n3, s3, r3, i3, o3) {
        var a3 = e4 + (t4 & s3 | n3 & ~s3) + r3 + o3;
        return (a3 << i3 | a3 >>> 32 - i3) + t4;
      }
      function l2(e4, t4, n3, s3, r3, i3, o3) {
        var a3 = e4 + (t4 ^ n3 ^ s3) + r3 + o3;
        return (a3 << i3 | a3 >>> 32 - i3) + t4;
      }
      function d2(e4, t4, n3, s3, r3, i3, o3) {
        var a3 = e4 + (n3 ^ (t4 | ~s3)) + r3 + o3;
        return (a3 << i3 | a3 >>> 32 - i3) + t4;
      }
      t3.MD5 = i2._createHelper(c2), t3.HmacMD5 = i2._createHmacHelper(c2);
    }(Math), n2.MD5);
  }), n(function(e2, t2) {
    var n2;
    e2.exports = (n2 = r, void function() {
      var e3 = n2, t3 = e3.lib.Base, s2 = e3.enc.Utf8;
      e3.algo.HMAC = t3.extend({ init: function(e4, t4) {
        e4 = this._hasher = new e4.init(), "string" == typeof t4 && (t4 = s2.parse(t4));
        var n3 = e4.blockSize, r2 = 4 * n3;
        t4.sigBytes > r2 && (t4 = e4.finalize(t4)), t4.clamp();
        for (var i2 = this._oKey = t4.clone(), o2 = this._iKey = t4.clone(), a2 = i2.words, c2 = o2.words, u2 = 0; u2 < n3; u2++)
          a2[u2] ^= 1549556828, c2[u2] ^= 909522486;
        i2.sigBytes = o2.sigBytes = r2, this.reset();
      }, reset: function() {
        var e4 = this._hasher;
        e4.reset(), e4.update(this._iKey);
      }, update: function(e4) {
        return this._hasher.update(e4), this;
      }, finalize: function(e4) {
        var t4 = this._hasher, n3 = t4.finalize(e4);
        return t4.reset(), t4.finalize(this._oKey.clone().concat(n3));
      } });
    }());
  }), n(function(e2, t2) {
    e2.exports = r.HmacMD5;
  })), o = n(function(e2, t2) {
    e2.exports = r.enc.Utf8;
  }), a = n(function(e2, t2) {
    var n2;
    e2.exports = (n2 = r, function() {
      var e3 = n2, t3 = e3.lib.WordArray;
      function s2(e4, n3, s3) {
        for (var r2 = [], i2 = 0, o2 = 0; o2 < n3; o2++)
          if (o2 % 4) {
            var a2 = s3[e4.charCodeAt(o2 - 1)] << o2 % 4 * 2, c2 = s3[e4.charCodeAt(o2)] >>> 6 - o2 % 4 * 2;
            r2[i2 >>> 2] |= (a2 | c2) << 24 - i2 % 4 * 8, i2++;
          }
        return t3.create(r2, i2);
      }
      e3.enc.Base64 = { stringify: function(e4) {
        var t4 = e4.words, n3 = e4.sigBytes, s3 = this._map;
        e4.clamp();
        for (var r2 = [], i2 = 0; i2 < n3; i2 += 3)
          for (var o2 = (t4[i2 >>> 2] >>> 24 - i2 % 4 * 8 & 255) << 16 | (t4[i2 + 1 >>> 2] >>> 24 - (i2 + 1) % 4 * 8 & 255) << 8 | t4[i2 + 2 >>> 2] >>> 24 - (i2 + 2) % 4 * 8 & 255, a2 = 0; a2 < 4 && i2 + 0.75 * a2 < n3; a2++)
            r2.push(s3.charAt(o2 >>> 6 * (3 - a2) & 63));
        var c2 = s3.charAt(64);
        if (c2)
          for (; r2.length % 4; )
            r2.push(c2);
        return r2.join("");
      }, parse: function(e4) {
        var t4 = e4.length, n3 = this._map, r2 = this._reverseMap;
        if (!r2) {
          r2 = this._reverseMap = [];
          for (var i2 = 0; i2 < n3.length; i2++)
            r2[n3.charCodeAt(i2)] = i2;
        }
        var o2 = n3.charAt(64);
        if (o2) {
          var a2 = e4.indexOf(o2);
          -1 !== a2 && (t4 = a2);
        }
        return s2(e4, t4, r2);
      }, _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=" };
    }(), n2.enc.Base64);
  });
  const c = "uni_id_token", u = "uni_id_token_expired", h = "uniIdToken", l = { DEFAULT: "FUNCTION", FUNCTION: "FUNCTION", OBJECT: "OBJECT", CLIENT_DB: "CLIENT_DB" }, d = "pending", p = "fulfilled", f = "rejected";
  function g(e2) {
    return Object.prototype.toString.call(e2).slice(8, -1).toLowerCase();
  }
  function m(e2) {
    return "object" === g(e2);
  }
  function y(e2) {
    return "function" == typeof e2;
  }
  function _(e2) {
    return function() {
      try {
        return e2.apply(e2, arguments);
      } catch (e3) {
        console.error(e3);
      }
    };
  }
  const w = "REJECTED", v = "NOT_PENDING";
  class I {
    constructor({ createPromise: e2, retryRule: t2 = w } = {}) {
      this.createPromise = e2, this.status = null, this.promise = null, this.retryRule = t2;
    }
    get needRetry() {
      if (!this.status)
        return true;
      switch (this.retryRule) {
        case w:
          return this.status === f;
        case v:
          return this.status !== d;
      }
    }
    exec() {
      return this.needRetry ? (this.status = d, this.promise = this.createPromise().then((e2) => (this.status = p, Promise.resolve(e2)), (e2) => (this.status = f, Promise.reject(e2))), this.promise) : this.promise;
    }
  }
  class S {
    constructor() {
      this._callback = {};
    }
    addListener(e2, t2) {
      this._callback[e2] || (this._callback[e2] = []), this._callback[e2].push(t2);
    }
    on(e2, t2) {
      return this.addListener(e2, t2);
    }
    removeListener(e2, t2) {
      if (!t2)
        throw new Error('The "listener" argument must be of type function. Received undefined');
      const n2 = this._callback[e2];
      if (!n2)
        return;
      const s2 = function(e3, t3) {
        for (let n3 = e3.length - 1; n3 >= 0; n3--)
          if (e3[n3] === t3)
            return n3;
        return -1;
      }(n2, t2);
      n2.splice(s2, 1);
    }
    off(e2, t2) {
      return this.removeListener(e2, t2);
    }
    removeAllListener(e2) {
      delete this._callback[e2];
    }
    emit(e2, ...t2) {
      const n2 = this._callback[e2];
      if (n2)
        for (let e3 = 0; e3 < n2.length; e3++)
          n2[e3](...t2);
    }
  }
  function T(e2) {
    return e2 && "string" == typeof e2 ? JSON.parse(e2) : e2;
  }
  const b = true, E = "app", P = T(define_process_env_UNI_SECURE_NETWORK_CONFIG_default), C = E, A = T(""), O = T("[]") || [];
  let N = "";
  try {
    N = "__UNI__8535C89";
  } catch (e2) {
  }
  let R, L = {};
  function U(e2, t2 = {}) {
    var n2, s2;
    return n2 = L, s2 = e2, Object.prototype.hasOwnProperty.call(n2, s2) || (L[e2] = t2), L[e2];
  }
  function D() {
    return R || (R = function() {
      if ("undefined" != typeof globalThis)
        return globalThis;
      if ("undefined" != typeof self)
        return self;
      if ("undefined" != typeof window)
        return window;
      function e2() {
        return this;
      }
      return void 0 !== e2() ? e2() : new Function("return this")();
    }(), R);
  }
  L = uni._globalUniCloudObj ? uni._globalUniCloudObj : uni._globalUniCloudObj = {};
  const M = ["invoke", "success", "fail", "complete"], q = U("_globalUniCloudInterceptor");
  function F(e2, t2) {
    q[e2] || (q[e2] = {}), m(t2) && Object.keys(t2).forEach((n2) => {
      M.indexOf(n2) > -1 && function(e3, t3, n3) {
        let s2 = q[e3][t3];
        s2 || (s2 = q[e3][t3] = []), -1 === s2.indexOf(n3) && y(n3) && s2.push(n3);
      }(e2, n2, t2[n2]);
    });
  }
  function K(e2, t2) {
    q[e2] || (q[e2] = {}), m(t2) ? Object.keys(t2).forEach((n2) => {
      M.indexOf(n2) > -1 && function(e3, t3, n3) {
        const s2 = q[e3][t3];
        if (!s2)
          return;
        const r2 = s2.indexOf(n3);
        r2 > -1 && s2.splice(r2, 1);
      }(e2, n2, t2[n2]);
    }) : delete q[e2];
  }
  function j(e2, t2) {
    return e2 && 0 !== e2.length ? e2.reduce((e3, n2) => e3.then(() => n2(t2)), Promise.resolve()) : Promise.resolve();
  }
  function $(e2, t2) {
    return q[e2] && q[e2][t2] || [];
  }
  function B(e2) {
    F("callObject", e2);
  }
  const W = U("_globalUniCloudListener"), H = { RESPONSE: "response", NEED_LOGIN: "needLogin", REFRESH_TOKEN: "refreshToken" }, J = { CLIENT_DB: "clientdb", CLOUD_FUNCTION: "cloudfunction", CLOUD_OBJECT: "cloudobject" };
  function z(e2) {
    return W[e2] || (W[e2] = []), W[e2];
  }
  function V(e2, t2) {
    const n2 = z(e2);
    n2.includes(t2) || n2.push(t2);
  }
  function G(e2, t2) {
    const n2 = z(e2), s2 = n2.indexOf(t2);
    -1 !== s2 && n2.splice(s2, 1);
  }
  function Y(e2, t2) {
    const n2 = z(e2);
    for (let e3 = 0; e3 < n2.length; e3++) {
      (0, n2[e3])(t2);
    }
  }
  let Q, X = false;
  function Z() {
    return Q || (Q = new Promise((e2) => {
      X && e2(), function t2() {
        if ("function" == typeof getCurrentPages) {
          const t3 = getCurrentPages();
          t3 && t3[0] && (X = true, e2());
        }
        X || setTimeout(() => {
          t2();
        }, 30);
      }();
    }), Q);
  }
  function ee(e2) {
    const t2 = {};
    for (const n2 in e2) {
      const s2 = e2[n2];
      y(s2) && (t2[n2] = _(s2));
    }
    return t2;
  }
  class te extends Error {
    constructor(e2) {
      super(e2.message), this.errMsg = e2.message || e2.errMsg || "unknown system error", this.code = this.errCode = e2.code || e2.errCode || "SYSTEM_ERROR", this.errSubject = this.subject = e2.subject || e2.errSubject, this.cause = e2.cause, this.requestId = e2.requestId;
    }
    toJson(e2 = 0) {
      if (!(e2 >= 10))
        return e2++, { errCode: this.errCode, errMsg: this.errMsg, errSubject: this.errSubject, cause: this.cause && this.cause.toJson ? this.cause.toJson(e2) : this.cause };
    }
  }
  var ne = { request: (e2) => uni.request(e2), uploadFile: (e2) => uni.uploadFile(e2), setStorageSync: (e2, t2) => uni.setStorageSync(e2, t2), getStorageSync: (e2) => uni.getStorageSync(e2), removeStorageSync: (e2) => uni.removeStorageSync(e2), clearStorageSync: () => uni.clearStorageSync(), connectSocket: (e2) => uni.connectSocket(e2) };
  function se(e2) {
    return e2 && se(e2.__v_raw) || e2;
  }
  function re() {
    return { token: ne.getStorageSync(c) || ne.getStorageSync(h), tokenExpired: ne.getStorageSync(u) };
  }
  function ie({ token: e2, tokenExpired: t2 } = {}) {
    e2 && ne.setStorageSync(c, e2), t2 && ne.setStorageSync(u, t2);
  }
  let oe, ae;
  function ce() {
    return oe || (oe = uni.getSystemInfoSync()), oe;
  }
  function ue() {
    let e2, t2;
    try {
      if (uni.getLaunchOptionsSync) {
        if (uni.getLaunchOptionsSync.toString().indexOf("not yet implemented") > -1)
          return;
        const { scene: n2, channel: s2 } = uni.getLaunchOptionsSync();
        e2 = s2, t2 = n2;
      }
    } catch (e3) {
    }
    return { channel: e2, scene: t2 };
  }
  let he = {};
  function le() {
    const e2 = uni.getLocale && uni.getLocale() || "en";
    if (ae)
      return { ...he, ...ae, locale: e2, LOCALE: e2 };
    const t2 = ce(), { deviceId: n2, osName: s2, uniPlatform: r2, appId: i2 } = t2, o2 = ["appId", "appLanguage", "appName", "appVersion", "appVersionCode", "appWgtVersion", "browserName", "browserVersion", "deviceBrand", "deviceId", "deviceModel", "deviceType", "osName", "osVersion", "romName", "romVersion", "ua", "hostName", "hostVersion", "uniPlatform", "uniRuntimeVersion", "uniRuntimeVersionCode", "uniCompilerVersion", "uniCompilerVersionCode"];
    for (const e3 in t2)
      Object.hasOwnProperty.call(t2, e3) && -1 === o2.indexOf(e3) && delete t2[e3];
    return ae = { PLATFORM: r2, OS: s2, APPID: i2, DEVICEID: n2, ...ue(), ...t2 }, { ...he, ...ae, locale: e2, LOCALE: e2 };
  }
  var de = { sign: function(e2, t2) {
    let n2 = "";
    return Object.keys(e2).sort().forEach(function(t3) {
      e2[t3] && (n2 = n2 + "&" + t3 + "=" + e2[t3]);
    }), n2 = n2.slice(1), i(n2, t2).toString();
  }, wrappedRequest: function(e2, t2) {
    return new Promise((n2, s2) => {
      t2(Object.assign(e2, { complete(e3) {
        e3 || (e3 = {});
        const t3 = e3.data && e3.data.header && e3.data.header["x-serverless-request-id"] || e3.header && e3.header["request-id"];
        if (!e3.statusCode || e3.statusCode >= 400) {
          const n3 = e3.data && e3.data.error && e3.data.error.code || "SYS_ERR", r3 = e3.data && e3.data.error && e3.data.error.message || e3.errMsg || "request:fail";
          return s2(new te({ code: n3, message: r3, requestId: t3 }));
        }
        const r2 = e3.data;
        if (r2.error)
          return s2(new te({ code: r2.error.code, message: r2.error.message, requestId: t3 }));
        r2.result = r2.data, r2.requestId = t3, delete r2.data, n2(r2);
      } }));
    });
  }, toBase64: function(e2) {
    return a.stringify(o.parse(e2));
  } };
  var pe = class {
    constructor(e2) {
      ["spaceId", "clientSecret"].forEach((t2) => {
        if (!Object.prototype.hasOwnProperty.call(e2, t2))
          throw new Error(`${t2} required`);
      }), this.config = Object.assign({}, { endpoint: 0 === e2.spaceId.indexOf("mp-") ? "https://api.next.bspapp.com" : "https://api.bspapp.com" }, e2), this.config.provider = "aliyun", this.config.requestUrl = this.config.endpoint + "/client", this.config.envType = this.config.envType || "public", this.config.accessTokenKey = "access_token_" + this.config.spaceId, this.adapter = ne, this._getAccessTokenPromiseHub = new I({ createPromise: () => this.requestAuth(this.setupRequest({ method: "serverless.auth.user.anonymousAuthorize", params: "{}" }, "auth")).then((e3) => {
        if (!e3.result || !e3.result.accessToken)
          throw new te({ code: "AUTH_FAILED", message: "获取accessToken失败" });
        this.setAccessToken(e3.result.accessToken);
      }), retryRule: v });
    }
    get hasAccessToken() {
      return !!this.accessToken;
    }
    setAccessToken(e2) {
      this.accessToken = e2;
    }
    requestWrapped(e2) {
      return de.wrappedRequest(e2, this.adapter.request);
    }
    requestAuth(e2) {
      return this.requestWrapped(e2);
    }
    request(e2, t2) {
      return Promise.resolve().then(() => this.hasAccessToken ? t2 ? this.requestWrapped(e2) : this.requestWrapped(e2).catch((t3) => new Promise((e3, n2) => {
        !t3 || "GATEWAY_INVALID_TOKEN" !== t3.code && "InvalidParameter.InvalidToken" !== t3.code ? n2(t3) : e3();
      }).then(() => this.getAccessToken()).then(() => {
        const t4 = this.rebuildRequest(e2);
        return this.request(t4, true);
      })) : this.getAccessToken().then(() => {
        const t3 = this.rebuildRequest(e2);
        return this.request(t3, true);
      }));
    }
    rebuildRequest(e2) {
      const t2 = Object.assign({}, e2);
      return t2.data.token = this.accessToken, t2.header["x-basement-token"] = this.accessToken, t2.header["x-serverless-sign"] = de.sign(t2.data, this.config.clientSecret), t2;
    }
    setupRequest(e2, t2) {
      const n2 = Object.assign({}, e2, { spaceId: this.config.spaceId, timestamp: Date.now() }), s2 = { "Content-Type": "application/json" };
      return "auth" !== t2 && (n2.token = this.accessToken, s2["x-basement-token"] = this.accessToken), s2["x-serverless-sign"] = de.sign(n2, this.config.clientSecret), { url: this.config.requestUrl, method: "POST", data: n2, dataType: "json", header: s2 };
    }
    getAccessToken() {
      return this._getAccessTokenPromiseHub.exec();
    }
    async authorize() {
      await this.getAccessToken();
    }
    callFunction(e2) {
      const t2 = { method: "serverless.function.runtime.invoke", params: JSON.stringify({ functionTarget: e2.name, functionArgs: e2.data || {} }) };
      return this.request({ ...this.setupRequest(t2), timeout: e2.timeout });
    }
    getOSSUploadOptionsFromPath(e2) {
      const t2 = { method: "serverless.file.resource.generateProximalSign", params: JSON.stringify(e2) };
      return this.request(this.setupRequest(t2));
    }
    uploadFileToOSS({ url: e2, formData: t2, name: n2, filePath: s2, fileType: r2, onUploadProgress: i2 }) {
      return new Promise((o2, a2) => {
        const c2 = this.adapter.uploadFile({ url: e2, formData: t2, name: n2, filePath: s2, fileType: r2, header: { "X-OSS-server-side-encrpytion": "AES256" }, success(e3) {
          e3 && e3.statusCode < 400 ? o2(e3) : a2(new te({ code: "UPLOAD_FAILED", message: "文件上传失败" }));
        }, fail(e3) {
          a2(new te({ code: e3.code || "UPLOAD_FAILED", message: e3.message || e3.errMsg || "文件上传失败" }));
        } });
        "function" == typeof i2 && c2 && "function" == typeof c2.onProgressUpdate && c2.onProgressUpdate((e3) => {
          i2({ loaded: e3.totalBytesSent, total: e3.totalBytesExpectedToSend });
        });
      });
    }
    reportOSSUpload(e2) {
      const t2 = { method: "serverless.file.resource.report", params: JSON.stringify(e2) };
      return this.request(this.setupRequest(t2));
    }
    async uploadFile({ filePath: e2, cloudPath: t2, fileType: n2 = "image", cloudPathAsRealPath: s2 = false, onUploadProgress: r2, config: i2 }) {
      if ("string" !== g(t2))
        throw new te({ code: "INVALID_PARAM", message: "cloudPath必须为字符串类型" });
      if (!(t2 = t2.trim()))
        throw new te({ code: "INVALID_PARAM", message: "cloudPath不可为空" });
      if (/:\/\//.test(t2))
        throw new te({ code: "INVALID_PARAM", message: "cloudPath不合法" });
      const o2 = i2 && i2.envType || this.config.envType;
      if (s2 && ("/" !== t2[0] && (t2 = "/" + t2), t2.indexOf("\\") > -1))
        throw new te({ code: "INVALID_PARAM", message: "使用cloudPath作为路径时，cloudPath不可包含“\\”" });
      const a2 = (await this.getOSSUploadOptionsFromPath({ env: o2, filename: s2 ? t2.split("/").pop() : t2, fileId: s2 ? t2 : void 0 })).result, c2 = "https://" + a2.cdnDomain + "/" + a2.ossPath, { securityToken: u2, accessKeyId: h2, signature: l2, host: d2, ossPath: p2, id: f2, policy: m2, ossCallbackUrl: y2 } = a2, _2 = { "Cache-Control": "max-age=2592000", "Content-Disposition": "attachment", OSSAccessKeyId: h2, Signature: l2, host: d2, id: f2, key: p2, policy: m2, success_action_status: 200 };
      if (u2 && (_2["x-oss-security-token"] = u2), y2) {
        const e3 = JSON.stringify({ callbackUrl: y2, callbackBody: JSON.stringify({ fileId: f2, spaceId: this.config.spaceId }), callbackBodyType: "application/json" });
        _2.callback = de.toBase64(e3);
      }
      const w2 = { url: "https://" + a2.host, formData: _2, fileName: "file", name: "file", filePath: e2, fileType: n2 };
      if (await this.uploadFileToOSS(Object.assign({}, w2, { onUploadProgress: r2 })), y2)
        return { success: true, filePath: e2, fileID: c2 };
      if ((await this.reportOSSUpload({ id: f2 })).success)
        return { success: true, filePath: e2, fileID: c2 };
      throw new te({ code: "UPLOAD_FAILED", message: "文件上传失败" });
    }
    getTempFileURL({ fileList: e2 } = {}) {
      return new Promise((t2, n2) => {
        Array.isArray(e2) && 0 !== e2.length || n2(new te({ code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" })), t2({ fileList: e2.map((e3) => ({ fileID: e3, tempFileURL: e3 })) });
      });
    }
    async getFileInfo({ fileList: e2 } = {}) {
      if (!Array.isArray(e2) || 0 === e2.length)
        throw new te({ code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" });
      const t2 = { method: "serverless.file.resource.info", params: JSON.stringify({ id: e2.map((e3) => e3.split("?")[0]).join(",") }) };
      return { fileList: (await this.request(this.setupRequest(t2))).result };
    }
  };
  var fe = { init(e2) {
    const t2 = new pe(e2), n2 = { signInAnonymously: function() {
      return t2.authorize();
    }, getLoginState: function() {
      return Promise.resolve(false);
    } };
    return t2.auth = function() {
      return n2;
    }, t2.customAuth = t2.auth, t2;
  } };
  const ge = "undefined" != typeof location && "http:" === location.protocol ? "http:" : "https:";
  var me;
  !function(e2) {
    e2.local = "local", e2.none = "none", e2.session = "session";
  }(me || (me = {}));
  var ye = function() {
  }, _e = n(function(e2, t2) {
    var n2;
    e2.exports = (n2 = r, function(e3) {
      var t3 = n2, s2 = t3.lib, r2 = s2.WordArray, i2 = s2.Hasher, o2 = t3.algo, a2 = [], c2 = [];
      !function() {
        function t4(t5) {
          for (var n4 = e3.sqrt(t5), s4 = 2; s4 <= n4; s4++)
            if (!(t5 % s4))
              return false;
          return true;
        }
        function n3(e4) {
          return 4294967296 * (e4 - (0 | e4)) | 0;
        }
        for (var s3 = 2, r3 = 0; r3 < 64; )
          t4(s3) && (r3 < 8 && (a2[r3] = n3(e3.pow(s3, 0.5))), c2[r3] = n3(e3.pow(s3, 1 / 3)), r3++), s3++;
      }();
      var u2 = [], h2 = o2.SHA256 = i2.extend({ _doReset: function() {
        this._hash = new r2.init(a2.slice(0));
      }, _doProcessBlock: function(e4, t4) {
        for (var n3 = this._hash.words, s3 = n3[0], r3 = n3[1], i3 = n3[2], o3 = n3[3], a3 = n3[4], h3 = n3[5], l2 = n3[6], d2 = n3[7], p2 = 0; p2 < 64; p2++) {
          if (p2 < 16)
            u2[p2] = 0 | e4[t4 + p2];
          else {
            var f2 = u2[p2 - 15], g2 = (f2 << 25 | f2 >>> 7) ^ (f2 << 14 | f2 >>> 18) ^ f2 >>> 3, m2 = u2[p2 - 2], y2 = (m2 << 15 | m2 >>> 17) ^ (m2 << 13 | m2 >>> 19) ^ m2 >>> 10;
            u2[p2] = g2 + u2[p2 - 7] + y2 + u2[p2 - 16];
          }
          var _2 = s3 & r3 ^ s3 & i3 ^ r3 & i3, w2 = (s3 << 30 | s3 >>> 2) ^ (s3 << 19 | s3 >>> 13) ^ (s3 << 10 | s3 >>> 22), v2 = d2 + ((a3 << 26 | a3 >>> 6) ^ (a3 << 21 | a3 >>> 11) ^ (a3 << 7 | a3 >>> 25)) + (a3 & h3 ^ ~a3 & l2) + c2[p2] + u2[p2];
          d2 = l2, l2 = h3, h3 = a3, a3 = o3 + v2 | 0, o3 = i3, i3 = r3, r3 = s3, s3 = v2 + (w2 + _2) | 0;
        }
        n3[0] = n3[0] + s3 | 0, n3[1] = n3[1] + r3 | 0, n3[2] = n3[2] + i3 | 0, n3[3] = n3[3] + o3 | 0, n3[4] = n3[4] + a3 | 0, n3[5] = n3[5] + h3 | 0, n3[6] = n3[6] + l2 | 0, n3[7] = n3[7] + d2 | 0;
      }, _doFinalize: function() {
        var t4 = this._data, n3 = t4.words, s3 = 8 * this._nDataBytes, r3 = 8 * t4.sigBytes;
        return n3[r3 >>> 5] |= 128 << 24 - r3 % 32, n3[14 + (r3 + 64 >>> 9 << 4)] = e3.floor(s3 / 4294967296), n3[15 + (r3 + 64 >>> 9 << 4)] = s3, t4.sigBytes = 4 * n3.length, this._process(), this._hash;
      }, clone: function() {
        var e4 = i2.clone.call(this);
        return e4._hash = this._hash.clone(), e4;
      } });
      t3.SHA256 = i2._createHelper(h2), t3.HmacSHA256 = i2._createHmacHelper(h2);
    }(Math), n2.SHA256);
  }), we = _e, ve = n(function(e2, t2) {
    e2.exports = r.HmacSHA256;
  });
  const Ie = () => {
    let e2;
    if (!Promise) {
      e2 = () => {
      }, e2.promise = {};
      const t3 = () => {
        throw new te({ message: 'Your Node runtime does support ES6 Promises. Set "global.Promise" to your preferred implementation of promises.' });
      };
      return Object.defineProperty(e2.promise, "then", { get: t3 }), Object.defineProperty(e2.promise, "catch", { get: t3 }), e2;
    }
    const t2 = new Promise((t3, n2) => {
      e2 = (e3, s2) => e3 ? n2(e3) : t3(s2);
    });
    return e2.promise = t2, e2;
  };
  function Se(e2) {
    return void 0 === e2;
  }
  function Te(e2) {
    return "[object Null]" === Object.prototype.toString.call(e2);
  }
  function be(e2 = "") {
    return e2.replace(/([\s\S]+)\s+(请前往云开发AI小助手查看问题：.*)/, "$1");
  }
  function Ee(e2 = 32) {
    const t2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let n2 = "";
    for (let s2 = 0; s2 < e2; s2++)
      n2 += t2.charAt(Math.floor(62 * Math.random()));
    return n2;
  }
  var ke;
  function Pe(e2) {
    const t2 = (n2 = e2, "[object Array]" === Object.prototype.toString.call(n2) ? e2 : [e2]);
    var n2;
    for (const e3 of t2) {
      const { isMatch: t3, genAdapter: n3, runtime: s2 } = e3;
      if (t3())
        return { adapter: n3(), runtime: s2 };
    }
  }
  !function(e2) {
    e2.WEB = "web", e2.WX_MP = "wx_mp";
  }(ke || (ke = {}));
  const Ce = { adapter: null, runtime: void 0 }, Ae = ["anonymousUuidKey"];
  class Oe extends ye {
    constructor() {
      super(), Ce.adapter.root.tcbObject || (Ce.adapter.root.tcbObject = {});
    }
    setItem(e2, t2) {
      Ce.adapter.root.tcbObject[e2] = t2;
    }
    getItem(e2) {
      return Ce.adapter.root.tcbObject[e2];
    }
    removeItem(e2) {
      delete Ce.adapter.root.tcbObject[e2];
    }
    clear() {
      delete Ce.adapter.root.tcbObject;
    }
  }
  function xe(e2, t2) {
    switch (e2) {
      case "local":
        return t2.localStorage || new Oe();
      case "none":
        return new Oe();
      default:
        return t2.sessionStorage || new Oe();
    }
  }
  class Ne {
    constructor(e2) {
      if (!this._storage) {
        this._persistence = Ce.adapter.primaryStorage || e2.persistence, this._storage = xe(this._persistence, Ce.adapter);
        const t2 = `access_token_${e2.env}`, n2 = `access_token_expire_${e2.env}`, s2 = `refresh_token_${e2.env}`, r2 = `anonymous_uuid_${e2.env}`, i2 = `login_type_${e2.env}`, o2 = "device_id", a2 = `token_type_${e2.env}`, c2 = `user_info_${e2.env}`;
        this.keys = { accessTokenKey: t2, accessTokenExpireKey: n2, refreshTokenKey: s2, anonymousUuidKey: r2, loginTypeKey: i2, userInfoKey: c2, deviceIdKey: o2, tokenTypeKey: a2 };
      }
    }
    updatePersistence(e2) {
      if (e2 === this._persistence)
        return;
      const t2 = "local" === this._persistence;
      this._persistence = e2;
      const n2 = xe(e2, Ce.adapter);
      for (const e3 in this.keys) {
        const s2 = this.keys[e3];
        if (t2 && Ae.includes(e3))
          continue;
        const r2 = this._storage.getItem(s2);
        Se(r2) || Te(r2) || (n2.setItem(s2, r2), this._storage.removeItem(s2));
      }
      this._storage = n2;
    }
    setStore(e2, t2, n2) {
      if (!this._storage)
        return;
      const s2 = { version: n2 || "localCachev1", content: t2 }, r2 = JSON.stringify(s2);
      try {
        this._storage.setItem(e2, r2);
      } catch (e3) {
        throw e3;
      }
    }
    getStore(e2, t2) {
      try {
        if (!this._storage)
          return;
      } catch (e3) {
        return "";
      }
      t2 = t2 || "localCachev1";
      const n2 = this._storage.getItem(e2);
      if (!n2)
        return "";
      if (n2.indexOf(t2) >= 0) {
        return JSON.parse(n2).content;
      }
      return "";
    }
    removeStore(e2) {
      this._storage.removeItem(e2);
    }
  }
  const Re = {}, Le = {};
  function Ue(e2) {
    return Re[e2];
  }
  class De {
    constructor(e2, t2) {
      this.data = t2 || null, this.name = e2;
    }
  }
  class Me extends De {
    constructor(e2, t2) {
      super("error", { error: e2, data: t2 }), this.error = e2;
    }
  }
  const qe = new class {
    constructor() {
      this._listeners = {};
    }
    on(e2, t2) {
      return function(e3, t3, n2) {
        n2[e3] = n2[e3] || [], n2[e3].push(t3);
      }(e2, t2, this._listeners), this;
    }
    off(e2, t2) {
      return function(e3, t3, n2) {
        if (n2 && n2[e3]) {
          const s2 = n2[e3].indexOf(t3);
          -1 !== s2 && n2[e3].splice(s2, 1);
        }
      }(e2, t2, this._listeners), this;
    }
    fire(e2, t2) {
      if (e2 instanceof Me)
        return console.error(e2.error), this;
      const n2 = "string" == typeof e2 ? new De(e2, t2 || {}) : e2;
      const s2 = n2.name;
      if (this._listens(s2)) {
        n2.target = this;
        const e3 = this._listeners[s2] ? [...this._listeners[s2]] : [];
        for (const t3 of e3)
          t3.call(this, n2);
      }
      return this;
    }
    _listens(e2) {
      return this._listeners[e2] && this._listeners[e2].length > 0;
    }
  }();
  function Fe(e2, t2) {
    qe.on(e2, t2);
  }
  function Ke(e2, t2 = {}) {
    qe.fire(e2, t2);
  }
  function je(e2, t2) {
    qe.off(e2, t2);
  }
  const $e = "loginStateChanged", Be = "loginStateExpire", We = "loginTypeChanged", He = "anonymousConverted", Je = "refreshAccessToken";
  var ze;
  !function(e2) {
    e2.ANONYMOUS = "ANONYMOUS", e2.WECHAT = "WECHAT", e2.WECHAT_PUBLIC = "WECHAT-PUBLIC", e2.WECHAT_OPEN = "WECHAT-OPEN", e2.CUSTOM = "CUSTOM", e2.EMAIL = "EMAIL", e2.USERNAME = "USERNAME", e2.NULL = "NULL";
  }(ze || (ze = {}));
  class Ve {
    constructor() {
      this._fnPromiseMap = /* @__PURE__ */ new Map();
    }
    async run(e2, t2) {
      let n2 = this._fnPromiseMap.get(e2);
      return n2 || (n2 = new Promise(async (n3, s2) => {
        try {
          await this._runIdlePromise();
          const e3 = t2();
          n3(await e3);
        } catch (e3) {
          s2(e3);
        } finally {
          this._fnPromiseMap.delete(e2);
        }
      }), this._fnPromiseMap.set(e2, n2)), n2;
    }
    _runIdlePromise() {
      return Promise.resolve();
    }
  }
  class Ge {
    constructor(e2) {
      this._singlePromise = new Ve(), this._cache = Ue(e2.env), this._baseURL = `https://${e2.env}.ap-shanghai.tcb-api.tencentcloudapi.com`, this._reqClass = new Ce.adapter.reqClass({ timeout: e2.timeout, timeoutMsg: `请求在${e2.timeout / 1e3}s内未完成，已中断`, restrictedMethods: ["post"] });
    }
    _getDeviceId() {
      if (this._deviceID)
        return this._deviceID;
      const { deviceIdKey: e2 } = this._cache.keys;
      let t2 = this._cache.getStore(e2);
      return "string" == typeof t2 && t2.length >= 16 && t2.length <= 48 || (t2 = Ee(), this._cache.setStore(e2, t2)), this._deviceID = t2, t2;
    }
    async _request(e2, t2, n2 = {}) {
      const s2 = { "x-request-id": Ee(), "x-device-id": this._getDeviceId() };
      if (n2.withAccessToken) {
        const { tokenTypeKey: e3 } = this._cache.keys, t3 = await this.getAccessToken(), n3 = this._cache.getStore(e3);
        s2.authorization = `${n3} ${t3}`;
      }
      return this._reqClass["get" === n2.method ? "get" : "post"]({ url: `${this._baseURL}${e2}`, data: t2, headers: s2 });
    }
    async _fetchAccessToken() {
      const { loginTypeKey: e2, accessTokenKey: t2, accessTokenExpireKey: n2, tokenTypeKey: s2 } = this._cache.keys, r2 = this._cache.getStore(e2);
      if (r2 && r2 !== ze.ANONYMOUS)
        throw new te({ code: "INVALID_OPERATION", message: "非匿名登录不支持刷新 access token" });
      const i2 = await this._singlePromise.run("fetchAccessToken", async () => (await this._request("/auth/v1/signin/anonymously", {}, { method: "post" })).data), { access_token: o2, expires_in: a2, token_type: c2 } = i2;
      return this._cache.setStore(s2, c2), this._cache.setStore(t2, o2), this._cache.setStore(n2, Date.now() + 1e3 * a2), o2;
    }
    isAccessTokenExpired(e2, t2) {
      let n2 = true;
      return e2 && t2 && (n2 = t2 < Date.now()), n2;
    }
    async getAccessToken() {
      const { accessTokenKey: e2, accessTokenExpireKey: t2 } = this._cache.keys, n2 = this._cache.getStore(e2), s2 = this._cache.getStore(t2);
      return this.isAccessTokenExpired(n2, s2) ? this._fetchAccessToken() : n2;
    }
    async refreshAccessToken() {
      const { accessTokenKey: e2, accessTokenExpireKey: t2, loginTypeKey: n2 } = this._cache.keys;
      return this._cache.removeStore(e2), this._cache.removeStore(t2), this._cache.setStore(n2, ze.ANONYMOUS), this.getAccessToken();
    }
    async getUserInfo() {
      return this._singlePromise.run("getUserInfo", async () => (await this._request("/auth/v1/user/me", {}, { withAccessToken: true, method: "get" })).data);
    }
  }
  const Ye = ["auth.getJwt", "auth.logout", "auth.signInWithTicket", "auth.signInAnonymously", "auth.signIn", "auth.fetchAccessTokenWithRefreshToken", "auth.signUpWithEmailAndPassword", "auth.activateEndUserMail", "auth.sendPasswordResetEmail", "auth.resetPasswordWithToken", "auth.isUsernameRegistered"], Qe = { "X-SDK-Version": "1.3.5" };
  function Xe(e2, t2, n2) {
    const s2 = e2[t2];
    e2[t2] = function(t3) {
      const r2 = {}, i2 = {};
      n2.forEach((n3) => {
        const { data: s3, headers: o3 } = n3.call(e2, t3);
        Object.assign(r2, s3), Object.assign(i2, o3);
      });
      const o2 = t3.data;
      return o2 && (() => {
        var e3;
        if (e3 = o2, "[object FormData]" !== Object.prototype.toString.call(e3))
          t3.data = { ...o2, ...r2 };
        else
          for (const e4 in r2)
            o2.append(e4, r2[e4]);
      })(), t3.headers = { ...t3.headers || {}, ...i2 }, s2.call(e2, t3);
    };
  }
  function Ze() {
    const e2 = Math.random().toString(16).slice(2);
    return { data: { seqId: e2 }, headers: { ...Qe, "x-seqid": e2 } };
  }
  class et {
    constructor(e2 = {}) {
      var t2;
      this.config = e2, this._reqClass = new Ce.adapter.reqClass({ timeout: this.config.timeout, timeoutMsg: `请求在${this.config.timeout / 1e3}s内未完成，已中断`, restrictedMethods: ["post"] }), this._cache = Ue(this.config.env), this._localCache = (t2 = this.config.env, Le[t2]), this.oauth = new Ge(this.config), Xe(this._reqClass, "post", [Ze]), Xe(this._reqClass, "upload", [Ze]), Xe(this._reqClass, "download", [Ze]);
    }
    async post(e2) {
      return await this._reqClass.post(e2);
    }
    async upload(e2) {
      return await this._reqClass.upload(e2);
    }
    async download(e2) {
      return await this._reqClass.download(e2);
    }
    async refreshAccessToken() {
      let e2, t2;
      this._refreshAccessTokenPromise || (this._refreshAccessTokenPromise = this._refreshAccessToken());
      try {
        e2 = await this._refreshAccessTokenPromise;
      } catch (e3) {
        t2 = e3;
      }
      if (this._refreshAccessTokenPromise = null, this._shouldRefreshAccessTokenHook = null, t2)
        throw t2;
      return e2;
    }
    async _refreshAccessToken() {
      const { accessTokenKey: e2, accessTokenExpireKey: t2, refreshTokenKey: n2, loginTypeKey: s2, anonymousUuidKey: r2 } = this._cache.keys;
      this._cache.removeStore(e2), this._cache.removeStore(t2);
      let i2 = this._cache.getStore(n2);
      if (!i2)
        throw new te({ message: "未登录CloudBase" });
      const o2 = { refresh_token: i2 }, a2 = await this.request("auth.fetchAccessTokenWithRefreshToken", o2);
      if (a2.data.code) {
        const { code: e3 } = a2.data;
        if ("SIGN_PARAM_INVALID" === e3 || "REFRESH_TOKEN_EXPIRED" === e3 || "INVALID_REFRESH_TOKEN" === e3) {
          if (this._cache.getStore(s2) === ze.ANONYMOUS && "INVALID_REFRESH_TOKEN" === e3) {
            const e4 = this._cache.getStore(r2), t3 = this._cache.getStore(n2), s3 = await this.send("auth.signInAnonymously", { anonymous_uuid: e4, refresh_token: t3 });
            return this.setRefreshToken(s3.refresh_token), this._refreshAccessToken();
          }
          Ke(Be), this._cache.removeStore(n2);
        }
        throw new te({ code: a2.data.code, message: `刷新access token失败：${a2.data.code}` });
      }
      if (a2.data.access_token)
        return Ke(Je), this._cache.setStore(e2, a2.data.access_token), this._cache.setStore(t2, a2.data.access_token_expire + Date.now()), { accessToken: a2.data.access_token, accessTokenExpire: a2.data.access_token_expire };
      a2.data.refresh_token && (this._cache.removeStore(n2), this._cache.setStore(n2, a2.data.refresh_token), this._refreshAccessToken());
    }
    async getAccessToken() {
      const { accessTokenKey: e2, accessTokenExpireKey: t2, refreshTokenKey: n2 } = this._cache.keys;
      if (!this._cache.getStore(n2))
        throw new te({ message: "refresh token不存在，登录状态异常" });
      let s2 = this._cache.getStore(e2), r2 = this._cache.getStore(t2), i2 = true;
      return this._shouldRefreshAccessTokenHook && !await this._shouldRefreshAccessTokenHook(s2, r2) && (i2 = false), (!s2 || !r2 || r2 < Date.now()) && i2 ? this.refreshAccessToken() : { accessToken: s2, accessTokenExpire: r2 };
    }
    async request(e2, t2, n2) {
      const s2 = `x-tcb-trace_${this.config.env}`;
      let r2 = "application/x-www-form-urlencoded";
      const i2 = { action: e2, env: this.config.env, dataVersion: "2019-08-16", ...t2 };
      let o2;
      if (-1 === Ye.indexOf(e2) && (this._cache.keys, i2.access_token = await this.oauth.getAccessToken()), "storage.uploadFile" === e2) {
        o2 = new FormData();
        for (let e3 in o2)
          o2.hasOwnProperty(e3) && void 0 !== o2[e3] && o2.append(e3, i2[e3]);
        r2 = "multipart/form-data";
      } else {
        r2 = "application/json", o2 = {};
        for (let e3 in i2)
          void 0 !== i2[e3] && (o2[e3] = i2[e3]);
      }
      let a2 = { headers: { "content-type": r2 } };
      n2 && n2.timeout && (a2.timeout = n2.timeout), n2 && n2.onUploadProgress && (a2.onUploadProgress = n2.onUploadProgress);
      const c2 = this._localCache.getStore(s2);
      c2 && (a2.headers["X-TCB-Trace"] = c2);
      const { parse: u2, inQuery: h2, search: l2 } = t2;
      let d2 = { env: this.config.env };
      u2 && (d2.parse = true), h2 && (d2 = { ...h2, ...d2 });
      let p2 = function(e3, t3, n3 = {}) {
        const s3 = /\?/.test(t3);
        let r3 = "";
        for (let e4 in n3)
          "" === r3 ? !s3 && (t3 += "?") : r3 += "&", r3 += `${e4}=${encodeURIComponent(n3[e4])}`;
        return /^http(s)?\:\/\//.test(t3 += r3) ? t3 : `${e3}${t3}`;
      }(ge, "//tcb-api.tencentcloudapi.com/web", d2);
      l2 && (p2 += l2);
      const f2 = await this.post({ url: p2, data: o2, ...a2 }), g2 = f2.header && f2.header["x-tcb-trace"];
      if (g2 && this._localCache.setStore(s2, g2), 200 !== Number(f2.status) && 200 !== Number(f2.statusCode) || !f2.data)
        throw new te({ code: "NETWORK_ERROR", message: "network request error" });
      return f2;
    }
    async send(e2, t2 = {}, n2 = {}) {
      const s2 = await this.request(e2, t2, { ...n2, onUploadProgress: t2.onUploadProgress });
      if (("ACCESS_TOKEN_DISABLED" === s2.data.code || "ACCESS_TOKEN_EXPIRED" === s2.data.code) && -1 === Ye.indexOf(e2)) {
        await this.oauth.refreshAccessToken();
        const s3 = await this.request(e2, t2, { ...n2, onUploadProgress: t2.onUploadProgress });
        if (s3.data.code)
          throw new te({ code: s3.data.code, message: be(s3.data.message) });
        return s3.data;
      }
      if (s2.data.code)
        throw new te({ code: s2.data.code, message: be(s2.data.message) });
      return s2.data;
    }
    setRefreshToken(e2) {
      const { accessTokenKey: t2, accessTokenExpireKey: n2, refreshTokenKey: s2 } = this._cache.keys;
      this._cache.removeStore(t2), this._cache.removeStore(n2), this._cache.setStore(s2, e2);
    }
  }
  const tt = {};
  function nt(e2) {
    return tt[e2];
  }
  class st {
    constructor(e2) {
      this.config = e2, this._cache = Ue(e2.env), this._request = nt(e2.env);
    }
    setRefreshToken(e2) {
      const { accessTokenKey: t2, accessTokenExpireKey: n2, refreshTokenKey: s2 } = this._cache.keys;
      this._cache.removeStore(t2), this._cache.removeStore(n2), this._cache.setStore(s2, e2);
    }
    setAccessToken(e2, t2) {
      const { accessTokenKey: n2, accessTokenExpireKey: s2 } = this._cache.keys;
      this._cache.setStore(n2, e2), this._cache.setStore(s2, t2);
    }
    async refreshUserInfo() {
      const { data: e2 } = await this._request.send("auth.getUserInfo", {});
      return this.setLocalUserInfo(e2), e2;
    }
    setLocalUserInfo(e2) {
      const { userInfoKey: t2 } = this._cache.keys;
      this._cache.setStore(t2, e2);
    }
  }
  class rt {
    constructor(e2) {
      if (!e2)
        throw new te({ code: "PARAM_ERROR", message: "envId is not defined" });
      this._envId = e2, this._cache = Ue(this._envId), this._request = nt(this._envId), this.setUserInfo();
    }
    linkWithTicket(e2) {
      if ("string" != typeof e2)
        throw new te({ code: "PARAM_ERROR", message: "ticket must be string" });
      return this._request.send("auth.linkWithTicket", { ticket: e2 });
    }
    linkWithRedirect(e2) {
      e2.signInWithRedirect();
    }
    updatePassword(e2, t2) {
      return this._request.send("auth.updatePassword", { oldPassword: t2, newPassword: e2 });
    }
    updateEmail(e2) {
      return this._request.send("auth.updateEmail", { newEmail: e2 });
    }
    updateUsername(e2) {
      if ("string" != typeof e2)
        throw new te({ code: "PARAM_ERROR", message: "username must be a string" });
      return this._request.send("auth.updateUsername", { username: e2 });
    }
    async getLinkedUidList() {
      const { data: e2 } = await this._request.send("auth.getLinkedUidList", {});
      let t2 = false;
      const { users: n2 } = e2;
      return n2.forEach((e3) => {
        e3.wxOpenId && e3.wxPublicId && (t2 = true);
      }), { users: n2, hasPrimaryUid: t2 };
    }
    setPrimaryUid(e2) {
      return this._request.send("auth.setPrimaryUid", { uid: e2 });
    }
    unlink(e2) {
      return this._request.send("auth.unlink", { platform: e2 });
    }
    async update(e2) {
      const { nickName: t2, gender: n2, avatarUrl: s2, province: r2, country: i2, city: o2 } = e2, { data: a2 } = await this._request.send("auth.updateUserInfo", { nickName: t2, gender: n2, avatarUrl: s2, province: r2, country: i2, city: o2 });
      this.setLocalUserInfo(a2);
    }
    async refresh() {
      const e2 = await this._request.oauth.getUserInfo();
      return this.setLocalUserInfo(e2), e2;
    }
    setUserInfo() {
      const { userInfoKey: e2 } = this._cache.keys, t2 = this._cache.getStore(e2);
      ["uid", "loginType", "openid", "wxOpenId", "wxPublicId", "unionId", "qqMiniOpenId", "email", "hasPassword", "customUserId", "nickName", "gender", "avatarUrl"].forEach((e3) => {
        this[e3] = t2[e3];
      }), this.location = { country: t2.country, province: t2.province, city: t2.city };
    }
    setLocalUserInfo(e2) {
      const { userInfoKey: t2 } = this._cache.keys;
      this._cache.setStore(t2, e2), this.setUserInfo();
    }
  }
  class it {
    constructor(e2) {
      if (!e2)
        throw new te({ code: "PARAM_ERROR", message: "envId is not defined" });
      this._cache = Ue(e2);
      const { refreshTokenKey: t2, accessTokenKey: n2, accessTokenExpireKey: s2 } = this._cache.keys, r2 = this._cache.getStore(t2), i2 = this._cache.getStore(n2), o2 = this._cache.getStore(s2);
      this.credential = { refreshToken: r2, accessToken: i2, accessTokenExpire: o2 }, this.user = new rt(e2);
    }
    get isAnonymousAuth() {
      return this.loginType === ze.ANONYMOUS;
    }
    get isCustomAuth() {
      return this.loginType === ze.CUSTOM;
    }
    get isWeixinAuth() {
      return this.loginType === ze.WECHAT || this.loginType === ze.WECHAT_OPEN || this.loginType === ze.WECHAT_PUBLIC;
    }
    get loginType() {
      return this._cache.getStore(this._cache.keys.loginTypeKey);
    }
  }
  class ot extends st {
    async signIn() {
      this._cache.updatePersistence("local"), await this._request.oauth.getAccessToken(), Ke($e), Ke(We, { env: this.config.env, loginType: ze.ANONYMOUS, persistence: "local" });
      const e2 = new it(this.config.env);
      return await e2.user.refresh(), e2;
    }
    async linkAndRetrieveDataWithTicket(e2) {
      const { anonymousUuidKey: t2, refreshTokenKey: n2 } = this._cache.keys, s2 = this._cache.getStore(t2), r2 = this._cache.getStore(n2), i2 = await this._request.send("auth.linkAndRetrieveDataWithTicket", { anonymous_uuid: s2, refresh_token: r2, ticket: e2 });
      if (i2.refresh_token)
        return this._clearAnonymousUUID(), this.setRefreshToken(i2.refresh_token), await this._request.refreshAccessToken(), Ke(He, { env: this.config.env }), Ke(We, { loginType: ze.CUSTOM, persistence: "local" }), { credential: { refreshToken: i2.refresh_token } };
      throw new te({ message: "匿名转化失败" });
    }
    _setAnonymousUUID(e2) {
      const { anonymousUuidKey: t2, loginTypeKey: n2 } = this._cache.keys;
      this._cache.removeStore(t2), this._cache.setStore(t2, e2), this._cache.setStore(n2, ze.ANONYMOUS);
    }
    _clearAnonymousUUID() {
      this._cache.removeStore(this._cache.keys.anonymousUuidKey);
    }
  }
  class at extends st {
    async signIn(e2) {
      if ("string" != typeof e2)
        throw new te({ code: "PARAM_ERROR", message: "ticket must be a string" });
      const { refreshTokenKey: t2 } = this._cache.keys, n2 = await this._request.send("auth.signInWithTicket", { ticket: e2, refresh_token: this._cache.getStore(t2) || "" });
      if (n2.refresh_token)
        return this.setRefreshToken(n2.refresh_token), await this._request.refreshAccessToken(), Ke($e), Ke(We, { env: this.config.env, loginType: ze.CUSTOM, persistence: this.config.persistence }), await this.refreshUserInfo(), new it(this.config.env);
      throw new te({ message: "自定义登录失败" });
    }
  }
  class ct extends st {
    async signIn(e2, t2) {
      if ("string" != typeof e2)
        throw new te({ code: "PARAM_ERROR", message: "email must be a string" });
      const { refreshTokenKey: n2 } = this._cache.keys, s2 = await this._request.send("auth.signIn", { loginType: "EMAIL", email: e2, password: t2, refresh_token: this._cache.getStore(n2) || "" }), { refresh_token: r2, access_token: i2, access_token_expire: o2 } = s2;
      if (r2)
        return this.setRefreshToken(r2), i2 && o2 ? this.setAccessToken(i2, o2) : await this._request.refreshAccessToken(), await this.refreshUserInfo(), Ke($e), Ke(We, { env: this.config.env, loginType: ze.EMAIL, persistence: this.config.persistence }), new it(this.config.env);
      throw s2.code ? new te({ code: s2.code, message: `邮箱登录失败: ${s2.message}` }) : new te({ message: "邮箱登录失败" });
    }
    async activate(e2) {
      return this._request.send("auth.activateEndUserMail", { token: e2 });
    }
    async resetPasswordWithToken(e2, t2) {
      return this._request.send("auth.resetPasswordWithToken", { token: e2, newPassword: t2 });
    }
  }
  class ut extends st {
    async signIn(e2, t2) {
      if ("string" != typeof e2)
        throw new te({ code: "PARAM_ERROR", message: "username must be a string" });
      "string" != typeof t2 && (t2 = "", console.warn("password is empty"));
      const { refreshTokenKey: n2 } = this._cache.keys, s2 = await this._request.send("auth.signIn", { loginType: ze.USERNAME, username: e2, password: t2, refresh_token: this._cache.getStore(n2) || "" }), { refresh_token: r2, access_token_expire: i2, access_token: o2 } = s2;
      if (r2)
        return this.setRefreshToken(r2), o2 && i2 ? this.setAccessToken(o2, i2) : await this._request.refreshAccessToken(), await this.refreshUserInfo(), Ke($e), Ke(We, { env: this.config.env, loginType: ze.USERNAME, persistence: this.config.persistence }), new it(this.config.env);
      throw s2.code ? new te({ code: s2.code, message: `用户名密码登录失败: ${s2.message}` }) : new te({ message: "用户名密码登录失败" });
    }
  }
  class ht {
    constructor(e2) {
      this.config = e2, this._cache = Ue(e2.env), this._request = nt(e2.env), this._onAnonymousConverted = this._onAnonymousConverted.bind(this), this._onLoginTypeChanged = this._onLoginTypeChanged.bind(this), Fe(We, this._onLoginTypeChanged);
    }
    get currentUser() {
      const e2 = this.hasLoginState();
      return e2 && e2.user || null;
    }
    get loginType() {
      return this._cache.getStore(this._cache.keys.loginTypeKey);
    }
    anonymousAuthProvider() {
      return new ot(this.config);
    }
    customAuthProvider() {
      return new at(this.config);
    }
    emailAuthProvider() {
      return new ct(this.config);
    }
    usernameAuthProvider() {
      return new ut(this.config);
    }
    async signInAnonymously() {
      return new ot(this.config).signIn();
    }
    async signInWithEmailAndPassword(e2, t2) {
      return new ct(this.config).signIn(e2, t2);
    }
    signInWithUsernameAndPassword(e2, t2) {
      return new ut(this.config).signIn(e2, t2);
    }
    async linkAndRetrieveDataWithTicket(e2) {
      this._anonymousAuthProvider || (this._anonymousAuthProvider = new ot(this.config)), Fe(He, this._onAnonymousConverted);
      return await this._anonymousAuthProvider.linkAndRetrieveDataWithTicket(e2);
    }
    async signOut() {
      if (this.loginType === ze.ANONYMOUS)
        throw new te({ message: "匿名用户不支持登出操作" });
      const { refreshTokenKey: e2, accessTokenKey: t2, accessTokenExpireKey: n2 } = this._cache.keys, s2 = this._cache.getStore(e2);
      if (!s2)
        return;
      const r2 = await this._request.send("auth.logout", { refresh_token: s2 });
      return this._cache.removeStore(e2), this._cache.removeStore(t2), this._cache.removeStore(n2), Ke($e), Ke(We, { env: this.config.env, loginType: ze.NULL, persistence: this.config.persistence }), r2;
    }
    async signUpWithEmailAndPassword(e2, t2) {
      return this._request.send("auth.signUpWithEmailAndPassword", { email: e2, password: t2 });
    }
    async sendPasswordResetEmail(e2) {
      return this._request.send("auth.sendPasswordResetEmail", { email: e2 });
    }
    onLoginStateChanged(e2) {
      Fe($e, () => {
        const t3 = this.hasLoginState();
        e2.call(this, t3);
      });
      const t2 = this.hasLoginState();
      e2.call(this, t2);
    }
    onLoginStateExpired(e2) {
      Fe(Be, e2.bind(this));
    }
    onAccessTokenRefreshed(e2) {
      Fe(Je, e2.bind(this));
    }
    onAnonymousConverted(e2) {
      Fe(He, e2.bind(this));
    }
    onLoginTypeChanged(e2) {
      Fe(We, () => {
        const t2 = this.hasLoginState();
        e2.call(this, t2);
      });
    }
    async getAccessToken() {
      return { accessToken: (await this._request.getAccessToken()).accessToken, env: this.config.env };
    }
    hasLoginState() {
      const { accessTokenKey: e2, accessTokenExpireKey: t2 } = this._cache.keys, n2 = this._cache.getStore(e2), s2 = this._cache.getStore(t2);
      return this._request.oauth.isAccessTokenExpired(n2, s2) ? null : new it(this.config.env);
    }
    async isUsernameRegistered(e2) {
      if ("string" != typeof e2)
        throw new te({ code: "PARAM_ERROR", message: "username must be a string" });
      const { data: t2 } = await this._request.send("auth.isUsernameRegistered", { username: e2 });
      return t2 && t2.isRegistered;
    }
    getLoginState() {
      return Promise.resolve(this.hasLoginState());
    }
    async signInWithTicket(e2) {
      return new at(this.config).signIn(e2);
    }
    shouldRefreshAccessToken(e2) {
      this._request._shouldRefreshAccessTokenHook = e2.bind(this);
    }
    getUserInfo() {
      return this._request.send("auth.getUserInfo", {}).then((e2) => e2.code ? e2 : { ...e2.data, requestId: e2.seqId });
    }
    getAuthHeader() {
      const { refreshTokenKey: e2, accessTokenKey: t2 } = this._cache.keys, n2 = this._cache.getStore(e2);
      return { "x-cloudbase-credentials": this._cache.getStore(t2) + "/@@/" + n2 };
    }
    _onAnonymousConverted(e2) {
      const { env: t2 } = e2.data;
      t2 === this.config.env && this._cache.updatePersistence(this.config.persistence);
    }
    _onLoginTypeChanged(e2) {
      const { loginType: t2, persistence: n2, env: s2 } = e2.data;
      s2 === this.config.env && (this._cache.updatePersistence(n2), this._cache.setStore(this._cache.keys.loginTypeKey, t2));
    }
  }
  const lt = function(e2, t2) {
    t2 = t2 || Ie();
    const n2 = nt(this.config.env), { cloudPath: s2, filePath: r2, onUploadProgress: i2, fileType: o2 = "image" } = e2;
    return n2.send("storage.getUploadMetadata", { path: s2 }).then((e3) => {
      const { data: { url: a2, authorization: c2, token: u2, fileId: h2, cosFileId: l2 }, requestId: d2 } = e3, p2 = { key: s2, signature: c2, "x-cos-meta-fileid": l2, success_action_status: "201", "x-cos-security-token": u2 };
      n2.upload({ url: a2, data: p2, file: r2, name: s2, fileType: o2, onUploadProgress: i2 }).then((e4) => {
        201 === e4.statusCode ? t2(null, { fileID: h2, requestId: d2 }) : t2(new te({ code: "STORAGE_REQUEST_FAIL", message: `STORAGE_REQUEST_FAIL: ${e4.data}` }));
      }).catch((e4) => {
        t2(e4);
      });
    }).catch((e3) => {
      t2(e3);
    }), t2.promise;
  }, dt = function(e2, t2) {
    t2 = t2 || Ie();
    const n2 = nt(this.config.env), { cloudPath: s2 } = e2;
    return n2.send("storage.getUploadMetadata", { path: s2 }).then((e3) => {
      t2(null, e3);
    }).catch((e3) => {
      t2(e3);
    }), t2.promise;
  }, pt = function({ fileList: e2 }, t2) {
    if (t2 = t2 || Ie(), !e2 || !Array.isArray(e2))
      return { code: "INVALID_PARAM", message: "fileList必须是非空的数组" };
    for (let t3 of e2)
      if (!t3 || "string" != typeof t3)
        return { code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" };
    const n2 = { fileid_list: e2 };
    return nt(this.config.env).send("storage.batchDeleteFile", n2).then((e3) => {
      e3.code ? t2(null, e3) : t2(null, { fileList: e3.data.delete_list, requestId: e3.requestId });
    }).catch((e3) => {
      t2(e3);
    }), t2.promise;
  }, ft = function({ fileList: e2 }, t2) {
    t2 = t2 || Ie(), e2 && Array.isArray(e2) || t2(null, { code: "INVALID_PARAM", message: "fileList必须是非空的数组" });
    let n2 = [];
    for (let s3 of e2)
      "object" == typeof s3 ? (s3.hasOwnProperty("fileID") && s3.hasOwnProperty("maxAge") || t2(null, { code: "INVALID_PARAM", message: "fileList的元素必须是包含fileID和maxAge的对象" }), n2.push({ fileid: s3.fileID, max_age: s3.maxAge })) : "string" == typeof s3 ? n2.push({ fileid: s3 }) : t2(null, { code: "INVALID_PARAM", message: "fileList的元素必须是字符串" });
    const s2 = { file_list: n2 };
    return nt(this.config.env).send("storage.batchGetDownloadUrl", s2).then((e3) => {
      e3.code ? t2(null, e3) : t2(null, { fileList: e3.data.download_list, requestId: e3.requestId });
    }).catch((e3) => {
      t2(e3);
    }), t2.promise;
  }, gt = async function({ fileID: e2 }, t2) {
    const n2 = (await ft.call(this, { fileList: [{ fileID: e2, maxAge: 600 }] })).fileList[0];
    if ("SUCCESS" !== n2.code)
      return t2 ? t2(n2) : new Promise((e3) => {
        e3(n2);
      });
    const s2 = nt(this.config.env);
    let r2 = n2.download_url;
    if (r2 = encodeURI(r2), !t2)
      return s2.download({ url: r2 });
    t2(await s2.download({ url: r2 }));
  }, mt = function({ name: e2, data: t2, query: n2, parse: s2, search: r2, timeout: i2 }, o2) {
    const a2 = o2 || Ie();
    let c2;
    try {
      c2 = t2 ? JSON.stringify(t2) : "";
    } catch (e3) {
      return Promise.reject(e3);
    }
    if (!e2)
      return Promise.reject(new te({ code: "PARAM_ERROR", message: "函数名不能为空" }));
    const u2 = { inQuery: n2, parse: s2, search: r2, function_name: e2, request_data: c2 };
    return nt(this.config.env).send("functions.invokeFunction", u2, { timeout: i2 }).then((e3) => {
      if (e3.code)
        a2(null, e3);
      else {
        let t3 = e3.data.response_data;
        if (s2)
          a2(null, { result: t3, requestId: e3.requestId });
        else
          try {
            t3 = JSON.parse(e3.data.response_data), a2(null, { result: t3, requestId: e3.requestId });
          } catch (e4) {
            a2(new te({ message: "response data must be json" }));
          }
      }
      return a2.promise;
    }).catch((e3) => {
      a2(e3);
    }), a2.promise;
  }, yt = { timeout: 15e3, persistence: "session" }, _t = 6e5, wt = {};
  class vt {
    constructor(e2) {
      this.config = e2 || this.config, this.authObj = void 0;
    }
    init(e2) {
      switch (Ce.adapter || (this.requestClient = new Ce.adapter.reqClass({ timeout: e2.timeout || 5e3, timeoutMsg: `请求在${(e2.timeout || 5e3) / 1e3}s内未完成，已中断` })), this.config = { ...yt, ...e2 }, true) {
        case this.config.timeout > _t:
          console.warn("timeout大于可配置上限[10分钟]，已重置为上限数值"), this.config.timeout = _t;
          break;
        case this.config.timeout < 100:
          console.warn("timeout小于可配置下限[100ms]，已重置为下限数值"), this.config.timeout = 100;
      }
      return new vt(this.config);
    }
    auth({ persistence: e2 } = {}) {
      if (this.authObj)
        return this.authObj;
      const t2 = e2 || Ce.adapter.primaryStorage || yt.persistence;
      var n2;
      return t2 !== this.config.persistence && (this.config.persistence = t2), function(e3) {
        const { env: t3 } = e3;
        Re[t3] = new Ne(e3), Le[t3] = new Ne({ ...e3, persistence: "local" });
      }(this.config), n2 = this.config, tt[n2.env] = new et(n2), this.authObj = new ht(this.config), this.authObj;
    }
    on(e2, t2) {
      return Fe.apply(this, [e2, t2]);
    }
    off(e2, t2) {
      return je.apply(this, [e2, t2]);
    }
    callFunction(e2, t2) {
      return mt.apply(this, [e2, t2]);
    }
    deleteFile(e2, t2) {
      return pt.apply(this, [e2, t2]);
    }
    getTempFileURL(e2, t2) {
      return ft.apply(this, [e2, t2]);
    }
    downloadFile(e2, t2) {
      return gt.apply(this, [e2, t2]);
    }
    uploadFile(e2, t2) {
      return lt.apply(this, [e2, t2]);
    }
    getUploadMetadata(e2, t2) {
      return dt.apply(this, [e2, t2]);
    }
    registerExtension(e2) {
      wt[e2.name] = e2;
    }
    async invokeExtension(e2, t2) {
      const n2 = wt[e2];
      if (!n2)
        throw new te({ message: `扩展${e2} 必须先注册` });
      return await n2.invoke(t2, this);
    }
    useAdapters(e2) {
      const { adapter: t2, runtime: n2 } = Pe(e2) || {};
      t2 && (Ce.adapter = t2), n2 && (Ce.runtime = n2);
    }
  }
  var It = new vt();
  function St(e2, t2, n2) {
    void 0 === n2 && (n2 = {});
    var s2 = /\?/.test(t2), r2 = "";
    for (var i2 in n2)
      "" === r2 ? !s2 && (t2 += "?") : r2 += "&", r2 += i2 + "=" + encodeURIComponent(n2[i2]);
    return /^http(s)?:\/\//.test(t2 += r2) ? t2 : "" + e2 + t2;
  }
  class Tt {
    get(e2) {
      const { url: t2, data: n2, headers: s2, timeout: r2 } = e2;
      return new Promise((e3, i2) => {
        ne.request({ url: St("https:", t2), data: n2, method: "GET", header: s2, timeout: r2, success(t3) {
          e3(t3);
        }, fail(e4) {
          i2(e4);
        } });
      });
    }
    post(e2) {
      const { url: t2, data: n2, headers: s2, timeout: r2 } = e2;
      return new Promise((e3, i2) => {
        ne.request({ url: St("https:", t2), data: n2, method: "POST", header: s2, timeout: r2, success(t3) {
          e3(t3);
        }, fail(e4) {
          i2(e4);
        } });
      });
    }
    upload(e2) {
      return new Promise((t2, n2) => {
        const { url: s2, file: r2, data: i2, headers: o2, fileType: a2 } = e2, c2 = ne.uploadFile({ url: St("https:", s2), name: "file", formData: Object.assign({}, i2), filePath: r2, fileType: a2, header: o2, success(e3) {
          const n3 = { statusCode: e3.statusCode, data: e3.data || {} };
          200 === e3.statusCode && i2.success_action_status && (n3.statusCode = parseInt(i2.success_action_status, 10)), t2(n3);
        }, fail(e3) {
          n2(new Error(e3.errMsg || "uploadFile:fail"));
        } });
        "function" == typeof e2.onUploadProgress && c2 && "function" == typeof c2.onProgressUpdate && c2.onProgressUpdate((t3) => {
          e2.onUploadProgress({ loaded: t3.totalBytesSent, total: t3.totalBytesExpectedToSend });
        });
      });
    }
  }
  const bt = { setItem(e2, t2) {
    ne.setStorageSync(e2, t2);
  }, getItem: (e2) => ne.getStorageSync(e2), removeItem(e2) {
    ne.removeStorageSync(e2);
  }, clear() {
    ne.clearStorageSync();
  } };
  var Et = { genAdapter: function() {
    return { root: {}, reqClass: Tt, localStorage: bt, primaryStorage: "local" };
  }, isMatch: function() {
    return true;
  }, runtime: "uni_app" };
  It.useAdapters(Et);
  const kt = It, Pt = kt.init;
  kt.init = function(e2) {
    e2.env = e2.spaceId;
    const t2 = Pt.call(this, e2);
    t2.config.provider = "tencent", t2.config.spaceId = e2.spaceId;
    const n2 = t2.auth;
    return t2.auth = function(e3) {
      const t3 = n2.call(this, e3);
      return ["linkAndRetrieveDataWithTicket", "signInAnonymously", "signOut", "getAccessToken", "getLoginState", "signInWithTicket", "getUserInfo"].forEach((e4) => {
        var n3;
        t3[e4] = (n3 = t3[e4], function(e5) {
          e5 = e5 || {};
          const { success: t4, fail: s2, complete: r2 } = ee(e5);
          if (!(t4 || s2 || r2))
            return n3.call(this, e5);
          n3.call(this, e5).then((e6) => {
            t4 && t4(e6), r2 && r2(e6);
          }, (e6) => {
            s2 && s2(e6), r2 && r2(e6);
          });
        }).bind(t3);
      }), t3;
    }, t2.customAuth = t2.auth, t2;
  };
  var Ct = kt;
  async function At(e2, t2) {
    const n2 = `http://${e2}:${t2}/system/ping`;
    try {
      const e3 = await (s2 = { url: n2, timeout: 500 }, new Promise((e4, t3) => {
        ne.request({ ...s2, success(t4) {
          e4(t4);
        }, fail(e5) {
          t3(e5);
        } });
      }));
      return !(!e3.data || 0 !== e3.data.code);
    } catch (e3) {
      return false;
    }
    var s2;
  }
  async function Ot(e2, t2) {
    let n2;
    for (let s2 = 0; s2 < e2.length; s2++) {
      const r2 = e2[s2];
      if (await At(r2, t2)) {
        n2 = r2;
        break;
      }
    }
    return { address: n2, port: t2 };
  }
  const xt = { "serverless.file.resource.generateProximalSign": "storage/generate-proximal-sign", "serverless.file.resource.report": "storage/report", "serverless.file.resource.delete": "storage/delete", "serverless.file.resource.getTempFileURL": "storage/get-temp-file-url" };
  var Nt = class {
    constructor(e2) {
      if (["spaceId", "clientSecret"].forEach((t2) => {
        if (!Object.prototype.hasOwnProperty.call(e2, t2))
          throw new Error(`${t2} required`);
      }), !e2.endpoint)
        throw new Error("集群空间未配置ApiEndpoint，配置后需要重新关联服务空间后生效");
      this.config = Object.assign({}, e2), this.config.provider = "dcloud", this.config.requestUrl = this.config.endpoint + "/client", this.config.envType = this.config.envType || "public", this.adapter = ne;
    }
    async request(e2, t2 = true) {
      const n2 = t2;
      return e2 = n2 ? await this.setupLocalRequest(e2) : this.setupRequest(e2), Promise.resolve().then(() => n2 ? this.requestLocal(e2) : de.wrappedRequest(e2, this.adapter.request));
    }
    requestLocal(e2) {
      return new Promise((t2, n2) => {
        this.adapter.request(Object.assign(e2, { complete(e3) {
          if (e3 || (e3 = {}), !e3.statusCode || e3.statusCode >= 400) {
            const t3 = e3.data && e3.data.code || "SYS_ERR", s2 = e3.data && e3.data.message || "request:fail";
            return n2(new te({ code: t3, message: s2 }));
          }
          t2({ success: true, result: e3.data });
        } }));
      });
    }
    setupRequest(e2) {
      const t2 = Object.assign({}, e2, { spaceId: this.config.spaceId, timestamp: Date.now() }), n2 = { "Content-Type": "application/json" };
      n2["x-serverless-sign"] = de.sign(t2, this.config.clientSecret);
      const s2 = le();
      n2["x-client-info"] = encodeURIComponent(JSON.stringify(s2));
      const { token: r2 } = re();
      return n2["x-client-token"] = r2, { url: this.config.requestUrl, method: "POST", data: t2, dataType: "json", header: JSON.parse(JSON.stringify(n2)) };
    }
    async setupLocalRequest(e2) {
      const t2 = le(), { token: n2 } = re(), s2 = Object.assign({}, e2, { spaceId: this.config.spaceId, timestamp: Date.now(), clientInfo: t2, token: n2 }), { address: r2, servePort: i2 } = this.__dev__ && this.__dev__.debugInfo || {}, { address: o2 } = await Ot(r2, i2);
      return { url: `http://${o2}:${i2}/${xt[e2.method]}`, method: "POST", data: s2, dataType: "json", header: JSON.parse(JSON.stringify({ "Content-Type": "application/json" })) };
    }
    callFunction(e2) {
      const t2 = { method: "serverless.function.runtime.invoke", params: JSON.stringify({ functionTarget: e2.name, functionArgs: e2.data || {} }) };
      return this.request(t2, false);
    }
    getUploadFileOptions(e2) {
      const t2 = { method: "serverless.file.resource.generateProximalSign", params: JSON.stringify(e2) };
      return this.request(t2);
    }
    reportUploadFile(e2) {
      const t2 = { method: "serverless.file.resource.report", params: JSON.stringify(e2) };
      return this.request(t2);
    }
    uploadFile({ filePath: e2, cloudPath: t2, fileType: n2 = "image", onUploadProgress: s2 }) {
      if (!t2)
        throw new te({ code: "CLOUDPATH_REQUIRED", message: "cloudPath不可为空" });
      let r2;
      return this.getUploadFileOptions({ cloudPath: t2 }).then((t3) => {
        const { url: i2, formData: o2, name: a2 } = t3.result;
        return r2 = t3.result.fileUrl, new Promise((t4, r3) => {
          const c2 = this.adapter.uploadFile({ url: i2, formData: o2, name: a2, filePath: e2, fileType: n2, success(e3) {
            e3 && e3.statusCode < 400 ? t4(e3) : r3(new te({ code: "UPLOAD_FAILED", message: "文件上传失败" }));
          }, fail(e3) {
            r3(new te({ code: e3.code || "UPLOAD_FAILED", message: e3.message || e3.errMsg || "文件上传失败" }));
          } });
          "function" == typeof s2 && c2 && "function" == typeof c2.onProgressUpdate && c2.onProgressUpdate((e3) => {
            s2({ loaded: e3.totalBytesSent, total: e3.totalBytesExpectedToSend });
          });
        });
      }).then(() => this.reportUploadFile({ cloudPath: t2 })).then((t3) => new Promise((n3, s3) => {
        t3.success ? n3({ success: true, filePath: e2, fileID: r2 }) : s3(new te({ code: "UPLOAD_FAILED", message: "文件上传失败" }));
      }));
    }
    deleteFile({ fileList: e2 }) {
      const t2 = { method: "serverless.file.resource.delete", params: JSON.stringify({ fileList: e2 }) };
      return this.request(t2).then((e3) => {
        if (e3.success)
          return e3.result;
        throw new te({ code: "DELETE_FILE_FAILED", message: "删除文件失败" });
      });
    }
    getTempFileURL({ fileList: e2, maxAge: t2 } = {}) {
      if (!Array.isArray(e2) || 0 === e2.length)
        throw new te({ code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" });
      const n2 = { method: "serverless.file.resource.getTempFileURL", params: JSON.stringify({ fileList: e2, maxAge: t2 }) };
      return this.request(n2).then((e3) => {
        if (e3.success)
          return { fileList: e3.result.fileList.map((e4) => ({ fileID: e4.fileID, tempFileURL: e4.tempFileURL })) };
        throw new te({ code: "GET_TEMP_FILE_URL_FAILED", message: "获取临时文件链接失败" });
      });
    }
  };
  var Rt = { init(e2) {
    const t2 = new Nt(e2), n2 = { signInAnonymously: function() {
      return Promise.resolve();
    }, getLoginState: function() {
      return Promise.resolve(false);
    } };
    return t2.auth = function() {
      return n2;
    }, t2.customAuth = t2.auth, t2;
  } }, Lt = n(function(e2, t2) {
    e2.exports = r.enc.Hex;
  });
  function Ut() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e2) {
      var t2 = 16 * Math.random() | 0;
      return ("x" === e2 ? t2 : 3 & t2 | 8).toString(16);
    });
  }
  function Dt(e2 = "", t2 = {}) {
    const { data: n2, functionName: s2, method: r2, headers: i2, signHeaderKeys: o2 = [], config: a2 } = t2, c2 = String(Date.now()), u2 = Ut(), h2 = Object.assign({}, i2, { "x-from-app-id": a2.spaceAppId, "x-from-env-id": a2.spaceId, "x-to-env-id": a2.spaceId, "x-from-instance-id": c2, "x-from-function-name": s2, "x-client-timestamp": c2, "x-alipay-source": "client", "x-request-id": u2, "x-alipay-callid": u2, "x-trace-id": u2 }), l2 = ["x-from-app-id", "x-from-env-id", "x-to-env-id", "x-from-instance-id", "x-from-function-name", "x-client-timestamp"].concat(o2), [d2 = "", p2 = ""] = e2.split("?") || [], f2 = function(e3) {
      const t3 = "HMAC-SHA256", n3 = e3.signedHeaders.join(";"), s3 = e3.signedHeaders.map((t4) => `${t4.toLowerCase()}:${e3.headers[t4]}
`).join(""), r3 = we(e3.body).toString(Lt), i3 = `${e3.method.toUpperCase()}
${e3.path}
${e3.query}
${s3}
${n3}
${r3}
`, o3 = we(i3).toString(Lt), a3 = `${t3}
${e3.timestamp}
${o3}
`, c3 = ve(a3, e3.secretKey).toString(Lt);
      return `${t3} Credential=${e3.secretId}, SignedHeaders=${n3}, Signature=${c3}`;
    }({ path: d2, query: p2, method: r2, headers: h2, timestamp: c2, body: JSON.stringify(n2), secretId: a2.accessKey, secretKey: a2.secretKey, signedHeaders: l2.sort() });
    return { url: `${a2.endpoint}${e2}`, headers: Object.assign({}, h2, { Authorization: f2 }) };
  }
  function Mt({ url: e2, data: t2, method: n2 = "POST", headers: s2 = {}, timeout: r2 }) {
    return new Promise((i2, o2) => {
      ne.request({ url: e2, method: n2, data: "object" == typeof t2 ? JSON.stringify(t2) : t2, header: s2, dataType: "json", timeout: r2, complete: (e3 = {}) => {
        const t3 = s2["x-trace-id"] || "";
        if (!e3.statusCode || e3.statusCode >= 400) {
          const { message: n3, errMsg: s3, trace_id: r3 } = e3.data || {};
          return o2(new te({ code: "SYS_ERR", message: n3 || s3 || "request:fail", requestId: r3 || t3 }));
        }
        i2({ status: e3.statusCode, data: e3.data, headers: e3.header, requestId: t3 });
      } });
    });
  }
  function qt(e2, t2) {
    const { path: n2, data: s2, method: r2 = "GET" } = e2, { url: i2, headers: o2 } = Dt(n2, { functionName: "", data: s2, method: r2, headers: { "x-alipay-cloud-mode": "oss", "x-data-api-type": "oss", "x-expire-timestamp": Date.now() + 6e4 }, signHeaderKeys: ["x-data-api-type", "x-expire-timestamp"], config: t2 });
    return Mt({ url: i2, data: s2, method: r2, headers: o2 }).then((e3) => {
      const t3 = e3.data || {};
      if (!t3.success)
        throw new te({ code: e3.errCode, message: e3.errMsg, requestId: e3.requestId });
      return t3.data || {};
    }).catch((e3) => {
      throw new te({ code: e3.errCode, message: e3.errMsg, requestId: e3.requestId });
    });
  }
  function Ft(e2 = "") {
    const t2 = e2.trim().replace(/^cloud:\/\//, ""), n2 = t2.indexOf("/");
    if (n2 <= 0)
      throw new te({ code: "INVALID_PARAM", message: "fileID不合法" });
    const s2 = t2.substring(0, n2), r2 = t2.substring(n2 + 1);
    return s2 !== this.config.spaceId && console.warn("file ".concat(e2, " does not belong to env ").concat(this.config.spaceId)), r2;
  }
  function Kt(e2 = "") {
    return "cloud://".concat(this.config.spaceId, "/").concat(e2.replace(/^\/+/, ""));
  }
  class jt {
    constructor(e2) {
      this.config = e2;
    }
    signedURL(e2, t2 = {}) {
      const n2 = `/ws/function/${e2}`, s2 = this.config.wsEndpoint.replace(/^ws(s)?:\/\//, ""), r2 = Object.assign({}, t2, { accessKeyId: this.config.accessKey, signatureNonce: Ut(), timestamp: "" + Date.now() }), i2 = [n2, ["accessKeyId", "authorization", "signatureNonce", "timestamp"].sort().map(function(e3) {
        return r2[e3] ? "".concat(e3, "=").concat(r2[e3]) : null;
      }).filter(Boolean).join("&"), `host:${s2}`].join("\n"), o2 = ["HMAC-SHA256", we(i2).toString(Lt)].join("\n"), a2 = ve(o2, this.config.secretKey).toString(Lt), c2 = Object.keys(r2).map((e3) => `${e3}=${encodeURIComponent(r2[e3])}`).join("&");
      return `${this.config.wsEndpoint}${n2}?${c2}&signature=${a2}`;
    }
  }
  var $t = class {
    constructor(e2) {
      if (["spaceId", "spaceAppId", "accessKey", "secretKey"].forEach((t2) => {
        if (!Object.prototype.hasOwnProperty.call(e2, t2))
          throw new Error(`${t2} required`);
      }), e2.endpoint) {
        if ("string" != typeof e2.endpoint)
          throw new Error("endpoint must be string");
        if (!/^https:\/\//.test(e2.endpoint))
          throw new Error("endpoint must start with https://");
        e2.endpoint = e2.endpoint.replace(/\/$/, "");
      }
      this.config = Object.assign({}, e2, { endpoint: e2.endpoint || `https://${e2.spaceId}.api-hz.cloudbasefunction.cn`, wsEndpoint: e2.wsEndpoint || `wss://${e2.spaceId}.api-hz.cloudbasefunction.cn` }), this._websocket = new jt(this.config);
    }
    callFunction(e2) {
      return function(e3, t2) {
        const { name: n2, data: s2, async: r2 = false, timeout: i2 } = e3, o2 = "POST", a2 = { "x-to-function-name": n2 };
        r2 && (a2["x-function-invoke-type"] = "async");
        const { url: c2, headers: u2 } = Dt("/functions/invokeFunction", { functionName: n2, data: s2, method: o2, headers: a2, signHeaderKeys: ["x-to-function-name"], config: t2 });
        return Mt({ url: c2, data: s2, method: o2, headers: u2, timeout: i2 }).then((e4) => {
          let t3 = 0;
          if (r2) {
            const n3 = e4.data || {};
            t3 = "200" === n3.errCode ? 0 : n3.errCode, e4.data = n3.data || {}, e4.errMsg = n3.errMsg;
          }
          if (0 !== t3)
            throw new te({ code: t3, message: e4.errMsg, requestId: e4.requestId });
          return { errCode: t3, success: 0 === t3, requestId: e4.requestId, result: e4.data };
        }).catch((e4) => {
          throw new te({ code: e4.errCode, message: e4.errMsg, requestId: e4.requestId });
        });
      }(e2, this.config);
    }
    uploadFileToOSS({ url: e2, filePath: t2, fileType: n2, formData: s2, onUploadProgress: r2 }) {
      return new Promise((i2, o2) => {
        const a2 = ne.uploadFile({ url: e2, filePath: t2, fileType: n2, formData: s2, name: "file", success(e3) {
          e3 && e3.statusCode < 400 ? i2(e3) : o2(new te({ code: "UPLOAD_FAILED", message: "文件上传失败" }));
        }, fail(e3) {
          o2(new te({ code: e3.code || "UPLOAD_FAILED", message: e3.message || e3.errMsg || "文件上传失败" }));
        } });
        "function" == typeof r2 && a2 && "function" == typeof a2.onProgressUpdate && a2.onProgressUpdate((e3) => {
          r2({ loaded: e3.totalBytesSent, total: e3.totalBytesExpectedToSend });
        });
      });
    }
    async uploadFile({ filePath: e2, cloudPath: t2 = "", fileType: n2 = "image", onUploadProgress: s2 }) {
      if ("string" !== g(t2))
        throw new te({ code: "INVALID_PARAM", message: "cloudPath必须为字符串类型" });
      if (!(t2 = t2.trim()))
        throw new te({ code: "INVALID_PARAM", message: "cloudPath不可为空" });
      if (/:\/\//.test(t2))
        throw new te({ code: "INVALID_PARAM", message: "cloudPath不合法" });
      const r2 = await qt({ path: "/".concat(t2.replace(/^\//, ""), "?post_url") }, this.config), { file_id: i2, upload_url: o2, form_data: a2 } = r2, c2 = a2 && a2.reduce((e3, t3) => (e3[t3.key] = t3.value, e3), {});
      return this.uploadFileToOSS({ url: o2, filePath: e2, fileType: n2, formData: c2, onUploadProgress: s2 }).then(() => ({ fileID: i2 }));
    }
    async getTempFileURL({ fileList: e2 }) {
      return new Promise((t2, n2) => {
        (!e2 || e2.length < 0) && t2({ code: "INVALID_PARAM", message: "fileList不能为空数组" }), e2.length > 50 && t2({ code: "INVALID_PARAM", message: "fileList数组长度不能超过50" });
        const s2 = [];
        for (const n3 of e2) {
          let e3;
          "string" !== g(n3) && t2({ code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" });
          try {
            e3 = Ft.call(this, n3);
          } catch (t3) {
            console.warn(t3.errCode, t3.errMsg), e3 = n3;
          }
          s2.push({ file_id: e3, expire: 600 });
        }
        qt({ path: "/?download_url", data: { file_list: s2 }, method: "POST" }, this.config).then((e3) => {
          const { file_list: n3 = [] } = e3;
          t2({ fileList: n3.map((e4) => ({ fileID: Kt.call(this, e4.file_id), tempFileURL: e4.download_url })) });
        }).catch((e3) => n2(e3));
      });
    }
    async connectWebSocket(e2) {
      const { name: t2, query: n2 } = e2;
      return ne.connectSocket({ url: this._websocket.signedURL(t2, n2), complete: () => {
      } });
    }
  };
  var Bt = { init: (e2) => {
    e2.provider = "alipay";
    const t2 = new $t(e2);
    return t2.auth = function() {
      return { signInAnonymously: function() {
        return Promise.resolve();
      }, getLoginState: function() {
        return Promise.resolve(true);
      } };
    }, t2;
  } };
  function Wt({ data: e2 }) {
    let t2;
    t2 = le();
    const n2 = JSON.parse(JSON.stringify(e2 || {}));
    if (Object.assign(n2, { clientInfo: t2 }), !n2.uniIdToken) {
      const { token: e3 } = re();
      e3 && (n2.uniIdToken = e3);
    }
    return n2;
  }
  async function Ht(e2 = {}) {
    await this.__dev__.initLocalNetwork();
    const { localAddress: t2, localPort: n2 } = this.__dev__, s2 = { aliyun: "aliyun", tencent: "tcb", alipay: "alipay", dcloud: "dcloud" }[this.config.provider], r2 = this.config.spaceId, i2 = `http://${t2}:${n2}/system/check-function`, o2 = `http://${t2}:${n2}/cloudfunctions/${e2.name}`;
    return new Promise((t3, n3) => {
      ne.request({ method: "POST", url: i2, data: { name: e2.name, platform: C, provider: s2, spaceId: r2 }, timeout: 3e3, success(e3) {
        t3(e3);
      }, fail() {
        t3({ data: { code: "NETWORK_ERROR", message: "连接本地调试服务失败，请检查客户端是否和主机在同一局域网下，自动切换为已部署的云函数。" } });
      } });
    }).then(({ data: e3 } = {}) => {
      const { code: t3, message: n3 } = e3 || {};
      return { code: 0 === t3 ? 0 : t3 || "SYS_ERR", message: n3 || "SYS_ERR" };
    }).then(({ code: t3, message: n3 }) => {
      if (0 !== t3) {
        switch (t3) {
          case "MODULE_ENCRYPTED":
            console.error(`此云函数（${e2.name}）依赖加密公共模块不可本地调试，自动切换为云端已部署的云函数`);
            break;
          case "FUNCTION_ENCRYPTED":
            console.error(`此云函数（${e2.name}）已加密不可本地调试，自动切换为云端已部署的云函数`);
            break;
          case "ACTION_ENCRYPTED":
            console.error(n3 || "需要访问加密的uni-clientDB-action，自动切换为云端环境");
            break;
          case "NETWORK_ERROR":
            console.error(n3 || "连接本地调试服务失败，请检查客户端是否和主机在同一局域网下");
            break;
          case "SWITCH_TO_CLOUD":
            break;
          default: {
            const e3 = `检测本地调试服务出现错误：${n3}，请检查网络环境或重启客户端再试`;
            throw console.error(e3), new Error(e3);
          }
        }
        return this._callCloudFunction(e2);
      }
      return new Promise((t4, n4) => {
        const r3 = Wt.call(this, { data: e2.data });
        ne.request({ method: "POST", url: o2, data: { provider: s2, platform: C, param: r3 }, timeout: e2.timeout, success: ({ statusCode: e3, data: s3 } = {}) => !e3 || e3 >= 400 ? n4(new te({ code: s3.code || "SYS_ERR", message: s3.message || "request:fail" })) : t4({ result: s3 }), fail(e3) {
          n4(new te({ code: e3.code || e3.errCode || "SYS_ERR", message: e3.message || e3.errMsg || "request:fail" }));
        } });
      });
    });
  }
  const Jt = [{ rule: /fc_function_not_found|FUNCTION_NOT_FOUND/, content: "，云函数[{functionName}]在云端不存在，请检查此云函数名称是否正确以及该云函数是否已上传到服务空间", mode: "append" }];
  var zt = /[\\^$.*+?()[\]{}|]/g, Vt = RegExp(zt.source);
  function Gt(e2, t2, n2) {
    return e2.replace(new RegExp((s2 = t2) && Vt.test(s2) ? s2.replace(zt, "\\$&") : s2, "g"), n2);
    var s2;
  }
  const Yt = { NONE: "none", REQUEST: "request", RESPONSE: "response", BOTH: "both" }, Qt = "_globalUniCloudStatus", Xt = "_globalUniCloudSecureNetworkCache__{spaceId}";
  const Un = "uni-secure-network", Dn = { SYSTEM_ERROR: { code: 2e4, message: "System error" }, APP_INFO_INVALID: { code: 20101, message: "Invalid client" }, GET_ENCRYPT_KEY_FAILED: { code: 20102, message: "Get encrypt key failed" } };
  function qn(e2) {
    const { errSubject: t2, subject: n2, errCode: s2, errMsg: r2, code: i2, message: o2, cause: a2 } = e2 || {};
    return new te({ subject: t2 || n2 || Un, code: s2 || i2 || Dn.SYSTEM_ERROR.code, message: r2 || o2, cause: a2 });
  }
  let Kn;
  function Hn({ secretType: e2 } = {}) {
    return e2 === Yt.REQUEST || e2 === Yt.RESPONSE || e2 === Yt.BOTH;
  }
  function Jn({ name: e2, data: t2 = {} } = {}) {
    return "DCloud-clientDB" === e2 && "encryption" === t2.redirectTo && "getAppClientKey" === t2.action;
  }
  function zn({ provider: e2, spaceId: t2, functionName: n2 } = {}) {
    const { appId: s2, uniPlatform: r2, osName: i2 } = ce();
    let o2 = r2;
    "app" === r2 && (o2 = i2);
    const a2 = function({ provider: e3, spaceId: t3 } = {}) {
      const n3 = P;
      if (!n3)
        return {};
      e3 = /* @__PURE__ */ function(e4) {
        return "tencent" === e4 ? "tcb" : e4;
      }(e3);
      const s3 = n3.find((n4) => n4.provider === e3 && n4.spaceId === t3);
      return s3 && s3.config;
    }({ provider: e2, spaceId: t2 });
    if (!a2 || !a2.accessControl || !a2.accessControl.enable)
      return false;
    const c2 = a2.accessControl.function || {}, u2 = Object.keys(c2);
    if (0 === u2.length)
      return true;
    const h2 = function(e3, t3) {
      let n3, s3, r3;
      for (let i3 = 0; i3 < e3.length; i3++) {
        const o3 = e3[i3];
        o3 !== t3 ? "*" !== o3 ? o3.split(",").map((e4) => e4.trim()).indexOf(t3) > -1 && (s3 = o3) : r3 = o3 : n3 = o3;
      }
      return n3 || s3 || r3;
    }(u2, n2);
    if (!h2)
      return false;
    if ((c2[h2] || []).find((e3 = {}) => e3.appId === s2 && (e3.platform || "").toLowerCase() === o2.toLowerCase()))
      return true;
    throw console.error(`此应用[appId: ${s2}, platform: ${o2}]不在云端配置的允许访问的应用列表内，参考：https://uniapp.dcloud.net.cn/uniCloud/secure-network.html#verify-client`), qn(Dn.APP_INFO_INVALID);
  }
  function Vn({ functionName: e2, result: t2, logPvd: n2 }) {
    if (this.__dev__.debugLog && t2 && t2.requestId) {
      const s2 = JSON.stringify({ spaceId: this.config.spaceId, functionName: e2, requestId: t2.requestId });
      console.log(`[${n2}-request]${s2}[/${n2}-request]`);
    }
  }
  function Gn(e2) {
    const t2 = e2.callFunction, n2 = function(n3) {
      const s2 = n3.name;
      n3.data = Wt.call(e2, { data: n3.data });
      const r2 = { aliyun: "aliyun", tencent: "tcb", tcb: "tcb", alipay: "alipay", dcloud: "dcloud" }[this.config.provider], i2 = Hn(n3), o2 = Jn(n3), a2 = i2 || o2;
      return t2.call(this, n3).then((e3) => (e3.errCode = 0, !a2 && Vn.call(this, { functionName: s2, result: e3, logPvd: r2 }), Promise.resolve(e3)), (e3) => (!a2 && Vn.call(this, { functionName: s2, result: e3, logPvd: r2 }), e3 && e3.message && (e3.message = function({ message: e4 = "", extraInfo: t3 = {}, formatter: n4 = [] } = {}) {
        for (let s3 = 0; s3 < n4.length; s3++) {
          const { rule: r3, content: i3, mode: o3 } = n4[s3], a3 = e4.match(r3);
          if (!a3)
            continue;
          let c2 = i3;
          for (let e5 = 1; e5 < a3.length; e5++)
            c2 = Gt(c2, `{$${e5}}`, a3[e5]);
          for (const e5 in t3)
            c2 = Gt(c2, `{${e5}}`, t3[e5]);
          return "replace" === o3 ? c2 : e4 + c2;
        }
        return e4;
      }({ message: `[${n3.name}]: ${e3.message}`, formatter: Jt, extraInfo: { functionName: s2 } })), Promise.reject(e3)));
    };
    e2.callFunction = function(t3) {
      const { provider: s2, spaceId: r2 } = e2.config, i2 = t3.name;
      let o2, a2;
      if (t3.data = t3.data || {}, e2.__dev__.debugInfo && !e2.__dev__.debugInfo.forceRemote && O ? (e2._callCloudFunction || (e2._callCloudFunction = n2, e2._callLocalFunction = Ht), o2 = Ht) : o2 = n2, o2 = o2.bind(e2), Jn(t3))
        a2 = n2.call(e2, t3);
      else if (Hn(t3)) {
        a2 = new Kn({ secretType: t3.secretType, uniCloudIns: e2 }).wrapEncryptDataCallFunction(n2.bind(e2))(t3);
      } else if (zn({ provider: s2, spaceId: r2, functionName: i2 })) {
        a2 = new Kn({ secretType: t3.secretType, uniCloudIns: e2 }).wrapVerifyClientCallFunction(n2.bind(e2))(t3);
      } else
        a2 = o2(t3);
      return Object.defineProperty(a2, "result", { get: () => (console.warn("当前返回结果为Promise类型，不可直接访问其result属性，详情请参考：https://uniapp.dcloud.net.cn/uniCloud/faq?id=promise"), {}) }), a2.then((e3) => ("undefined" != typeof UTSJSONObject && (e3.result = new UTSJSONObject(e3.result)), e3));
    };
  }
  Kn = class {
    constructor() {
      throw qn({ message: `Platform ${C} is not enabled, please check whether secure network module is enabled in your manifest.json` });
    }
  };
  const Yn = Symbol("CLIENT_DB_INTERNAL");
  function Qn(e2, t2) {
    return e2.then = "DoNotReturnProxyWithAFunctionNamedThen", e2._internalType = Yn, e2.inspect = null, e2.__v_raw = void 0, new Proxy(e2, { get(e3, n2, s2) {
      if ("_uniClient" === n2)
        return null;
      if ("symbol" == typeof n2)
        return e3[n2];
      if (n2 in e3 || "string" != typeof n2) {
        const t3 = e3[n2];
        return "function" == typeof t3 ? t3.bind(e3) : t3;
      }
      return t2.get(e3, n2, s2);
    } });
  }
  function Xn(e2) {
    return { on: (t2, n2) => {
      e2[t2] = e2[t2] || [], e2[t2].indexOf(n2) > -1 || e2[t2].push(n2);
    }, off: (t2, n2) => {
      e2[t2] = e2[t2] || [];
      const s2 = e2[t2].indexOf(n2);
      -1 !== s2 && e2[t2].splice(s2, 1);
    } };
  }
  const Zn = ["db.Geo", "db.command", "command.aggregate"];
  function es(e2, t2) {
    return Zn.indexOf(`${e2}.${t2}`) > -1;
  }
  function ts(e2) {
    switch (g(e2 = se(e2))) {
      case "array":
        return e2.map((e3) => ts(e3));
      case "object":
        return e2._internalType === Yn || Object.keys(e2).forEach((t2) => {
          e2[t2] = ts(e2[t2]);
        }), e2;
      case "regexp":
        return { $regexp: { source: e2.source, flags: e2.flags } };
      case "date":
        return { $date: e2.toISOString() };
      default:
        return e2;
    }
  }
  function ns(e2) {
    return e2 && e2.content && e2.content.$method;
  }
  class ss {
    constructor(e2, t2, n2) {
      this.content = e2, this.prevStage = t2 || null, this.udb = null, this._database = n2;
    }
    toJSON() {
      let e2 = this;
      const t2 = [e2.content];
      for (; e2.prevStage; )
        e2 = e2.prevStage, t2.push(e2.content);
      return { $db: t2.reverse().map((e3) => ({ $method: e3.$method, $param: ts(e3.$param) })) };
    }
    toString() {
      return JSON.stringify(this.toJSON());
    }
    getAction() {
      const e2 = this.toJSON().$db.find((e3) => "action" === e3.$method);
      return e2 && e2.$param && e2.$param[0];
    }
    getCommand() {
      return { $db: this.toJSON().$db.filter((e2) => "action" !== e2.$method) };
    }
    get isAggregate() {
      let e2 = this;
      for (; e2; ) {
        const t2 = ns(e2), n2 = ns(e2.prevStage);
        if ("aggregate" === t2 && "collection" === n2 || "pipeline" === t2)
          return true;
        e2 = e2.prevStage;
      }
      return false;
    }
    get isCommand() {
      let e2 = this;
      for (; e2; ) {
        if ("command" === ns(e2))
          return true;
        e2 = e2.prevStage;
      }
      return false;
    }
    get isAggregateCommand() {
      let e2 = this;
      for (; e2; ) {
        const t2 = ns(e2), n2 = ns(e2.prevStage);
        if ("aggregate" === t2 && "command" === n2)
          return true;
        e2 = e2.prevStage;
      }
      return false;
    }
    getNextStageFn(e2) {
      const t2 = this;
      return function() {
        return rs({ $method: e2, $param: ts(Array.from(arguments)) }, t2, t2._database);
      };
    }
    get count() {
      return this.isAggregate ? this.getNextStageFn("count") : function() {
        return this._send("count", Array.from(arguments));
      };
    }
    get remove() {
      return this.isCommand ? this.getNextStageFn("remove") : function() {
        return this._send("remove", Array.from(arguments));
      };
    }
    get() {
      return this._send("get", Array.from(arguments));
    }
    get add() {
      return this.isCommand ? this.getNextStageFn("add") : function() {
        return this._send("add", Array.from(arguments));
      };
    }
    update() {
      return this._send("update", Array.from(arguments));
    }
    end() {
      return this._send("end", Array.from(arguments));
    }
    get set() {
      return this.isCommand ? this.getNextStageFn("set") : function() {
        throw new Error("JQL禁止使用set方法");
      };
    }
    _send(e2, t2) {
      const n2 = this.getAction(), s2 = this.getCommand();
      if (s2.$db.push({ $method: e2, $param: ts(t2) }), b) {
        const e3 = s2.$db.find((e4) => "collection" === e4.$method), t3 = e3 && e3.$param;
        t3 && 1 === t3.length && "string" == typeof e3.$param[0] && e3.$param[0].indexOf(",") > -1 && console.warn("检测到使用JQL语法联表查询时，未使用getTemp先过滤主表数据，在主表数据量大的情况下可能会查询缓慢。\n- 如何优化请参考此文档：https://uniapp.dcloud.net.cn/uniCloud/jql?id=lookup-with-temp \n- 如果主表数据量很小请忽略此信息，项目发行时不会出现此提示。");
      }
      return this._database._callCloudFunction({ action: n2, command: s2 });
    }
  }
  function rs(e2, t2, n2) {
    return Qn(new ss(e2, t2, n2), { get(e3, t3) {
      let s2 = "db";
      return e3 && e3.content && (s2 = e3.content.$method), es(s2, t3) ? rs({ $method: t3 }, e3, n2) : function() {
        return rs({ $method: t3, $param: ts(Array.from(arguments)) }, e3, n2);
      };
    } });
  }
  function is({ path: e2, method: t2 }) {
    return class {
      constructor() {
        this.param = Array.from(arguments);
      }
      toJSON() {
        return { $newDb: [...e2.map((e3) => ({ $method: e3 })), { $method: t2, $param: this.param }] };
      }
      toString() {
        return JSON.stringify(this.toJSON());
      }
    };
  }
  class os {
    constructor({ uniClient: e2 = {}, isJQL: t2 = false } = {}) {
      this._uniClient = e2, this._authCallBacks = {}, this._dbCallBacks = {}, e2._isDefault && (this._dbCallBacks = U("_globalUniCloudDatabaseCallback")), t2 || (this.auth = Xn(this._authCallBacks)), this._isJQL = t2, Object.assign(this, Xn(this._dbCallBacks)), this.env = Qn({}, { get: (e3, t3) => ({ $env: t3 }) }), this.Geo = Qn({}, { get: (e3, t3) => is({ path: ["Geo"], method: t3 }) }), this.serverDate = is({ path: [], method: "serverDate" }), this.RegExp = is({ path: [], method: "RegExp" });
    }
    getCloudEnv(e2) {
      if ("string" != typeof e2 || !e2.trim())
        throw new Error("getCloudEnv参数错误");
      return { $env: e2.replace("$cloudEnv_", "") };
    }
    _callback(e2, t2) {
      const n2 = this._dbCallBacks;
      n2[e2] && n2[e2].forEach((e3) => {
        e3(...t2);
      });
    }
    _callbackAuth(e2, t2) {
      const n2 = this._authCallBacks;
      n2[e2] && n2[e2].forEach((e3) => {
        e3(...t2);
      });
    }
    multiSend() {
      const e2 = Array.from(arguments), t2 = e2.map((e3) => {
        const t3 = e3.getAction(), n2 = e3.getCommand();
        if ("getTemp" !== n2.$db[n2.$db.length - 1].$method)
          throw new Error("multiSend只支持子命令内使用getTemp");
        return { action: t3, command: n2 };
      });
      return this._callCloudFunction({ multiCommand: t2, queryList: e2 });
    }
  }
  function as(e2, t2 = {}) {
    return Qn(new e2(t2), { get: (e3, t3) => es("db", t3) ? rs({ $method: t3 }, null, e3) : function() {
      return rs({ $method: t3, $param: ts(Array.from(arguments)) }, null, e3);
    } });
  }
  class cs extends os {
    _parseResult(e2) {
      return this._isJQL ? e2.result : e2;
    }
    _callCloudFunction({ action: e2, command: t2, multiCommand: n2, queryList: s2 }) {
      function r2(e3, t3) {
        if (n2 && s2)
          for (let n3 = 0; n3 < s2.length; n3++) {
            const r3 = s2[n3];
            r3.udb && "function" == typeof r3.udb.setResult && (t3 ? r3.udb.setResult(t3) : r3.udb.setResult(e3.result.dataList[n3]));
          }
      }
      const i2 = this, o2 = this._isJQL ? "databaseForJQL" : "database";
      function a2(e3) {
        return i2._callback("error", [e3]), j($(o2, "fail"), e3).then(() => j($(o2, "complete"), e3)).then(() => (r2(null, e3), Y(H.RESPONSE, { type: J.CLIENT_DB, content: e3 }), Promise.reject(e3)));
      }
      const c2 = j($(o2, "invoke")), u2 = this._uniClient;
      return c2.then(() => u2.callFunction({ name: "DCloud-clientDB", type: l.CLIENT_DB, data: { action: e2, command: t2, multiCommand: n2 } })).then((e3) => {
        const { code: t3, message: n3, token: s3, tokenExpired: c3, systemInfo: u3 = [] } = e3.result;
        if (u3)
          for (let e4 = 0; e4 < u3.length; e4++) {
            const { level: t4, message: n4, detail: s4 } = u3[e4];
            let r3 = "[System Info]" + n4;
            s4 && (r3 = `${r3}
详细信息：${s4}`), (console["warn" === t4 ? "error" : t4] || console.log)(r3);
          }
        if (t3) {
          return a2(new te({ code: t3, message: n3, requestId: e3.requestId }));
        }
        e3.result.errCode = e3.result.errCode || e3.result.code, e3.result.errMsg = e3.result.errMsg || e3.result.message, s3 && c3 && (ie({ token: s3, tokenExpired: c3 }), this._callbackAuth("refreshToken", [{ token: s3, tokenExpired: c3 }]), this._callback("refreshToken", [{ token: s3, tokenExpired: c3 }]), Y(H.REFRESH_TOKEN, { token: s3, tokenExpired: c3 }));
        const h2 = [{ prop: "affectedDocs", tips: "affectedDocs不再推荐使用，请使用inserted/deleted/updated/data.length替代" }, { prop: "code", tips: "code不再推荐使用，请使用errCode替代" }, { prop: "message", tips: "message不再推荐使用，请使用errMsg替代" }];
        for (let t4 = 0; t4 < h2.length; t4++) {
          const { prop: n4, tips: s4 } = h2[t4];
          if (n4 in e3.result) {
            const t5 = e3.result[n4];
            Object.defineProperty(e3.result, n4, { get: () => (console.warn(s4), t5) });
          }
        }
        return function(e4) {
          return j($(o2, "success"), e4).then(() => j($(o2, "complete"), e4)).then(() => {
            r2(e4, null);
            const t4 = i2._parseResult(e4);
            return Y(H.RESPONSE, { type: J.CLIENT_DB, content: t4 }), Promise.resolve(t4);
          });
        }(e3);
      }, (e3) => {
        /fc_function_not_found|FUNCTION_NOT_FOUND/g.test(e3.message) && console.warn("clientDB未初始化，请在web控制台保存一次schema以开启clientDB");
        return a2(new te({ code: e3.code || "SYSTEM_ERROR", message: e3.message, requestId: e3.requestId }));
      });
    }
  }
  const us = "token无效，跳转登录页面", hs = "token过期，跳转登录页面", ls = { TOKEN_INVALID_TOKEN_EXPIRED: hs, TOKEN_INVALID_INVALID_CLIENTID: us, TOKEN_INVALID: us, TOKEN_INVALID_WRONG_TOKEN: us, TOKEN_INVALID_ANONYMOUS_USER: us }, ds = { "uni-id-token-expired": hs, "uni-id-check-token-failed": us, "uni-id-token-not-exist": us, "uni-id-check-device-feature-failed": us };
  function ps(e2, t2) {
    let n2 = "";
    return n2 = e2 ? `${e2}/${t2}` : t2, n2.replace(/^\//, "");
  }
  function fs(e2 = [], t2 = "") {
    const n2 = [], s2 = [];
    return e2.forEach((e3) => {
      true === e3.needLogin ? n2.push(ps(t2, e3.path)) : false === e3.needLogin && s2.push(ps(t2, e3.path));
    }), { needLoginPage: n2, notNeedLoginPage: s2 };
  }
  function gs(e2) {
    return e2.split("?")[0].replace(/^\//, "");
  }
  function ms() {
    return function(e2) {
      let t2 = e2 && e2.$page && e2.$page.fullPath || "";
      return t2 ? ("/" !== t2.charAt(0) && (t2 = "/" + t2), t2) : t2;
    }(function() {
      const e2 = getCurrentPages();
      return e2[e2.length - 1];
    }());
  }
  function ys() {
    return gs(ms());
  }
  function _s(e2 = "", t2 = {}) {
    if (!e2)
      return false;
    if (!(t2 && t2.list && t2.list.length))
      return false;
    const n2 = t2.list, s2 = gs(e2);
    return n2.some((e3) => e3.pagePath === s2);
  }
  const ws = !!e.uniIdRouter;
  const { loginPage: vs, routerNeedLogin: Is, resToLogin: Ss, needLoginPage: Ts, notNeedLoginPage: bs, loginPageInTabBar: Es } = function({ pages: t2 = [], subPackages: n2 = [], uniIdRouter: s2 = {}, tabBar: r2 = {} } = e) {
    const { loginPage: i2, needLogin: o2 = [], resToLogin: a2 = true } = s2, { needLoginPage: c2, notNeedLoginPage: u2 } = fs(t2), { needLoginPage: h2, notNeedLoginPage: l2 } = function(e2 = []) {
      const t3 = [], n3 = [];
      return e2.forEach((e3) => {
        const { root: s3, pages: r3 = [] } = e3, { needLoginPage: i3, notNeedLoginPage: o3 } = fs(r3, s3);
        t3.push(...i3), n3.push(...o3);
      }), { needLoginPage: t3, notNeedLoginPage: n3 };
    }(n2);
    return { loginPage: i2, routerNeedLogin: o2, resToLogin: a2, needLoginPage: [...c2, ...h2], notNeedLoginPage: [...u2, ...l2], loginPageInTabBar: _s(i2, r2) };
  }();
  if (Ts.indexOf(vs) > -1)
    throw new Error(`Login page [${vs}] should not be "needLogin", please check your pages.json`);
  function ks(e2) {
    const t2 = ys();
    if ("/" === e2.charAt(0))
      return e2;
    const [n2, s2] = e2.split("?"), r2 = n2.replace(/^\//, "").split("/"), i2 = t2.split("/");
    i2.pop();
    for (let e3 = 0; e3 < r2.length; e3++) {
      const t3 = r2[e3];
      ".." === t3 ? i2.pop() : "." !== t3 && i2.push(t3);
    }
    return "" === i2[0] && i2.shift(), "/" + i2.join("/") + (s2 ? "?" + s2 : "");
  }
  function Ps(e2) {
    const t2 = gs(ks(e2));
    return !(bs.indexOf(t2) > -1) && (Ts.indexOf(t2) > -1 || Is.some((t3) => function(e3, t4) {
      return new RegExp(t4).test(e3);
    }(e2, t3)));
  }
  function Cs({ redirect: e2 }) {
    const t2 = gs(e2), n2 = gs(vs);
    return ys() !== n2 && t2 !== n2;
  }
  function As({ api: e2, redirect: t2 } = {}) {
    if (!t2 || !Cs({ redirect: t2 }))
      return;
    const n2 = function(e3, t3) {
      return "/" !== e3.charAt(0) && (e3 = "/" + e3), t3 ? e3.indexOf("?") > -1 ? e3 + `&uniIdRedirectUrl=${encodeURIComponent(t3)}` : e3 + `?uniIdRedirectUrl=${encodeURIComponent(t3)}` : e3;
    }(vs, t2);
    Es ? "navigateTo" !== e2 && "redirectTo" !== e2 || (e2 = "switchTab") : "switchTab" === e2 && (e2 = "navigateTo");
    const s2 = { navigateTo: uni.navigateTo, redirectTo: uni.redirectTo, switchTab: uni.switchTab, reLaunch: uni.reLaunch };
    setTimeout(() => {
      s2[e2]({ url: n2 });
    }, 0);
  }
  function Os({ url: e2 } = {}) {
    const t2 = { abortLoginPageJump: false, autoToLoginPage: false }, n2 = function() {
      const { token: e3, tokenExpired: t3 } = re();
      let n3;
      if (e3) {
        if (t3 < Date.now()) {
          const e4 = "uni-id-token-expired";
          n3 = { errCode: e4, errMsg: ds[e4] };
        }
      } else {
        const e4 = "uni-id-check-token-failed";
        n3 = { errCode: e4, errMsg: ds[e4] };
      }
      return n3;
    }();
    if (Ps(e2) && n2) {
      n2.uniIdRedirectUrl = e2;
      if (z(H.NEED_LOGIN).length > 0)
        return setTimeout(() => {
          Y(H.NEED_LOGIN, n2);
        }, 0), t2.abortLoginPageJump = true, t2;
      t2.autoToLoginPage = true;
    }
    return t2;
  }
  function xs() {
    !function() {
      const e3 = ms(), { abortLoginPageJump: t2, autoToLoginPage: n2 } = Os({ url: e3 });
      t2 || n2 && As({ api: "redirectTo", redirect: e3 });
    }();
    const e2 = ["navigateTo", "redirectTo", "reLaunch", "switchTab"];
    for (let t2 = 0; t2 < e2.length; t2++) {
      const n2 = e2[t2];
      uni.addInterceptor(n2, { invoke(e3) {
        const { abortLoginPageJump: t3, autoToLoginPage: s2 } = Os({ url: e3.url });
        return t3 ? e3 : s2 ? (As({ api: n2, redirect: ks(e3.url) }), false) : e3;
      } });
    }
  }
  function Ns() {
    this.onResponse((e2) => {
      const { type: t2, content: n2 } = e2;
      let s2 = false;
      switch (t2) {
        case "cloudobject":
          s2 = function(e3) {
            if ("object" != typeof e3)
              return false;
            const { errCode: t3 } = e3 || {};
            return t3 in ds;
          }(n2);
          break;
        case "clientdb":
          s2 = function(e3) {
            if ("object" != typeof e3)
              return false;
            const { errCode: t3 } = e3 || {};
            return t3 in ls;
          }(n2);
      }
      s2 && function(e3 = {}) {
        const t3 = z(H.NEED_LOGIN);
        Z().then(() => {
          const n3 = ms();
          if (n3 && Cs({ redirect: n3 }))
            return t3.length > 0 ? Y(H.NEED_LOGIN, Object.assign({ uniIdRedirectUrl: n3 }, e3)) : void (vs && As({ api: "navigateTo", redirect: n3 }));
        });
      }(n2);
    });
  }
  function Rs(e2) {
    !function(e3) {
      e3.onResponse = function(e4) {
        V(H.RESPONSE, e4);
      }, e3.offResponse = function(e4) {
        G(H.RESPONSE, e4);
      };
    }(e2), function(e3) {
      e3.onNeedLogin = function(e4) {
        V(H.NEED_LOGIN, e4);
      }, e3.offNeedLogin = function(e4) {
        G(H.NEED_LOGIN, e4);
      }, ws && (U(Qt).needLoginInit || (U(Qt).needLoginInit = true, Z().then(() => {
        xs.call(e3);
      }), Ss && Ns.call(e3)));
    }(e2), function(e3) {
      e3.onRefreshToken = function(e4) {
        V(H.REFRESH_TOKEN, e4);
      }, e3.offRefreshToken = function(e4) {
        G(H.REFRESH_TOKEN, e4);
      };
    }(e2);
  }
  let Ls;
  const Us = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", Ds = /^(?:[A-Za-z\d+/]{4})*?(?:[A-Za-z\d+/]{2}(?:==)?|[A-Za-z\d+/]{3}=?)?$/;
  function Ms() {
    const e2 = re().token || "", t2 = e2.split(".");
    if (!e2 || 3 !== t2.length)
      return { uid: null, role: [], permission: [], tokenExpired: 0 };
    let n2;
    try {
      n2 = JSON.parse((s2 = t2[1], decodeURIComponent(Ls(s2).split("").map(function(e3) {
        return "%" + ("00" + e3.charCodeAt(0).toString(16)).slice(-2);
      }).join(""))));
    } catch (e3) {
      throw new Error("获取当前用户信息出错，详细错误信息为：" + e3.message);
    }
    var s2;
    return n2.tokenExpired = 1e3 * n2.exp, delete n2.exp, delete n2.iat, n2;
  }
  Ls = "function" != typeof atob ? function(e2) {
    if (e2 = String(e2).replace(/[\t\n\f\r ]+/g, ""), !Ds.test(e2))
      throw new Error("Failed to execute 'atob' on 'Window': The string to be decoded is not correctly encoded.");
    var t2;
    e2 += "==".slice(2 - (3 & e2.length));
    for (var n2, s2, r2 = "", i2 = 0; i2 < e2.length; )
      t2 = Us.indexOf(e2.charAt(i2++)) << 18 | Us.indexOf(e2.charAt(i2++)) << 12 | (n2 = Us.indexOf(e2.charAt(i2++))) << 6 | (s2 = Us.indexOf(e2.charAt(i2++))), r2 += 64 === n2 ? String.fromCharCode(t2 >> 16 & 255) : 64 === s2 ? String.fromCharCode(t2 >> 16 & 255, t2 >> 8 & 255) : String.fromCharCode(t2 >> 16 & 255, t2 >> 8 & 255, 255 & t2);
    return r2;
  } : atob;
  var qs = n(function(e2, t2) {
    Object.defineProperty(t2, "__esModule", { value: true });
    const n2 = "chooseAndUploadFile:ok", s2 = "chooseAndUploadFile:fail";
    function r2(e3, t3) {
      return e3.tempFiles.forEach((e4, n3) => {
        e4.name || (e4.name = e4.path.substring(e4.path.lastIndexOf("/") + 1)), t3 && (e4.fileType = t3), e4.cloudPath = Date.now() + "_" + n3 + e4.name.substring(e4.name.lastIndexOf("."));
      }), e3.tempFilePaths || (e3.tempFilePaths = e3.tempFiles.map((e4) => e4.path)), e3;
    }
    function i2(e3, t3, { onChooseFile: s3, onUploadProgress: r3 }) {
      return t3.then((e4) => {
        if (s3) {
          const t4 = s3(e4);
          if (void 0 !== t4)
            return Promise.resolve(t4).then((t5) => void 0 === t5 ? e4 : t5);
        }
        return e4;
      }).then((t4) => false === t4 ? { errMsg: n2, tempFilePaths: [], tempFiles: [] } : function(e4, t5, s4 = 5, r4) {
        (t5 = Object.assign({}, t5)).errMsg = n2;
        const i3 = t5.tempFiles, o2 = i3.length;
        let a2 = 0;
        return new Promise((n3) => {
          for (; a2 < s4; )
            c2();
          function c2() {
            const s5 = a2++;
            if (s5 >= o2)
              return void (!i3.find((e5) => !e5.url && !e5.errMsg) && n3(t5));
            const u2 = i3[s5];
            e4.uploadFile({ provider: u2.provider, filePath: u2.path, cloudPath: u2.cloudPath, fileType: u2.fileType, cloudPathAsRealPath: u2.cloudPathAsRealPath, onUploadProgress(e5) {
              e5.index = s5, e5.tempFile = u2, e5.tempFilePath = u2.path, r4 && r4(e5);
            } }).then((e5) => {
              u2.url = e5.fileID, s5 < o2 && c2();
            }).catch((e5) => {
              u2.errMsg = e5.errMsg || e5.message, s5 < o2 && c2();
            });
          }
        });
      }(e3, t4, 5, r3));
    }
    t2.initChooseAndUploadFile = function(e3) {
      return function(t3 = { type: "all" }) {
        return "image" === t3.type ? i2(e3, function(e4) {
          const { count: t4, sizeType: n3, sourceType: i3 = ["album", "camera"], extension: o2 } = e4;
          return new Promise((e5, a2) => {
            uni.chooseImage({ count: t4, sizeType: n3, sourceType: i3, extension: o2, success(t5) {
              e5(r2(t5, "image"));
            }, fail(e6) {
              a2({ errMsg: e6.errMsg.replace("chooseImage:fail", s2) });
            } });
          });
        }(t3), t3) : "video" === t3.type ? i2(e3, function(e4) {
          const { camera: t4, compressed: n3, maxDuration: i3, sourceType: o2 = ["album", "camera"], extension: a2 } = e4;
          return new Promise((e5, c2) => {
            uni.chooseVideo({ camera: t4, compressed: n3, maxDuration: i3, sourceType: o2, extension: a2, success(t5) {
              const { tempFilePath: n4, duration: s3, size: i4, height: o3, width: a3 } = t5;
              e5(r2({ errMsg: "chooseVideo:ok", tempFilePaths: [n4], tempFiles: [{ name: t5.tempFile && t5.tempFile.name || "", path: n4, size: i4, type: t5.tempFile && t5.tempFile.type || "", width: a3, height: o3, duration: s3, fileType: "video", cloudPath: "" }] }, "video"));
            }, fail(e6) {
              c2({ errMsg: e6.errMsg.replace("chooseVideo:fail", s2) });
            } });
          });
        }(t3), t3) : i2(e3, function(e4) {
          const { count: t4, extension: n3 } = e4;
          return new Promise((e5, i3) => {
            let o2 = uni.chooseFile;
            if ("undefined" != typeof wx && "function" == typeof wx.chooseMessageFile && (o2 = wx.chooseMessageFile), "function" != typeof o2)
              return i3({ errMsg: s2 + " 请指定 type 类型，该平台仅支持选择 image 或 video。" });
            o2({ type: "all", count: t4, extension: n3, success(t5) {
              e5(r2(t5));
            }, fail(e6) {
              i3({ errMsg: e6.errMsg.replace("chooseFile:fail", s2) });
            } });
          });
        }(t3), t3);
      };
    };
  }), Fs = t(qs);
  const Ks = { auto: "auto", onready: "onready", manual: "manual" };
  function js(e2) {
    return { props: { localdata: { type: Array, default: () => [] }, options: { type: [Object, Array], default: () => ({}) }, spaceInfo: { type: Object, default: () => ({}) }, collection: { type: [String, Array], default: "" }, action: { type: String, default: "" }, field: { type: String, default: "" }, orderby: { type: String, default: "" }, where: { type: [String, Object], default: "" }, pageData: { type: String, default: "add" }, pageCurrent: { type: Number, default: 1 }, pageSize: { type: Number, default: 20 }, getcount: { type: [Boolean, String], default: false }, gettree: { type: [Boolean, String], default: false }, gettreepath: { type: [Boolean, String], default: false }, startwith: { type: String, default: "" }, limitlevel: { type: Number, default: 10 }, groupby: { type: String, default: "" }, groupField: { type: String, default: "" }, distinct: { type: [Boolean, String], default: false }, foreignKey: { type: String, default: "" }, loadtime: { type: String, default: "auto" }, manual: { type: Boolean, default: false } }, data: () => ({ mixinDatacomLoading: false, mixinDatacomHasMore: false, mixinDatacomResData: [], mixinDatacomErrorMessage: "", mixinDatacomPage: {}, mixinDatacomError: null }), created() {
      this.mixinDatacomPage = { current: this.pageCurrent, size: this.pageSize, count: 0 }, this.$watch(() => {
        var e3 = [];
        return ["pageCurrent", "pageSize", "localdata", "collection", "action", "field", "orderby", "where", "getont", "getcount", "gettree", "groupby", "groupField", "distinct"].forEach((t2) => {
          e3.push(this[t2]);
        }), e3;
      }, (e3, t2) => {
        if (this.loadtime === Ks.manual)
          return;
        let n2 = false;
        const s2 = [];
        for (let r2 = 2; r2 < e3.length; r2++)
          e3[r2] !== t2[r2] && (s2.push(e3[r2]), n2 = true);
        e3[0] !== t2[0] && (this.mixinDatacomPage.current = this.pageCurrent), this.mixinDatacomPage.size = this.pageSize, this.onMixinDatacomPropsChange(n2, s2);
      });
    }, methods: { onMixinDatacomPropsChange(e3, t2) {
    }, mixinDatacomEasyGet({ getone: e3 = false, success: t2, fail: n2 } = {}) {
      this.mixinDatacomLoading || (this.mixinDatacomLoading = true, this.mixinDatacomErrorMessage = "", this.mixinDatacomError = null, this.mixinDatacomGet().then((n3) => {
        this.mixinDatacomLoading = false;
        const { data: s2, count: r2 } = n3.result;
        this.getcount && (this.mixinDatacomPage.count = r2), this.mixinDatacomHasMore = s2.length < this.pageSize;
        const i2 = e3 ? s2.length ? s2[0] : void 0 : s2;
        this.mixinDatacomResData = i2, t2 && t2(i2);
      }).catch((e4) => {
        this.mixinDatacomLoading = false, this.mixinDatacomErrorMessage = e4, this.mixinDatacomError = e4, n2 && n2(e4);
      }));
    }, mixinDatacomGet(t2 = {}) {
      let n2;
      t2 = t2 || {}, n2 = "undefined" != typeof __uniX && __uniX ? e2.databaseForJQL(this.spaceInfo) : e2.database(this.spaceInfo);
      const s2 = t2.action || this.action;
      s2 && (n2 = n2.action(s2));
      const r2 = t2.collection || this.collection;
      n2 = Array.isArray(r2) ? n2.collection(...r2) : n2.collection(r2);
      const i2 = t2.where || this.where;
      i2 && Object.keys(i2).length && (n2 = n2.where(i2));
      const o2 = t2.field || this.field;
      o2 && (n2 = n2.field(o2));
      const a2 = t2.foreignKey || this.foreignKey;
      a2 && (n2 = n2.foreignKey(a2));
      const c2 = t2.groupby || this.groupby;
      c2 && (n2 = n2.groupBy(c2));
      const u2 = t2.groupField || this.groupField;
      u2 && (n2 = n2.groupField(u2));
      true === (void 0 !== t2.distinct ? t2.distinct : this.distinct) && (n2 = n2.distinct());
      const h2 = t2.orderby || this.orderby;
      h2 && (n2 = n2.orderBy(h2));
      const l2 = void 0 !== t2.pageCurrent ? t2.pageCurrent : this.mixinDatacomPage.current, d2 = void 0 !== t2.pageSize ? t2.pageSize : this.mixinDatacomPage.size, p2 = void 0 !== t2.getcount ? t2.getcount : this.getcount, f2 = void 0 !== t2.gettree ? t2.gettree : this.gettree, g2 = void 0 !== t2.gettreepath ? t2.gettreepath : this.gettreepath, m2 = { getCount: p2 }, y2 = { limitLevel: void 0 !== t2.limitlevel ? t2.limitlevel : this.limitlevel, startWith: void 0 !== t2.startwith ? t2.startwith : this.startwith };
      return f2 && (m2.getTree = y2), g2 && (m2.getTreePath = y2), n2 = n2.skip(d2 * (l2 - 1)).limit(d2).get(m2), n2;
    } } };
  }
  function $s(e2) {
    return function(t2, n2 = {}) {
      n2 = function(e3, t3 = {}) {
        return e3.customUI = t3.customUI || e3.customUI, e3.parseSystemError = t3.parseSystemError || e3.parseSystemError, Object.assign(e3.loadingOptions, t3.loadingOptions), Object.assign(e3.errorOptions, t3.errorOptions), "object" == typeof t3.secretMethods && (e3.secretMethods = t3.secretMethods), e3;
      }({ customUI: false, loadingOptions: { title: "加载中...", mask: true }, errorOptions: { type: "modal", retry: false } }, n2);
      const { customUI: s2, loadingOptions: r2, errorOptions: i2, parseSystemError: o2 } = n2, a2 = !s2;
      return new Proxy({}, { get(s3, c2) {
        switch (c2) {
          case "toString":
            return "[object UniCloudObject]";
          case "toJSON":
            return {};
        }
        return function({ fn: e3, interceptorName: t3, getCallbackArgs: n3 } = {}) {
          return async function(...s4) {
            const r3 = n3 ? n3({ params: s4 }) : {};
            let i3, o3;
            try {
              return await j($(t3, "invoke"), { ...r3 }), i3 = await e3(...s4), await j($(t3, "success"), { ...r3, result: i3 }), i3;
            } catch (e4) {
              throw o3 = e4, await j($(t3, "fail"), { ...r3, error: o3 }), o3;
            } finally {
              await j($(t3, "complete"), o3 ? { ...r3, error: o3 } : { ...r3, result: i3 });
            }
          };
        }({ fn: async function s4(...u2) {
          let h2;
          a2 && uni.showLoading({ title: r2.title, mask: r2.mask });
          const d2 = { name: t2, type: l.OBJECT, data: { method: c2, params: u2 } };
          "object" == typeof n2.secretMethods && function(e3, t3) {
            const n3 = t3.data.method, s5 = e3.secretMethods || {}, r3 = s5[n3] || s5["*"];
            r3 && (t3.secretType = r3);
          }(n2, d2);
          let p2 = false;
          try {
            h2 = await e2.callFunction(d2);
          } catch (e3) {
            p2 = true, h2 = { result: new te(e3) };
          }
          const { errSubject: f2, errCode: g2, errMsg: m2, newToken: y2 } = h2.result || {};
          if (a2 && uni.hideLoading(), y2 && y2.token && y2.tokenExpired && (ie(y2), Y(H.REFRESH_TOKEN, { ...y2 })), g2) {
            let e3 = m2;
            if (p2 && o2) {
              e3 = (await o2({ objectName: t2, methodName: c2, params: u2, errSubject: f2, errCode: g2, errMsg: m2 })).errMsg || m2;
            }
            if (a2)
              if ("toast" === i2.type)
                uni.showToast({ title: e3, icon: "none" });
              else {
                if ("modal" !== i2.type)
                  throw new Error(`Invalid errorOptions.type: ${i2.type}`);
                {
                  const { confirm: t3 } = await async function({ title: e4, content: t4, showCancel: n4, cancelText: s5, confirmText: r3 } = {}) {
                    return new Promise((i3, o3) => {
                      uni.showModal({ title: e4, content: t4, showCancel: n4, cancelText: s5, confirmText: r3, success(e5) {
                        i3(e5);
                      }, fail() {
                        i3({ confirm: false, cancel: true });
                      } });
                    });
                  }({ title: "提示", content: e3, showCancel: i2.retry, cancelText: "取消", confirmText: i2.retry ? "重试" : "确定" });
                  if (i2.retry && t3)
                    return s4(...u2);
                }
              }
            const n3 = new te({ subject: f2, code: g2, message: m2, requestId: h2.requestId });
            throw n3.detail = h2.result, Y(H.RESPONSE, { type: J.CLOUD_OBJECT, content: n3 }), n3;
          }
          return Y(H.RESPONSE, { type: J.CLOUD_OBJECT, content: h2.result }), h2.result;
        }, interceptorName: "callObject", getCallbackArgs: function({ params: e3 } = {}) {
          return { objectName: t2, methodName: c2, params: e3 };
        } });
      } });
    };
  }
  function Bs(e2) {
    return U(Xt.replace("{spaceId}", e2.config.spaceId));
  }
  async function Ws({ openid: e2, callLoginByWeixin: t2 = false } = {}) {
    Bs(this);
    throw new Error(`[SecureNetwork] API \`initSecureNetworkByWeixin\` is not supported on platform \`${C}\``);
  }
  async function Hs(e2) {
    const t2 = Bs(this);
    return t2.initPromise || (t2.initPromise = Ws.call(this, e2).then((e3) => e3).catch((e3) => {
      throw delete t2.initPromise, e3;
    })), t2.initPromise;
  }
  function Js(e2) {
    return function({ openid: t2, callLoginByWeixin: n2 = false } = {}) {
      return Hs.call(e2, { openid: t2, callLoginByWeixin: n2 });
    };
  }
  function zs(e2) {
    !function(e3) {
      he = e3;
    }(e2);
  }
  function Vs(e2) {
    const t2 = { getSystemInfo: uni.getSystemInfo, getPushClientId: uni.getPushClientId };
    return function(n2) {
      return new Promise((s2, r2) => {
        t2[e2]({ ...n2, success(e3) {
          s2(e3);
        }, fail(e3) {
          r2(e3);
        } });
      });
    };
  }
  class Gs extends S {
    constructor() {
      super(), this._uniPushMessageCallback = this._receivePushMessage.bind(this), this._currentMessageId = -1, this._payloadQueue = [];
    }
    init() {
      return Promise.all([Vs("getSystemInfo")(), Vs("getPushClientId")()]).then(([{ appId: e2 } = {}, { cid: t2 } = {}] = []) => {
        if (!e2)
          throw new Error("Invalid appId, please check the manifest.json file");
        if (!t2)
          throw new Error("Invalid push client id");
        this._appId = e2, this._pushClientId = t2, this._seqId = Date.now() + "-" + Math.floor(9e5 * Math.random() + 1e5), this.emit("open"), this._initMessageListener();
      }, (e2) => {
        throw this.emit("error", e2), this.close(), e2;
      });
    }
    async open() {
      return this.init();
    }
    _isUniCloudSSE(e2) {
      if ("receive" !== e2.type)
        return false;
      const t2 = e2 && e2.data && e2.data.payload;
      return !(!t2 || "UNI_CLOUD_SSE" !== t2.channel || t2.seqId !== this._seqId);
    }
    _receivePushMessage(e2) {
      if (!this._isUniCloudSSE(e2))
        return;
      const t2 = e2 && e2.data && e2.data.payload, { action: n2, messageId: s2, message: r2 } = t2;
      this._payloadQueue.push({ action: n2, messageId: s2, message: r2 }), this._consumMessage();
    }
    _consumMessage() {
      for (; ; ) {
        const e2 = this._payloadQueue.find((e3) => e3.messageId === this._currentMessageId + 1);
        if (!e2)
          break;
        this._currentMessageId++, this._parseMessagePayload(e2);
      }
    }
    _parseMessagePayload(e2) {
      const { action: t2, messageId: n2, message: s2 } = e2;
      "end" === t2 ? this._end({ messageId: n2, message: s2 }) : "message" === t2 && this._appendMessage({ messageId: n2, message: s2 });
    }
    _appendMessage({ messageId: e2, message: t2 } = {}) {
      this.emit("message", t2);
    }
    _end({ messageId: e2, message: t2 } = {}) {
      this.emit("end", t2), this.close();
    }
    _initMessageListener() {
      uni.onPushMessage(this._uniPushMessageCallback);
    }
    _destroy() {
      uni.offPushMessage(this._uniPushMessageCallback);
    }
    toJSON() {
      return { appId: this._appId, pushClientId: this._pushClientId, seqId: this._seqId };
    }
    close() {
      this._destroy(), this.emit("close");
    }
  }
  async function Ys(e2) {
    {
      const { osName: e3, osVersion: t3 } = ce();
      "ios" === e3 && function(e4) {
        if (!e4 || "string" != typeof e4)
          return 0;
        const t4 = e4.match(/^(\d+)./);
        return t4 && t4[1] ? parseInt(t4[1]) : 0;
      }(t3) >= 14 && console.warn("iOS 14及以上版本连接uniCloud本地调试服务需要允许客户端查找并连接到本地网络上的设备（仅开发期间需要，发行后不需要）");
    }
    const t2 = e2.__dev__;
    if (!t2.debugInfo)
      return;
    const { address: n2, servePort: s2 } = t2.debugInfo, { address: r2 } = await Ot(n2, s2);
    if (r2)
      return t2.localAddress = r2, void (t2.localPort = s2);
    const i2 = console["error"];
    let o2 = "";
    if ("remote" === t2.debugInfo.initialLaunchType ? (t2.debugInfo.forceRemote = true, o2 = "当前客户端和HBuilderX不在同一局域网下（或其他网络原因无法连接HBuilderX），uniCloud本地调试服务不对当前客户端生效。\n- 如果不使用uniCloud本地调试服务，请直接忽略此信息。\n- 如需使用uniCloud本地调试服务，请将客户端与主机连接到同一局域网下并重新运行到客户端。") : o2 = "无法连接uniCloud本地调试服务，请检查当前客户端是否与主机在同一局域网下。\n- 如需使用uniCloud本地调试服务，请将客户端与主机连接到同一局域网下并重新运行到客户端。", o2 += "\n- 如果在HBuilderX开启的状态下切换过网络环境，请重启HBuilderX后再试\n- 检查系统防火墙是否拦截了HBuilderX自带的nodejs\n- 检查是否错误的使用拦截器修改uni.request方法的参数", 0 === C.indexOf("mp-") && (o2 += "\n- 小程序中如何使用uniCloud，请参考：https://uniapp.dcloud.net.cn/uniCloud/publish.html#useinmp"), !t2.debugInfo.forceRemote)
      throw new Error(o2);
    i2(o2);
  }
  function Qs(e2) {
    e2._initPromiseHub || (e2._initPromiseHub = new I({ createPromise: function() {
      let t2 = Promise.resolve();
      var n2;
      n2 = 1, t2 = new Promise((e3) => {
        setTimeout(() => {
          e3();
        }, n2);
      });
      const s2 = e2.auth();
      return t2.then(() => s2.getLoginState()).then((e3) => e3 ? Promise.resolve() : s2.signInAnonymously());
    } }));
  }
  const Xs = { tcb: Ct, tencent: Ct, aliyun: fe, private: Rt, dcloud: Rt, alipay: Bt };
  let Zs = new class {
    init(e2) {
      let t2 = {};
      const n2 = Xs[e2.provider];
      if (!n2)
        throw new Error("未提供正确的provider参数");
      t2 = n2.init(e2), function(e3) {
        const t3 = {};
        e3.__dev__ = t3, t3.debugLog = "app" === C;
        const n3 = A;
        n3 && !n3.code && (t3.debugInfo = n3);
        const s2 = new I({ createPromise: function() {
          return Ys(e3);
        } });
        t3.initLocalNetwork = function() {
          return s2.exec();
        };
      }(t2), Qs(t2), Gn(t2), function(e3) {
        const t3 = e3.uploadFile;
        e3.uploadFile = function(e4) {
          return t3.call(this, e4);
        };
      }(t2), function(e3) {
        e3.database = function(t3) {
          if (t3 && Object.keys(t3).length > 0)
            return e3.init(t3).database();
          if (this._database)
            return this._database;
          const n3 = as(cs, { uniClient: e3 });
          return this._database = n3, n3;
        }, e3.databaseForJQL = function(t3) {
          if (t3 && Object.keys(t3).length > 0)
            return e3.init(t3).databaseForJQL();
          if (this._databaseForJQL)
            return this._databaseForJQL;
          const n3 = as(cs, { uniClient: e3, isJQL: true });
          return this._databaseForJQL = n3, n3;
        };
      }(t2), function(e3) {
        e3.getCurrentUserInfo = Ms, e3.chooseAndUploadFile = Fs.initChooseAndUploadFile(e3), Object.assign(e3, { get mixinDatacom() {
          return js(e3);
        } }), e3.SSEChannel = Gs, e3.initSecureNetworkByWeixin = Js(e3), e3.setCustomClientInfo = zs, e3.importObject = $s(e3);
      }(t2);
      return ["callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile", "chooseAndUploadFile"].forEach((e3) => {
        if (!t2[e3])
          return;
        const n3 = t2[e3];
        t2[e3] = function() {
          return n3.apply(t2, Array.from(arguments));
        }, t2[e3] = (/* @__PURE__ */ function(e4, t3) {
          return function(n4) {
            let s2 = false;
            if ("callFunction" === t3) {
              const e5 = n4 && n4.type || l.DEFAULT;
              s2 = e5 !== l.DEFAULT;
            }
            const r2 = "callFunction" === t3 && !s2, i2 = this._initPromiseHub.exec();
            n4 = n4 || {};
            const { success: o2, fail: a2, complete: c2 } = ee(n4), u2 = i2.then(() => s2 ? Promise.resolve() : j($(t3, "invoke"), n4)).then(() => e4.call(this, n4)).then((e5) => s2 ? Promise.resolve(e5) : j($(t3, "success"), e5).then(() => j($(t3, "complete"), e5)).then(() => (r2 && Y(H.RESPONSE, { type: J.CLOUD_FUNCTION, content: e5 }), Promise.resolve(e5))), (e5) => s2 ? Promise.reject(e5) : j($(t3, "fail"), e5).then(() => j($(t3, "complete"), e5)).then(() => (Y(H.RESPONSE, { type: J.CLOUD_FUNCTION, content: e5 }), Promise.reject(e5))));
            if (!(o2 || a2 || c2))
              return u2;
            u2.then((e5) => {
              o2 && o2(e5), c2 && c2(e5), r2 && Y(H.RESPONSE, { type: J.CLOUD_FUNCTION, content: e5 });
            }, (e5) => {
              a2 && a2(e5), c2 && c2(e5), r2 && Y(H.RESPONSE, { type: J.CLOUD_FUNCTION, content: e5 });
            });
          };
        }(t2[e3], e3)).bind(t2);
      }), t2.init = this.init, t2;
    }
  }();
  (() => {
    const e2 = O;
    let t2 = {};
    if (e2 && 1 === e2.length)
      t2 = e2[0], Zs = Zs.init(t2), Zs._isDefault = true;
    else {
      const t3 = ["auth", "callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile", "database", "getCurrentUSerInfo", "importObject"];
      let n2;
      n2 = e2 && e2.length > 0 ? "应用有多个服务空间，请通过uniCloud.init方法指定要使用的服务空间" : "应用未关联服务空间，请在uniCloud目录右键关联服务空间", t3.forEach((e3) => {
        Zs[e3] = function() {
          return console.error(n2), Promise.reject(new te({ code: "SYS_ERR", message: n2 }));
        };
      });
    }
    if (Object.assign(Zs, { get mixinDatacom() {
      return js(Zs);
    } }), Rs(Zs), Zs.addInterceptor = F, Zs.removeInterceptor = K, Zs.interceptObject = B, uni.__uniCloud = Zs, "app" === C) {
      const e3 = D();
      e3.uniCloud = Zs, e3.UniCloudError = te;
    }
  })();
  var er = Zs;
  const _sfc_main$f = {
    name: "uni-data-select",
    mixins: [er.mixinDatacom || {}],
    props: {
      localdata: {
        type: Array,
        default() {
          return [];
        }
      },
      value: {
        type: [String, Number],
        default: ""
      },
      modelValue: {
        type: [String, Number],
        default: ""
      },
      label: {
        type: String,
        default: ""
      },
      placeholder: {
        type: String,
        default: "请选择"
      },
      emptyTips: {
        type: String,
        default: "无选项"
      },
      clear: {
        type: Boolean,
        default: true
      },
      defItem: {
        type: Number,
        default: 0
      },
      disabled: {
        type: Boolean,
        default: false
      },
      // 格式化输出 用法 field="_id as value, version as text, uni_platform as label" format="{label} - {text}"
      format: {
        type: String,
        default: ""
      },
      placement: {
        type: String,
        default: "bottom"
      }
    },
    data() {
      return {
        showSelector: false,
        current: "",
        mixinDatacomResData: [],
        apps: [],
        channels: [],
        cacheKey: "uni-data-select-lastSelectedValue"
      };
    },
    created() {
      this.debounceGet = this.debounce(() => {
        this.query();
      }, 300);
      if (this.collection && !this.localdata.length) {
        this.debounceGet();
      }
    },
    computed: {
      typePlaceholder() {
        const text = {
          "opendb-stat-app-versions": "版本",
          "opendb-app-channels": "渠道",
          "opendb-app-list": "应用"
        };
        const common = this.placeholder;
        const placeholder = text[this.collection];
        return placeholder ? common + placeholder : common;
      },
      valueCom() {
        return this.modelValue;
      },
      textShow() {
        let text = this.current;
        return text;
      },
      getOffsetByPlacement() {
        switch (this.placement) {
          case "top":
            return "bottom:calc(100% + 12px);";
          case "bottom":
            return "top:calc(100% + 12px);";
        }
      }
    },
    watch: {
      localdata: {
        immediate: true,
        handler(val, old) {
          if (Array.isArray(val) && old !== val) {
            this.mixinDatacomResData = val;
          }
        }
      },
      valueCom(val, old) {
        this.initDefVal();
      },
      mixinDatacomResData: {
        immediate: true,
        handler(val) {
          if (val.length) {
            this.initDefVal();
          }
        }
      }
    },
    methods: {
      debounce(fn, time = 100) {
        let timer = null;
        return function(...args) {
          if (timer)
            clearTimeout(timer);
          timer = setTimeout(() => {
            fn.apply(this, args);
          }, time);
        };
      },
      // 执行数据库查询
      query() {
        this.mixinDatacomEasyGet();
      },
      // 监听查询条件变更事件
      onMixinDatacomPropsChange() {
        if (this.collection) {
          this.debounceGet();
        }
      },
      initDefVal() {
        let defValue = "";
        if ((this.valueCom || this.valueCom === 0) && !this.isDisabled(this.valueCom)) {
          defValue = this.valueCom;
        } else {
          let strogeValue;
          if (this.collection) {
            strogeValue = this.getCache();
          }
          if (strogeValue || strogeValue === 0) {
            defValue = strogeValue;
          } else {
            let defItem = "";
            if (this.defItem > 0 && this.defItem <= this.mixinDatacomResData.length) {
              defItem = this.mixinDatacomResData[this.defItem - 1].value;
            }
            defValue = defItem;
          }
          if (defValue || defValue === 0) {
            this.emit(defValue);
          }
        }
        const def = this.mixinDatacomResData.find((item) => item.value === defValue);
        this.current = def ? this.formatItemName(def) : "";
      },
      /**
       * @param {[String, Number]} value
       * 判断用户给的 value 是否同时为禁用状态
       */
      isDisabled(value) {
        let isDisabled = false;
        this.mixinDatacomResData.forEach((item) => {
          if (item.value === value) {
            isDisabled = item.disable;
          }
        });
        return isDisabled;
      },
      clearVal() {
        this.emit("");
        if (this.collection) {
          this.removeCache();
        }
      },
      change(item) {
        if (!item.disable) {
          this.showSelector = false;
          this.current = this.formatItemName(item);
          this.emit(item.value);
        }
      },
      emit(val) {
        this.$emit("input", val);
        this.$emit("update:modelValue", val);
        this.$emit("change", val);
        if (this.collection) {
          this.setCache(val);
        }
      },
      toggleSelector() {
        if (this.disabled) {
          return;
        }
        this.showSelector = !this.showSelector;
      },
      formatItemName(item) {
        let {
          text,
          value,
          channel_code
        } = item;
        channel_code = channel_code ? `(${channel_code})` : "";
        if (this.format) {
          let str = "";
          str = this.format;
          for (let key in item) {
            str = str.replace(new RegExp(`{${key}}`, "g"), item[key]);
          }
          return str;
        } else {
          return this.collection.indexOf("app-list") > 0 ? `${text}(${value})` : text ? text : `未命名${channel_code}`;
        }
      },
      // 获取当前加载的数据
      getLoadData() {
        return this.mixinDatacomResData;
      },
      // 获取当前缓存key
      getCurrentCacheKey() {
        return this.collection;
      },
      // 获取缓存
      getCache(name = this.getCurrentCacheKey()) {
        let cacheData = uni.getStorageSync(this.cacheKey) || {};
        return cacheData[name];
      },
      // 设置缓存
      setCache(value, name = this.getCurrentCacheKey()) {
        let cacheData = uni.getStorageSync(this.cacheKey) || {};
        cacheData[name] = value;
        uni.setStorageSync(this.cacheKey, cacheData);
      },
      // 删除缓存
      removeCache(name = this.getCurrentCacheKey()) {
        let cacheData = uni.getStorageSync(this.cacheKey) || {};
        delete cacheData[name];
        uni.setStorageSync(this.cacheKey, cacheData);
      }
    }
  };
  function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_0$2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "uni-stat__select" }, [
      $props.label ? (vue.openBlock(), vue.createElementBlock(
        "span",
        {
          key: 0,
          class: "uni-label-text hide-on-phone"
        },
        vue.toDisplayString($props.label + "："),
        1
        /* TEXT */
      )) : vue.createCommentVNode("v-if", true),
      vue.createElementVNode(
        "view",
        {
          class: vue.normalizeClass(["uni-stat-box", { "uni-stat__actived": $data.current }])
        },
        [
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass(["uni-select", { "uni-select--disabled": $props.disabled }])
            },
            [
              vue.createElementVNode("view", {
                class: "uni-select__input-box",
                onClick: _cache[1] || (_cache[1] = (...args) => $options.toggleSelector && $options.toggleSelector(...args))
              }, [
                $data.current ? (vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: 0,
                    class: "uni-select__input-text"
                  },
                  vue.toDisplayString($options.textShow),
                  1
                  /* TEXT */
                )) : (vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: 1,
                    class: "uni-select__input-text uni-select__input-placeholder"
                  },
                  vue.toDisplayString($options.typePlaceholder),
                  1
                  /* TEXT */
                )),
                $data.current && $props.clear && !$props.disabled ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 2,
                  onClick: _cache[0] || (_cache[0] = vue.withModifiers((...args) => $options.clearVal && $options.clearVal(...args), ["stop"]))
                }, [
                  vue.createVNode(_component_uni_icons, {
                    type: "clear",
                    color: "#c0c4cc",
                    size: "24"
                  })
                ])) : (vue.openBlock(), vue.createElementBlock("view", { key: 3 }, [
                  vue.createVNode(_component_uni_icons, {
                    type: $data.showSelector ? "top" : "bottom",
                    size: "14",
                    color: "#999"
                  }, null, 8, ["type"])
                ]))
              ]),
              $data.showSelector ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "uni-select--mask",
                onClick: _cache[2] || (_cache[2] = (...args) => $options.toggleSelector && $options.toggleSelector(...args))
              })) : vue.createCommentVNode("v-if", true),
              $data.showSelector ? (vue.openBlock(), vue.createElementBlock(
                "view",
                {
                  key: 1,
                  class: "uni-select__selector",
                  style: vue.normalizeStyle($options.getOffsetByPlacement)
                },
                [
                  vue.createElementVNode(
                    "view",
                    {
                      class: vue.normalizeClass($props.placement == "bottom" ? "uni-popper__arrow_bottom" : "uni-popper__arrow_top")
                    },
                    null,
                    2
                    /* CLASS */
                  ),
                  vue.createElementVNode("scroll-view", {
                    "scroll-y": "true",
                    class: "uni-select__selector-scroll"
                  }, [
                    $data.mixinDatacomResData.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 0,
                      class: "uni-select__selector-empty"
                    }, [
                      vue.createElementVNode(
                        "text",
                        null,
                        vue.toDisplayString($props.emptyTips),
                        1
                        /* TEXT */
                      )
                    ])) : (vue.openBlock(true), vue.createElementBlock(
                      vue.Fragment,
                      { key: 1 },
                      vue.renderList($data.mixinDatacomResData, (item, index) => {
                        return vue.openBlock(), vue.createElementBlock("view", {
                          class: "uni-select__selector-item",
                          key: index,
                          onClick: ($event) => $options.change(item)
                        }, [
                          vue.createElementVNode(
                            "text",
                            {
                              class: vue.normalizeClass({ "uni-select__selector__disabled": item.disable })
                            },
                            vue.toDisplayString($options.formatItemName(item)),
                            3
                            /* TEXT, CLASS */
                          )
                        ], 8, ["onClick"]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])
                ],
                4
                /* STYLE */
              )) : vue.createCommentVNode("v-if", true)
            ],
            2
            /* CLASS */
          )
        ],
        2
        /* CLASS */
      )
    ]);
  }
  const __easycom_0$1 = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e], ["__scopeId", "data-v-123e8af9"], ["__file", "D:/vue/skilio-uni-app/node_modules/@dcloudio/uni-ui/lib/uni-data-select/uni-data-select.vue"]]);
  const _sfc_main$e = {
    name: "UniSection",
    emits: ["click"],
    props: {
      type: {
        type: String,
        default: ""
      },
      title: {
        type: String,
        required: true,
        default: ""
      },
      titleFontSize: {
        type: String,
        default: "14px"
      },
      titleColor: {
        type: String,
        default: "#333"
      },
      subTitle: {
        type: String,
        default: ""
      },
      subTitleFontSize: {
        type: String,
        default: "12px"
      },
      subTitleColor: {
        type: String,
        default: "#999"
      },
      padding: {
        type: [Boolean, String],
        default: false
      }
    },
    computed: {
      _padding() {
        if (typeof this.padding === "string") {
          return this.padding;
        }
        return this.padding ? "10px" : "";
      }
    },
    watch: {
      title(newVal) {
        if (uni.report && newVal !== "") {
          uni.report("title", newVal);
        }
      }
    },
    methods: {
      onClick() {
        this.$emit("click");
      }
    }
  };
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "uni-section" }, [
      vue.createElementVNode("view", {
        class: "uni-section-header",
        onClick: _cache[0] || (_cache[0] = (...args) => $options.onClick && $options.onClick(...args))
      }, [
        $props.type ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: vue.normalizeClass(["uni-section-header__decoration", $props.type])
          },
          null,
          2
          /* CLASS */
        )) : vue.renderSlot(_ctx.$slots, "decoration", { key: 1 }, void 0, true),
        vue.createElementVNode("view", { class: "uni-section-header__content" }, [
          vue.createElementVNode(
            "text",
            {
              style: vue.normalizeStyle({ "font-size": $props.titleFontSize, "color": $props.titleColor }),
              class: vue.normalizeClass(["uni-section__content-title", { "distraction": !$props.subTitle }])
            },
            vue.toDisplayString($props.title),
            7
            /* TEXT, CLASS, STYLE */
          ),
          $props.subTitle ? (vue.openBlock(), vue.createElementBlock(
            "text",
            {
              key: 0,
              style: vue.normalizeStyle({ "font-size": $props.subTitleFontSize, "color": $props.subTitleColor }),
              class: "uni-section-header__content-sub"
            },
            vue.toDisplayString($props.subTitle),
            5
            /* TEXT, STYLE */
          )) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", { class: "uni-section-header__slot-right" }, [
          vue.renderSlot(_ctx.$slots, "right", {}, void 0, true)
        ])
      ]),
      vue.createElementVNode(
        "view",
        {
          class: "uni-section-content",
          style: vue.normalizeStyle({ padding: $options._padding })
        },
        [
          vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const __easycom_1$2 = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d], ["__scopeId", "data-v-17c33c2a"], ["__file", "D:/vue/skilio-uni-app/node_modules/@dcloudio/uni-ui/lib/uni-section/uni-section.vue"]]);
  const COURSE_TYPES = {
    LEARN: 0,
    // 想学习 - 对应后端 0: 想学
    TEACH: 1
    // 想教授 - 对应后端 1: 想教
  };
  const CATEGORY = {
    DEFAULT_ID: "0",
    // 默认未选择分类的ID
    DEFAULT_TEXT: "请选择分类"
  };
  const RESPONSE_CODES = {
    SUCCESS: 1,
    ERROR: 0
  };
  function getCategories() {
    return request.get("/categories");
  }
  function publishCourse(coursesDTO) {
    return request.post("/courses/publish", coursesDTO);
  }
  function uploadImage(filePath) {
    return new Promise((resolve, reject) => {
      uni.uploadFile({
        url: `${config.baseUrl}/common/upload/image`,
        filePath,
        name: "file",
        success: (uploadFileRes) => {
          try {
            const response = JSON.parse(uploadFileRes.data);
            if (response.code === 1) {
              const imageUrl = response.data;
              resolve(imageUrl);
            } else {
              reject(new Error(response.msg || "上传失败"));
            }
          } catch (e2) {
            reject(new Error("解析返回数据失败"));
          }
        },
        fail: (err) => {
          reject(err);
        }
      });
    });
  }
  const baseUrl$1 = "/ai";
  function getAIMessage(data) {
    return commonPost("/ai/getMessage", {
      userInput: data.userInput,
      model: data.model || "qwen-plus"
      // 默认使用qwen-plus模型
    });
  }
  function retouchDescription(data) {
    return commonPost("/ai/retouchDescription", {
      courseName: data.courseName,
      categoryName: data.categoryName,
      description: data.description
    });
  }
  const assessCourse = (courseId) => {
    if (!courseId) {
      formatAppLog("error", "at api/ai.js:35", "assessCourse: courseId is required.");
      return Promise.reject(new Error("课程ID不能为空"));
    }
    return commonPost(`${baseUrl$1}/assessCourse/${courseId}`);
  };
  const _sfc_main$d = {
    __name: "release",
    setup(__props, { expose: __expose }) {
      __expose();
      const from = vue.ref({
        title: "",
        // courseName
        type: "",
        // categoryId
        description: "",
        // description
        images: [],
        // 第一张图片将作为 imageUrl
        price: ""
        // skillcoinPrice
      });
      const activeIndex = vue.ref(0);
      const switchTab = (index) => {
        activeIndex.value = index;
        if (index === 1 && range.value.length <= 1) {
          fetchCategories();
        }
        if (index === 2) {
          loadDrafts();
        }
      };
      const range = vue.ref([
        { value: CATEGORY.DEFAULT_ID, text: CATEGORY.DEFAULT_TEXT }
      ]);
      const fetchCategories = () => {
        uni.showLoading({
          title: "加载中..."
        });
        getCategories().then((res) => {
          uni.hideLoading();
          formatAppLog("log", "at pages/release/release.vue:260", "API返回的分类数据:", res);
          if (res.code === RESPONSE_CODES.SUCCESS && res.data && res.data.length > 0) {
            const categories = res.data.map((item) => {
              let id = "0";
              if (item.id !== null && item.id !== void 0) {
                id = typeof item.id === "object" ? String(item.id) : item.id;
              }
              return {
                value: id,
                text: item.categoryName || "未命名分类"
              };
            }).filter((item) => item.value !== "0");
            formatAppLog("log", "at pages/release/release.vue:275", "处理后的分类数据:", categories);
            range.value = [
              { value: CATEGORY.DEFAULT_ID, text: CATEGORY.DEFAULT_TEXT },
              ...categories
            ];
          } else {
            formatAppLog("error", "at pages/release/release.vue:283", "获取分类失败, 响应数据:", res);
            uni.showToast({
              title: "获取分类失败",
              icon: "none"
            });
          }
        }).catch((err) => {
          uni.hideLoading();
          formatAppLog("error", "at pages/release/release.vue:292", "获取分类失败, 错误:", err);
          uni.showToast({
            title: "获取分类失败",
            icon: "none"
          });
        });
      };
      vue.onMounted(() => {
        fetchCategories();
      });
      const chooseImage = () => {
        if (from.value.images.length >= 1) {
          uni.showToast({
            title: "最多上传1张图片",
            icon: "none"
          });
          return;
        }
        uni.chooseImage({
          count: 1,
          sizeType: ["compressed"],
          sourceType: ["album", "camera"],
          success: (res) => {
            const tempFilePaths = res.tempFilePaths;
            uni.showLoading({
              title: "上传中..."
            });
            uploadImage(tempFilePaths[0]).then((imageUrl) => {
              from.value.images = [imageUrl];
              uni.hideLoading();
            }).catch((err) => {
              uni.hideLoading();
              uni.showToast({
                title: "图片上传失败",
                icon: "none"
              });
              formatAppLog("error", "at pages/release/release.vue:341", "图片上传失败:", err);
            });
          }
        });
      };
      const deleteImage = (index) => {
        from.value.images.splice(index, 1);
      };
      const buildCourseData = () => {
        let categoryId = "";
        if (from.value.type && from.value.type !== CATEGORY.DEFAULT_ID) {
          categoryId = from.value.type;
        }
        const courseData = {
          categoryId,
          type: COURSE_TYPES.TEACH,
          // 1: 想教
          courseName: from.value.title || "",
          imageUrl: from.value.images && from.value.images.length > 0 ? from.value.images[0] : "",
          description: from.value.description || "",
          skillcoinPrice: from.value.price ? parseFloat(from.value.price) : 0
        };
        formatAppLog("log", "at pages/release/release.vue:369", "发布课程数据:", courseData);
        return courseData;
      };
      const draftList = vue.ref([]);
      const loadDrafts = () => {
        try {
          const draftsStr = uni.getStorageSync("skilio_drafts");
          if (draftsStr) {
            draftList.value = JSON.parse(draftsStr);
          } else {
            draftList.value = [];
          }
        } catch (e2) {
          formatAppLog("error", "at pages/release/release.vue:386", "加载草稿失败:", e2);
          draftList.value = [];
        }
      };
      const saveDraftsToLocal = (drafts) => {
        try {
          uni.setStorageSync("skilio_drafts", JSON.stringify(drafts));
          return true;
        } catch (e2) {
          formatAppLog("error", "at pages/release/release.vue:397", "保存草稿失败:", e2);
          return false;
        }
      };
      const saveDraft = () => {
        const courseData = buildCourseData();
        courseData.saveTime = (/* @__PURE__ */ new Date()).getTime();
        loadDrafts();
        draftList.value.unshift(courseData);
        if (saveDraftsToLocal(draftList.value)) {
          uni.showToast({
            title: "已保存为草稿",
            icon: "success"
          });
        } else {
          uni.showToast({
            title: "保存失败",
            icon: "none"
          });
        }
      };
      const publishSkill = () => {
        if (!validateForm()) {
          return;
        }
        const courseData = buildCourseData();
        uni.showLoading({
          title: "发布中..."
        });
        publishCourse(courseData).then((res) => {
          uni.hideLoading();
          if (res.code === RESPONSE_CODES.SUCCESS) {
            uni.showToast({
              title: "发布成功",
              icon: "success",
              success: () => {
                setTimeout(() => {
                  uni.switchTab({ url: "/pages/index/index" });
                }, 1500);
              }
            });
          } else {
            uni.showToast({
              title: res.msg || "发布失败",
              icon: "none"
            });
          }
        }).catch((err) => {
          uni.hideLoading();
          uni.showToast({
            title: "发布失败",
            icon: "none"
          });
          formatAppLog("error", "at pages/release/release.vue:473", "发布课程失败:", err);
        });
      };
      const validateForm = () => {
        formatAppLog("log", "at pages/release/release.vue:479", "验证表单数据:", from.value);
        if (!from.value.title || !from.value.title.trim()) {
          uni.showToast({
            title: "请输入标题",
            icon: "none"
          });
          return false;
        }
        const validType = from.value.type && from.value.type !== CATEGORY.DEFAULT_ID && from.value.type !== "" && from.value.type !== 0 && from.value.type !== "0";
        if (!validType) {
          uni.showToast({
            title: "请选择分类",
            icon: "none"
          });
          return false;
        }
        if (!from.value.description || !from.value.description.trim()) {
          uni.showToast({
            title: "请输入技能描述",
            icon: "none"
          });
          return false;
        }
        if (!from.value.price) {
          uni.showToast({
            title: "请设置价格",
            icon: "none"
          });
          return false;
        }
        if (isNaN(parseFloat(from.value.price)) || parseFloat(from.value.price) <= 0) {
          uni.showToast({
            title: "请输入有效的价格",
            icon: "none"
          });
          return false;
        }
        return true;
      };
      const learnForm = vue.ref({
        title: "",
        // courseName
        type: "",
        // categoryId
        description: "",
        // description
        price: ""
        // skillcoinPrice
      });
      const buildLearnData = () => {
        let categoryId = "";
        if (learnForm.value.type && learnForm.value.type !== CATEGORY.DEFAULT_ID) {
          categoryId = learnForm.value.type;
        }
        const learnData = {
          categoryId,
          type: COURSE_TYPES.LEARN,
          // 0: 想学
          courseName: learnForm.value.title || "",
          imageUrl: "",
          // 学习需求不需要图片
          description: learnForm.value.description || "",
          skillcoinPrice: learnForm.value.price ? parseFloat(learnForm.value.price) : 0
        };
        formatAppLog("log", "at pages/release/release.vue:557", "发布学习需求数据:", learnData);
        return learnData;
      };
      const saveLearnDraft = () => {
        const learnData = buildLearnData();
        learnData.saveTime = (/* @__PURE__ */ new Date()).getTime();
        loadDrafts();
        draftList.value.unshift(learnData);
        if (saveDraftsToLocal(draftList.value)) {
          uni.showToast({
            title: "已保存为草稿",
            icon: "success"
          });
        } else {
          uni.showToast({
            title: "保存失败",
            icon: "none"
          });
        }
      };
      const publishLearn = () => {
        if (!validateLearnForm()) {
          return;
        }
        const learnData = buildLearnData();
        uni.showLoading({
          title: "发布中..."
        });
        publishCourse(learnData).then((res) => {
          uni.hideLoading();
          if (res.code === RESPONSE_CODES.SUCCESS) {
            uni.showToast({
              title: "发布成功",
              icon: "success",
              success: () => {
                setTimeout(() => {
                  uni.switchTab({ url: "/pages/index/index" });
                }, 1500);
              }
            });
          } else {
            uni.showToast({
              title: res.msg || "发布失败",
              icon: "none"
            });
          }
        }).catch((err) => {
          uni.hideLoading();
          uni.showToast({
            title: "发布失败",
            icon: "none"
          });
          formatAppLog("error", "at pages/release/release.vue:632", "发布学习需求失败:", err);
        });
      };
      const validateLearnForm = () => {
        formatAppLog("log", "at pages/release/release.vue:638", "验证学习需求表单数据:", learnForm.value);
        if (!learnForm.value.title || !learnForm.value.title.trim()) {
          uni.showToast({
            title: "请输入学习需求标题",
            icon: "none"
          });
          return false;
        }
        const validType = learnForm.value.type && learnForm.value.type !== CATEGORY.DEFAULT_ID && learnForm.value.type !== "" && learnForm.value.type !== 0 && learnForm.value.type !== "0";
        if (!validType) {
          uni.showToast({
            title: "请选择技能分类",
            icon: "none"
          });
          return false;
        }
        if (!learnForm.value.description || !learnForm.value.description.trim()) {
          uni.showToast({
            title: "请输入学习需求描述",
            icon: "none"
          });
          return false;
        }
        if (!learnForm.value.price) {
          uni.showToast({
            title: "请设置价格",
            icon: "none"
          });
          return false;
        }
        if (isNaN(parseFloat(learnForm.value.price)) || parseFloat(learnForm.value.price) <= 0) {
          uni.showToast({
            title: "请输入有效的价格",
            icon: "none"
          });
          return false;
        }
        return true;
      };
      const handleTeachTypeChange = (value) => {
        formatAppLog("log", "at pages/release/release.vue:692", "教授课程分类变更:", value);
        if (!value || value === CATEGORY.DEFAULT_ID || value === 0 || value === "0") {
          formatAppLog("log", "at pages/release/release.vue:696", "选择了默认分类或无效分类");
          from.value.type = "";
          return;
        }
        if (typeof value === "object" && value !== null) {
          from.value.type = String(value.value || "");
        } else {
          from.value.type = String(value);
        }
        formatAppLog("log", "at pages/release/release.vue:708", "设置教授课程分类ID为:", from.value.type);
      };
      const handleLearnTypeChange = (value) => {
        formatAppLog("log", "at pages/release/release.vue:712", "学习需求分类变更:", value);
        if (!value || value === CATEGORY.DEFAULT_ID || value === 0 || value === "0") {
          formatAppLog("log", "at pages/release/release.vue:716", "选择了默认分类或无效分类");
          learnForm.value.type = "";
          return;
        }
        if (typeof value === "object" && value !== null) {
          learnForm.value.type = String(value.value || "");
        } else {
          learnForm.value.type = String(value);
        }
        formatAppLog("log", "at pages/release/release.vue:728", "设置学习需求分类ID为:", learnForm.value.type);
      };
      const polishDescription = (tabIndex) => {
        const currentForm = tabIndex === 0 ? from.value : learnForm.value;
        const currentDescription = currentForm.description;
        const courseName = currentForm.title;
        let categoryName = "";
        if (currentForm.type && currentForm.type !== CATEGORY.DEFAULT_ID) {
          const selectedCategory = range.value.find((item) => item.value === currentForm.type);
          categoryName = selectedCategory ? selectedCategory.text : "";
        }
        if (!courseName || !courseName.trim()) {
          uni.showToast({
            title: tabIndex === 0 ? "请先填写标题" : "请先填写学习需求标题",
            icon: "none"
          });
          return;
        }
        if (!categoryName) {
          uni.showToast({
            title: "请先选择分类",
            icon: "none"
          });
          return;
        }
        if (!currentDescription || !currentDescription.trim()) {
          uni.showToast({
            title: "请先输入描述内容",
            icon: "none"
          });
          return;
        }
        uni.showLoading({
          title: "润色中..."
        });
        retouchDescription({
          courseName,
          categoryName,
          description: currentDescription
        }).then((res) => {
          uni.hideLoading();
          if (res.code === RESPONSE_CODES.SUCCESS && res.data) {
            if (tabIndex === 0) {
              from.value.description = res.data;
            } else {
              learnForm.value.description = res.data;
            }
            uni.showToast({
              title: "润色成功",
              icon: "success"
            });
          } else {
            uni.showToast({
              title: res.msg || "润色失败",
              icon: "none"
            });
          }
        }).catch((err) => {
          uni.hideLoading();
          uni.showToast({
            title: "润色失败",
            icon: "none"
          });
          formatAppLog("error", "at pages/release/release.vue:810", "润色描述失败:", err);
        });
      };
      const deleteDraft = (index) => {
        uni.showModal({
          title: "提示",
          content: "确定要删除此草稿吗？",
          success: function(res) {
            if (res.confirm) {
              draftList.value.splice(index, 1);
              saveDraftsToLocal(draftList.value);
              uni.showToast({
                title: "删除成功",
                icon: "success"
              });
            }
          }
        });
      };
      const clearAllDrafts = () => {
        if (draftList.value.length === 0) {
          uni.showToast({
            title: "草稿箱已经是空的",
            icon: "none"
          });
          return;
        }
        uni.showModal({
          title: "提示",
          content: "确定要清空所有草稿吗？此操作不可恢复！",
          success: function(res) {
            if (res.confirm) {
              draftList.value = [];
              saveDraftsToLocal(draftList.value);
              uni.showToast({
                title: "已清空草稿箱",
                icon: "success"
              });
            }
          }
        });
      };
      const loadDraft = (draft) => {
        if (draft.type === COURSE_TYPES.TEACH) {
          from.value.title = draft.courseName || "";
          from.value.type = draft.categoryId || "";
          from.value.description = draft.description || "";
          from.value.price = draft.skillcoinPrice ? String(draft.skillcoinPrice) : "";
          from.value.images = draft.imageUrl ? [draft.imageUrl] : [];
          activeIndex.value = 0;
        } else {
          learnForm.value.title = draft.courseName || "";
          learnForm.value.type = draft.categoryId || "";
          learnForm.value.description = draft.description || "";
          learnForm.value.price = draft.skillcoinPrice ? String(draft.skillcoinPrice) : "";
          activeIndex.value = 1;
        }
        uni.showToast({
          title: "已加载草稿",
          icon: "success"
        });
      };
      const getCategoryName = (categoryId) => {
        if (!categoryId)
          return "未分类";
        const category = range.value.find((item) => item.value === categoryId);
        return category ? category.text : "未知分类";
      };
      const getDraftTypeName = (type) => {
        return type === COURSE_TYPES.TEACH ? "我能教" : "想学习";
      };
      const formatTime = (timestamp) => {
        if (!timestamp)
          return "未知时间";
        const date = new Date(timestamp);
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const day = date.getDate().toString().padStart(2, "0");
        const hour = date.getHours().toString().padStart(2, "0");
        const minute = date.getMinutes().toString().padStart(2, "0");
        return `${year}-${month}-${day} ${hour}:${minute}`;
      };
      const __returned__ = { from, activeIndex, switchTab, range, fetchCategories, chooseImage, deleteImage, buildCourseData, draftList, loadDrafts, saveDraftsToLocal, saveDraft, publishSkill, validateForm, learnForm, buildLearnData, saveLearnDraft, publishLearn, validateLearnForm, handleTeachTypeChange, handleLearnTypeChange, polishDescription, deleteDraft, clearAllDrafts, loadDraft, getCategoryName, getDraftTypeName, formatTime, ref: vue.ref, onMounted: vue.onMounted, computed: vue.computed, get publishCourse() {
        return publishCourse;
      }, get uploadImage() {
        return uploadImage;
      }, get getCategories() {
        return getCategories;
      }, get COURSE_TYPES() {
        return COURSE_TYPES;
      }, get CATEGORY() {
        return CATEGORY;
      }, get RESPONSE_CODES() {
        return RESPONSE_CODES;
      }, get retouchDescription() {
        return retouchDescription;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_data_select = resolveEasycom(vue.resolveDynamicComponent("uni-data-select"), __easycom_0$1);
    const _component_uni_section = resolveEasycom(vue.resolveDynamicComponent("uni-section"), __easycom_1$2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 顶部导航栏 "),
      vue.createElementVNode("view", { class: "navbar" }, [
        vue.createElementVNode("view", { class: "navbar-content" }, [
          vue.createElementVNode("text", { class: "logo" }, [
            vue.createTextVNode("学链"),
            vue.createElementVNode("text", { class: "highlight" }, "引擎")
          ])
        ])
      ]),
      vue.createElementVNode("br"),
      vue.createElementVNode("br"),
      vue.createCommentVNode(" 自定义导航栏 "),
      vue.createElementVNode("view", { class: "custom-navbar" }, [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["nav-item", { active: $setup.activeIndex === 0 }]),
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.switchTab(0))
          },
          [
            vue.createTextVNode(" 我能教 "),
            $setup.activeIndex === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "underline"
            })) : vue.createCommentVNode("v-if", true)
          ],
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["nav-item", { active: $setup.activeIndex === 1 }]),
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.switchTab(1))
          },
          [
            vue.createTextVNode(" 想学习 "),
            $setup.activeIndex === 1 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "underline"
            })) : vue.createCommentVNode("v-if", true)
          ],
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["nav-item", { active: $setup.activeIndex === 2 }]),
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.switchTab(2))
          },
          [
            vue.createTextVNode(" 草稿箱 "),
            $setup.activeIndex === 2 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "underline"
            })) : vue.createCommentVNode("v-if", true)
          ],
          2
          /* CLASS */
        )
      ]),
      vue.createCommentVNode(" 内容区域 "),
      vue.createElementVNode("view", { class: "content" }, [
        vue.createCommentVNode(' "我能教"表单 '),
        vue.withDirectives(vue.createElementVNode(
          "view",
          null,
          [
            vue.createVNode(_component_uni_section, {
              class: "mb-10",
              title: "基本信息",
              type: "line"
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "flex-row" }, [
                  vue.createElementVNode("text", { class: "input-title" }, [
                    vue.createTextVNode("标题"),
                    vue.createElementVNode("text", { style: { "color": "red" } }, "(必填)")
                  ])
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    class: "uni-input",
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.from.title = $event),
                    maxlength: "999",
                    placeholder: "请输入标题"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.from.title]
                ]),
                vue.createElementVNode("view", { class: "flex-row" }, [
                  vue.createElementVNode("text", { class: "input-title" }, [
                    vue.createTextVNode("分类"),
                    vue.createElementVNode("text", { style: { "color": "red" } }, "(必填)")
                  ])
                ]),
                vue.createVNode(_component_uni_data_select, {
                  modelValue: $setup.from.type,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.from.type = $event),
                  localdata: $setup.range,
                  onChange: $setup.handleTeachTypeChange,
                  clear: false,
                  placeholder: "请选择分类"
                }, null, 8, ["modelValue", "localdata"])
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode(_component_uni_section, {
              class: "mb-10",
              title: "详细信息",
              type: "line"
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "flex-row" }, [
                  vue.createElementVNode("text", { class: "input-title" }, [
                    vue.createTextVNode("技能描述"),
                    vue.createElementVNode("text", { style: { "color": "red" } }, "(必填)")
                  ]),
                  vue.createElementVNode("view", {
                    class: "polish-btn",
                    onClick: _cache[5] || (_cache[5] = ($event) => $setup.polishDescription(0))
                  }, "一键润色")
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "textarea",
                  {
                    class: "textarea-input",
                    placeholder: "请详细描述您的技能内容、教学方式等",
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.from.description = $event),
                    maxlength: "500"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.from.description]
                ]),
                vue.createElementVNode(
                  "view",
                  { class: "word-count" },
                  vue.toDisplayString($setup.from.description.length) + "/500",
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode(_component_uni_section, {
              class: "mb-10",
              title: "技能展示",
              type: "line"
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "image-upload-container" }, [
                  vue.createCommentVNode(" 已上传图片预览区域 "),
                  vue.createElementVNode("view", { class: "image-preview-list" }, [
                    (vue.openBlock(true), vue.createElementBlock(
                      vue.Fragment,
                      null,
                      vue.renderList($setup.from.images, (image, index) => {
                        return vue.openBlock(), vue.createElementBlock("view", {
                          key: index,
                          class: "image-preview-item"
                        }, [
                          vue.createElementVNode("image", {
                            src: image,
                            mode: "aspectFill",
                            class: "preview-image"
                          }, null, 8, ["src"]),
                          vue.createElementVNode("text", {
                            class: "delete-icon",
                            onClick: ($event) => $setup.deleteImage(index)
                          }, "×", 8, ["onClick"])
                        ]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    )),
                    vue.createCommentVNode(" 上传按钮 "),
                    $setup.from.images.length < 1 ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 0,
                      class: "upload-button",
                      onClick: $setup.chooseImage
                    }, [
                      vue.createElementVNode("text", { class: "upload-icon" }, "+"),
                      vue.createElementVNode("text", { class: "upload-text" }, "上传封面图片")
                    ])) : vue.createCommentVNode("v-if", true)
                  ]),
                  vue.createElementVNode("view", { class: "upload-tip" }, "上传一张封面图片，支持jpg、png格式")
                ])
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode(_component_uni_section, {
              class: "mb-10",
              title: "价格设置",
              type: "line"
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "flex-row" }, [
                  vue.createElementVNode("text", { class: "input-title" }, [
                    vue.createTextVNode("每小时价格"),
                    vue.createElementVNode("text", { style: { "color": "red" } }, "(必填)")
                  ])
                ]),
                vue.createElementVNode("view", { class: "price-input-container" }, [
                  vue.withDirectives(vue.createElementVNode(
                    "input",
                    {
                      type: "number",
                      class: "price-input",
                      placeholder: "设置每小时教学价格",
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.from.price = $event)
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vue.vModelText, $setup.from.price]
                  ]),
                  vue.createElementVNode("view", { class: "price-unit" }, "技能币/小时")
                ]),
                vue.createElementVNode("view", { class: "form-hint" }, "合理的价格更容易获得匹配")
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createCommentVNode(" 底部操作按钮 "),
            vue.createElementVNode("view", { class: "bottom-actions" }, [
              vue.createElementVNode("button", {
                class: "btn btn-draft",
                onClick: $setup.saveDraft
              }, "保存为草稿"),
              vue.createElementVNode("button", {
                class: "btn btn-publish",
                onClick: $setup.publishSkill
              }, "立即发布")
            ])
          ],
          512
          /* NEED_PATCH */
        ), [
          [vue.vShow, $setup.activeIndex === 0]
        ]),
        vue.createCommentVNode(' "想学习"表单 '),
        vue.withDirectives(vue.createElementVNode(
          "view",
          null,
          [
            vue.createVNode(_component_uni_section, {
              class: "mb-10",
              title: "基本信息",
              type: "line"
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "flex-row" }, [
                  vue.createElementVNode("text", { class: "input-title" }, [
                    vue.createTextVNode("学习需求标题"),
                    vue.createElementVNode("text", { style: { "color": "red" } }, "(必填)")
                  ])
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    class: "uni-input",
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.learnForm.title = $event),
                    maxlength: "999",
                    placeholder: "例如：想学习吉他弹唱入门"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.learnForm.title]
                ]),
                vue.createElementVNode("view", { class: "form-hint" }, "清晰的标题能帮助找到合适的老师"),
                vue.createElementVNode("view", { class: "flex-row" }, [
                  vue.createElementVNode("text", { class: "input-title" }, [
                    vue.createTextVNode("技能分类"),
                    vue.createElementVNode("text", { style: { "color": "red" } }, "(必填)")
                  ])
                ]),
                vue.createVNode(_component_uni_data_select, {
                  modelValue: $setup.learnForm.type,
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.learnForm.type = $event),
                  localdata: $setup.range,
                  onChange: $setup.handleLearnTypeChange,
                  clear: false,
                  placeholder: "请选择分类"
                }, null, 8, ["modelValue", "localdata"])
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode(_component_uni_section, {
              class: "mb-10",
              title: "详细描述",
              type: "line"
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "flex-row" }, [
                  vue.createElementVNode("text", { class: "input-title" }, [
                    vue.createTextVNode("学习需求描述"),
                    vue.createElementVNode("text", { style: { "color": "red" } }, "(必填)")
                  ]),
                  vue.createElementVNode("view", {
                    class: "polish-btn",
                    onClick: _cache[10] || (_cache[10] = ($event) => $setup.polishDescription(1))
                  }, "一键润色")
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "textarea",
                  {
                    class: "textarea-input",
                    placeholder: "详细描述你想学习的内容、目标、当前基础等",
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => $setup.learnForm.description = $event),
                    maxlength: "500"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.learnForm.description]
                ]),
                vue.createElementVNode(
                  "view",
                  { class: "word-count" },
                  vue.toDisplayString($setup.learnForm.description.length) + "/500",
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode(_component_uni_section, {
              class: "mb-10",
              title: "价格设置",
              type: "line"
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "flex-row" }, [
                  vue.createElementVNode("text", { class: "input-title" }, [
                    vue.createTextVNode("每小时价格"),
                    vue.createElementVNode("text", { style: { "color": "red" } }, "(必填)")
                  ])
                ]),
                vue.createElementVNode("view", { class: "price-input-container" }, [
                  vue.withDirectives(vue.createElementVNode(
                    "input",
                    {
                      type: "number",
                      class: "price-input",
                      placeholder: "设置每小时学习价格",
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => $setup.learnForm.price = $event)
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vue.vModelText, $setup.learnForm.price]
                  ]),
                  vue.createElementVNode("view", { class: "price-unit" }, "技能币/小时")
                ]),
                vue.createElementVNode("view", { class: "form-hint" }, "合理的价格更容易获得匹配")
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createCommentVNode(" 底部操作按钮 "),
            vue.createElementVNode("view", { class: "bottom-actions" }, [
              vue.createElementVNode("button", {
                class: "btn btn-draft",
                onClick: $setup.saveLearnDraft
              }, "保存为草稿"),
              vue.createElementVNode("button", {
                class: "btn btn-publish",
                onClick: $setup.publishLearn
              }, "立即发布")
            ])
          ],
          512
          /* NEED_PATCH */
        ), [
          [vue.vShow, $setup.activeIndex === 1]
        ]),
        vue.createCommentVNode(" 草稿箱 "),
        vue.withDirectives(vue.createElementVNode(
          "view",
          null,
          [
            vue.createElementVNode("view", { class: "draft-header" }, [
              vue.createElementVNode("text", { class: "draft-title" }, "草稿列表"),
              vue.createElementVNode("text", {
                class: "clear-all",
                onClick: $setup.clearAllDrafts
              }, "清空草稿箱")
            ]),
            $setup.draftList.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "empty-drafts"
            }, [
              vue.createElementVNode("text", { class: "empty-text" }, "暂无草稿")
            ])) : (vue.openBlock(), vue.createElementBlock("view", {
              key: 1,
              class: "draft-list"
            }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($setup.draftList, (draft, index) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    key: index,
                    class: "draft-item",
                    onClick: ($event) => $setup.loadDraft(draft)
                  }, [
                    vue.createElementVNode("view", { class: "draft-info" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "draft-item-title" },
                        vue.toDisplayString(draft.courseName || "无标题"),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "draft-type" },
                        vue.toDisplayString($setup.getDraftTypeName(draft.type)) + " | " + vue.toDisplayString($setup.getCategoryName(draft.categoryId)),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "draft-desc" },
                        vue.toDisplayString(draft.description ? draft.description.slice(0, 50) + (draft.description.length > 50 ? "..." : "") : "无描述"),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "draft-time" },
                        vue.toDisplayString($setup.formatTime(draft.saveTime)),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "draft-actions" }, [
                      vue.createElementVNode("text", {
                        class: "delete-draft",
                        onClick: vue.withModifiers(($event) => $setup.deleteDraft(index), ["stop"])
                      }, "删除", 8, ["onClick"])
                    ])
                  ], 8, ["onClick"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]))
          ],
          512
          /* NEED_PATCH */
        ), [
          [vue.vShow, $setup.activeIndex === 2]
        ])
      ])
    ]);
  }
  const PagesReleaseRelease = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__scopeId", "data-v-5bdbf39a"], ["__file", "D:/vue/skilio-uni-app/pages/release/release.vue"]]);
  const _sfc_main$c = {
    __name: "ai",
    setup(__props, { expose: __expose }) {
      __expose();
      const messages = vue.ref([
        { content: "你好，我是AI助手，有什么可以帮助你的吗？", isUser: false }
      ]);
      const inputMessage = vue.ref("");
      const scrollTop = vue.ref(0);
      const userAvatar = vue.ref("/static/profile/user.png");
      const aiAvatar = vue.ref("/static/icons/aislogo.png");
      const messageInput = vue.ref(null);
      const inputFocus = vue.ref(true);
      const sendMessage2 = async () => {
        if (!inputMessage.value.trim())
          return;
        messages.value.push({
          content: inputMessage.value,
          isUser: true
        });
        const userQuestion = inputMessage.value;
        inputMessage.value = "";
        scrollToBottom();
        try {
          const response = await getAIMessage({
            userInput: userQuestion,
            model: "qwen-plus"
          });
          messages.value.push({
            content: response,
            isUser: false
          });
        } catch (error) {
          messages.value.push({
            content: "抱歉，我现在遇到了一些问题，请稍后再试。",
            isUser: false
          });
          formatAppLog("error", "at pages/ai/ai.vue:118", "AI API调用失败:", error);
        }
        scrollToBottom();
        focusOnInput();
      };
      const scrollToBottom = () => {
        vue.nextTick(() => {
          setTimeout(() => {
            const query = uni.createSelectorQuery();
            query.select("#chat-scroll").boundingClientRect();
            query.selectAll(".message-item").boundingClientRect();
            query.exec(function(res) {
              if (res && res[0] && res[1]) {
                const scrollViewHeight = res[0].height;
                const messagesHeight = res[1].reduce((total, item) => total + item.height, 0);
                scrollTop.value = messagesHeight > scrollViewHeight ? messagesHeight : 0;
              } else {
                scrollTop.value = 9999999;
              }
            });
          }, 100);
        });
      };
      const focusOnInput = () => {
        vue.nextTick(() => {
          inputFocus.value = false;
          setTimeout(() => {
            inputFocus.value = true;
          }, 100);
        });
      };
      const loadMoreMessages = () => {
        formatAppLog("log", "at pages/ai/ai.vue:163", "加载更多历史消息");
      };
      const handleImageError = (message) => {
        if (message.isUser) {
          userAvatar.value = "/static/profile/user.png";
        } else {
          aiAvatar.value = "/static/icons/aislogo.png";
        }
      };
      const keyboardHeight = vue.ref(0);
      uni.onKeyboardHeightChange((res) => {
        keyboardHeight.value = res.height;
      });
      vue.onMounted(() => {
        scrollToBottom();
        focusOnInput();
        uni.onAppShow(() => {
          focusOnInput();
        });
        uni.onAppHide(() => {
          inputFocus.value = false;
        });
      });
      const __returned__ = { messages, inputMessage, scrollTop, userAvatar, aiAvatar, messageInput, inputFocus, sendMessage: sendMessage2, scrollToBottom, focusOnInput, loadMoreMessages, handleImageError, keyboardHeight, ref: vue.ref, onMounted: vue.onMounted, nextTick: vue.nextTick, get getAIMessage() {
        return getAIMessage;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "ai-chat-container" }, [
      vue.createCommentVNode(" 顶部导航栏 "),
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, [
          vue.createElementVNode("text", { class: "skil" }, "学链"),
          vue.createElementVNode("text", { class: "io" }, "引擎"),
          vue.createElementVNode("text", { class: "assistant" }, " AI 助手")
        ])
      ]),
      vue.createCommentVNode(" 聊天消息区域 "),
      vue.createElementVNode("scroll-view", {
        class: "chat-messages",
        "scroll-y": "true",
        "scroll-top": $setup.scrollTop,
        "scroll-with-animation": true,
        onScrolltoupper: $setup.loadMoreMessages,
        "scroll-anchoring": true,
        id: "chat-scroll"
      }, [
        vue.createElementVNode("view", { class: "message-list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.messages, (message, index) => {
              return vue.openBlock(), vue.createElementBlock(
                "view",
                {
                  key: index,
                  class: vue.normalizeClass(["message-item", message.isUser ? "user-message" : "ai-message"])
                },
                [
                  vue.createElementVNode(
                    "view",
                    {
                      class: vue.normalizeClass(["avatar", message.isUser ? "user-avatar" : "ai-avatar"])
                    },
                    [
                      vue.createElementVNode("image", {
                        src: message.isUser ? $setup.userAvatar : $setup.aiAvatar,
                        onError: ($event) => $setup.handleImageError(message),
                        mode: "aspectFill",
                        "lazy-load": ""
                      }, null, 40, ["src", "onError"])
                    ],
                    2
                    /* CLASS */
                  ),
                  vue.createElementVNode("view", { class: "message-content" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "message-text" },
                      vue.toDisplayString(message.content),
                      1
                      /* TEXT */
                    )
                  ])
                ],
                2
                /* CLASS */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ], 40, ["scroll-top"]),
      vue.createCommentVNode(" 底部输入区域 "),
      vue.createElementVNode("view", { class: "input-area" }, [
        vue.withDirectives(vue.createElementVNode("input", {
          class: "message-input",
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.inputMessage = $event),
          placeholder: "请输入您的问题...",
          "confirm-type": "send",
          onConfirm: $setup.sendMessage,
          "cursor-spacing": "10",
          focus: $setup.inputFocus,
          ref: "messageInput"
        }, null, 40, ["focus"]), [
          [vue.vModelText, $setup.inputMessage]
        ]),
        vue.createElementVNode("button", {
          class: "send-button",
          onClick: $setup.sendMessage
        }, "发送")
      ])
    ]);
  }
  const PagesAiAi = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b], ["__file", "D:/vue/skilio-uni-app/pages/ai/ai.vue"]]);
  const baseUrl = "/leaderboard";
  const getCurrentValues = () => {
    return get(baseUrl + "/current/values");
  };
  const getTeachLeaderboard = (limit) => {
    return get(baseUrl + "/teach", { limit });
  };
  const getLearnLeaderboard = (limit) => {
    return get(baseUrl + "/learn", { limit });
  };
  const getSkillLeaderboard = (limit) => {
    return get(baseUrl + "/skill", { limit });
  };
  const getGlobalLeaderboard = (limit) => {
    return get(baseUrl + "/global", { limit });
  };
  const getCurrentUserRanking = () => {
    return get(baseUrl + "/current");
  };
  const _sfc_main$b = {
    __name: "leaderboard",
    setup(__props, { expose: __expose }) {
      __expose();
      const activeTab = vue.ref("teaching");
      const balance = vue.ref(0);
      const loading = vue.ref(false);
      const teachingLeaderboard = vue.ref([]);
      const learningLeaderboard = vue.ref([]);
      const skillsLeaderboard = vue.ref([]);
      const coinsLeaderboard = vue.ref([]);
      const currentUserId = vue.ref(null);
      const switchTab = (tab) => {
        activeTab.value = tab;
        if (tab === "teaching" && teachingLeaderboard.value.length === 0) {
          loadTeachingLeaderboard();
        } else if (tab === "learning" && learningLeaderboard.value.length === 0) {
          loadLearningLeaderboard();
        } else if (tab === "skills" && skillsLeaderboard.value.length === 0) {
          loadSkillsLeaderboard();
        } else if (tab === "coins" && coinsLeaderboard.value.length === 0) {
          loadCoinsLeaderboard();
        }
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
      const loadTeachingLeaderboard = async () => {
        loading.value = true;
        try {
          const res = await getTeachLeaderboard(20);
          if (res && res.code === 1 && res.data) {
            formatAppLog("log", "at pages/leaderboard/leaderboard.vue:185", res.data);
            teachingLeaderboard.value = res.data.map((item) => ({
              avatar: item.avatar || "https://randomuser.me/api/portraits/men/32.jpg",
              name: item.name,
              level: `教授课程: ${item.teachCount}`,
              score: item.teachCount,
              isMe: item.userId === currentUserId.value,
              rank: item.rank
            }));
          }
        } catch (error) {
          uni.showToast({
            title: "加载教学排行榜失败",
            icon: "none"
          });
        } finally {
          loading.value = false;
        }
      };
      const loadLearningLeaderboard = async () => {
        loading.value = true;
        try {
          const res = await getLearnLeaderboard(20);
          if (res && res.code === 1 && res.data) {
            learningLeaderboard.value = res.data.map((item) => ({
              avatar: item.avatar || "https://randomuser.me/api/portraits/men/32.jpg",
              name: item.name,
              level: `学习课程: ${item.learnCount}`,
              score: item.learnCount,
              isMe: item.userId === currentUserId.value,
              rank: item.rank
            }));
          }
        } catch (error) {
          uni.showToast({
            title: "加载学习排行榜失败",
            icon: "none"
          });
        } finally {
          loading.value = false;
        }
      };
      const loadSkillsLeaderboard = async () => {
        loading.value = true;
        try {
          const res = await getSkillLeaderboard(20);
          if (res && res.code === 1 && res.data) {
            skillsLeaderboard.value = res.data.map((item) => ({
              avatar: item.avatar || "https://randomuser.me/api/portraits/men/32.jpg",
              name: item.name,
              level: `认证技能: ${item.skillCount}`,
              score: item.skillCount,
              isMe: item.userId === currentUserId.value,
              rank: item.rank
            }));
          }
        } catch (error) {
          uni.showToast({
            title: "加载技能数排行榜失败",
            icon: "none"
          });
        } finally {
          loading.value = false;
        }
      };
      const loadCoinsLeaderboard = async () => {
        loading.value = true;
        try {
          const res = await getGlobalLeaderboard(20);
          if (res && res.code === 1 && res.data) {
            coinsLeaderboard.value = res.data.map((item) => ({
              avatar: item.avatar || "https://randomuser.me/api/portraits/men/32.jpg",
              name: item.name,
              level: `技能币: ${item.skillcoinBalance}`,
              score: item.skillcoinBalance,
              isMe: item.userId === currentUserId.value,
              rank: item.rank
            }));
          }
        } catch (error) {
          uni.showToast({
            title: "加载技能币排行榜失败",
            icon: "none"
          });
        } finally {
          loading.value = false;
        }
      };
      const loadCurrentUserInfo = async () => {
        try {
          const res = await getCurrentUserRanking();
          if (res && res.code === 1 && res.data) {
            currentUserId.value = res.data.userId;
          }
          const valuesRes = await getCurrentValues();
          if (valuesRes && valuesRes.code === 1 && valuesRes.data) {
            balance.value = valuesRes.data.skillcoinBalance || 0;
          }
        } catch (error) {
        }
      };
      vue.onMounted(async () => {
        await loadCurrentUserInfo();
        loadTeachingLeaderboard();
      });
      const __returned__ = { activeTab, balance, loading, teachingLeaderboard, learningLeaderboard, skillsLeaderboard, coinsLeaderboard, currentUserId, switchTab, getRankClass, loadTeachingLeaderboard, loadLearningLeaderboard, loadSkillsLeaderboard, loadCoinsLeaderboard, loadCurrentUserInfo, ref: vue.ref, onMounted: vue.onMounted, get getTeachLeaderboard() {
        return getTeachLeaderboard;
      }, get getLearnLeaderboard() {
        return getLearnLeaderboard;
      }, get getSkillLeaderboard() {
        return getSkillLeaderboard;
      }, get getGlobalLeaderboard() {
        return getGlobalLeaderboard;
      }, get getCurrentUserRanking() {
        return getCurrentUserRanking;
      }, get getCurrentValues() {
        return getCurrentValues;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 主要内容区 "),
      vue.createElementVNode("view", { class: "main-content" }, [
        vue.createCommentVNode(" 页面标题 "),
        vue.createElementVNode("view", { class: "page-title" }, [
          vue.createElementVNode("text", { class: "title" }, "技能排行榜"),
          vue.createElementVNode("text", { class: "subtitle" }, "展示平台上最优秀的教师和学习者")
        ]),
        vue.createCommentVNode(" 排行榜切换 "),
        vue.createElementVNode("view", { class: "leaderboard-tabs" }, [
          vue.createElementVNode("scroll-view", {
            "scroll-x": "true",
            class: "tabs-scroll-view",
            "show-scrollbar": "false"
          }, [
            vue.createElementVNode(
              "view",
              {
                class: vue.normalizeClass(["leaderboard-tab", { active: $setup.activeTab === "teaching" }]),
                onClick: _cache[0] || (_cache[0] = ($event) => $setup.switchTab("teaching"))
              },
              "教学排行",
              2
              /* CLASS */
            ),
            vue.createElementVNode(
              "view",
              {
                class: vue.normalizeClass(["leaderboard-tab", { active: $setup.activeTab === "learning" }]),
                onClick: _cache[1] || (_cache[1] = ($event) => $setup.switchTab("learning"))
              },
              "学习排行",
              2
              /* CLASS */
            ),
            vue.createElementVNode(
              "view",
              {
                class: vue.normalizeClass(["leaderboard-tab", { active: $setup.activeTab === "skills" }]),
                onClick: _cache[2] || (_cache[2] = ($event) => $setup.switchTab("skills"))
              },
              "技能数排行",
              2
              /* CLASS */
            ),
            vue.createElementVNode(
              "view",
              {
                class: vue.normalizeClass(["leaderboard-tab", { active: $setup.activeTab === "coins" }]),
                onClick: _cache[3] || (_cache[3] = ($event) => $setup.switchTab("coins"))
              },
              "技能币排行",
              2
              /* CLASS */
            )
          ])
        ]),
        vue.createCommentVNode(" 排行榜内容 "),
        vue.createElementVNode("view", { class: "leaderboard-content" }, [
          vue.createCommentVNode(" 教学排行榜 "),
          $setup.activeTab === "teaching" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "leaderboard-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.teachingLeaderboard, (item, index) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: index,
                    class: vue.normalizeClass(["leaderboard-item", { "my-rank": item.isMe }])
                  },
                  [
                    vue.createElementVNode(
                      "view",
                      {
                        class: vue.normalizeClass(["rank", $setup.getRankClass(index + 1)])
                      },
                      vue.toDisplayString(index + 1),
                      3
                      /* TEXT, CLASS */
                    ),
                    vue.createElementVNode("view", { class: "user-info" }, [
                      vue.createElementVNode("view", { class: "user-avatar" }, [
                        vue.createElementVNode("image", {
                          src: item.avatar,
                          alt: "用户头像"
                        }, null, 8, ["src"])
                      ]),
                      vue.createElementVNode("view", { class: "user-detail" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "user-name" },
                          vue.toDisplayString(item.name),
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode(
                          "text",
                          { class: "user-level" },
                          "教学等级：" + vue.toDisplayString(item.level),
                          1
                          /* TEXT */
                        )
                      ])
                    ]),
                    vue.createElementVNode(
                      "view",
                      { class: "score" },
                      vue.toDisplayString(item.score) + " 课时",
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 学习排行榜 "),
          $setup.activeTab === "learning" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "leaderboard-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.learningLeaderboard, (item, index) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: index,
                    class: vue.normalizeClass(["leaderboard-item", { "my-rank": item.isMe }])
                  },
                  [
                    vue.createElementVNode(
                      "view",
                      {
                        class: vue.normalizeClass(["rank", $setup.getRankClass(index + 1)])
                      },
                      vue.toDisplayString(index + 1),
                      3
                      /* TEXT, CLASS */
                    ),
                    vue.createElementVNode("view", { class: "user-info" }, [
                      vue.createElementVNode("view", { class: "user-avatar" }, [
                        vue.createElementVNode("image", {
                          src: item.avatar,
                          alt: "用户头像"
                        }, null, 8, ["src"])
                      ]),
                      vue.createElementVNode("view", { class: "user-detail" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "user-name" },
                          vue.toDisplayString(item.name),
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode(
                          "text",
                          { class: "user-level" },
                          "学习等级：" + vue.toDisplayString(item.level),
                          1
                          /* TEXT */
                        )
                      ])
                    ]),
                    vue.createElementVNode(
                      "view",
                      { class: "score" },
                      vue.toDisplayString(item.score) + " 课时",
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 评分排行榜 "),
          $setup.activeTab === "rating" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 2,
            class: "leaderboard-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList(_ctx.ratingLeaderboard, (item, index) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: index,
                    class: vue.normalizeClass(["leaderboard-item", { "my-rank": item.isMe }])
                  },
                  [
                    vue.createElementVNode(
                      "view",
                      {
                        class: vue.normalizeClass(["rank", $setup.getRankClass(index + 1)])
                      },
                      vue.toDisplayString(index + 1),
                      3
                      /* TEXT, CLASS */
                    ),
                    vue.createElementVNode("view", { class: "user-info" }, [
                      vue.createElementVNode("view", { class: "user-avatar" }, [
                        vue.createElementVNode("image", {
                          src: item.avatar,
                          alt: "用户头像"
                        }, null, 8, ["src"])
                      ]),
                      vue.createElementVNode("view", { class: "user-detail" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "user-name" },
                          vue.toDisplayString(item.name),
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode(
                          "text",
                          { class: "user-level" },
                          "平均评分：" + vue.toDisplayString(item.level),
                          1
                          /* TEXT */
                        )
                      ])
                    ]),
                    vue.createElementVNode(
                      "view",
                      { class: "score" },
                      vue.toDisplayString(item.score) + " 分",
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 技能数排行榜 "),
          $setup.activeTab === "skills" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 3,
            class: "leaderboard-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.skillsLeaderboard, (item, index) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: index,
                    class: vue.normalizeClass(["leaderboard-item", { "my-rank": item.isMe }])
                  },
                  [
                    vue.createElementVNode(
                      "view",
                      {
                        class: vue.normalizeClass(["rank", $setup.getRankClass(index + 1)])
                      },
                      vue.toDisplayString(index + 1),
                      3
                      /* TEXT, CLASS */
                    ),
                    vue.createElementVNode("view", { class: "user-info" }, [
                      vue.createElementVNode("view", { class: "user-avatar" }, [
                        vue.createElementVNode("image", {
                          src: item.avatar,
                          alt: "用户头像"
                        }, null, 8, ["src"])
                      ]),
                      vue.createElementVNode("view", { class: "user-detail" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "user-name" },
                          vue.toDisplayString(item.name),
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode(
                          "text",
                          { class: "user-level" },
                          vue.toDisplayString(item.level),
                          1
                          /* TEXT */
                        )
                      ])
                    ]),
                    vue.createElementVNode(
                      "view",
                      { class: "score" },
                      vue.toDisplayString(item.score) + " 技能",
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 技能币排行榜 "),
          $setup.activeTab === "coins" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 4,
            class: "leaderboard-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.coinsLeaderboard, (item, index) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: index,
                    class: vue.normalizeClass(["leaderboard-item", { "my-rank": item.isMe }])
                  },
                  [
                    vue.createElementVNode(
                      "view",
                      {
                        class: vue.normalizeClass(["rank", $setup.getRankClass(index + 1)])
                      },
                      vue.toDisplayString(index + 1),
                      3
                      /* TEXT, CLASS */
                    ),
                    vue.createElementVNode("view", { class: "user-info" }, [
                      vue.createElementVNode("view", { class: "user-avatar" }, [
                        vue.createElementVNode("image", {
                          src: item.avatar,
                          alt: "用户头像"
                        }, null, 8, ["src"])
                      ]),
                      vue.createElementVNode("view", { class: "user-detail" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "user-name" },
                          vue.toDisplayString(item.name),
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode(
                          "text",
                          { class: "user-level" },
                          vue.toDisplayString(item.level),
                          1
                          /* TEXT */
                        )
                      ])
                    ]),
                    vue.createElementVNode(
                      "view",
                      { class: "score" },
                      vue.toDisplayString(item.score) + " 币",
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])) : vue.createCommentVNode("v-if", true)
        ])
      ])
    ]);
  }
  const PagesLeaderboardLeaderboard = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a], ["__file", "D:/vue/skilio-uni-app/pages/leaderboard/leaderboard.vue"]]);
  const _imports_0$1 = "/static/profile/user.png";
  const _sfc_main$a = {
    __name: "item",
    setup(__props, { expose: __expose }) {
      __expose();
      const skillDetail = vue.ref({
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
      const courseUser = vue.ref({
        userId: null,
        userName: "",
        avatarUrl: "",
        courseType: 1,
        // 默认为教授课程
        teachCount: 0,
        learnCount: 0
      });
      const loadUserInfo = async (courseId) => {
        if (!courseId || isNaN(Number(courseId))) {
          formatAppLog("log", "at pages/item/item.vue:203", "无效的课程ID，无法获取用户信息");
          return;
        }
        try {
          const res = await getUserByCourseId(courseId);
          formatAppLog("log", "at pages/item/item.vue:209", "获取用户信息成功:", res);
          if (res && res.code === 1 && res.data) {
            courseUser.value = res.data;
            if (courseUser.value.avatarUrl && courseUser.value.avatarUrl !== "undefined") {
              skillDetail.value.userImage = courseUser.value.avatarUrl;
            }
            if (courseUser.value.userName && courseUser.value.userName !== "undefined") {
              skillDetail.value.userName = courseUser.value.userName;
            }
            formatAppLog("log", "at pages/item/item.vue:223", "更新后的用户信息:", {
              image: skillDetail.value.userImage,
              name: skillDetail.value.userName
            });
          } else {
            formatAppLog("error", "at pages/item/item.vue:228", "获取用户信息API返回错误", res);
          }
        } catch (error) {
          formatAppLog("error", "at pages/item/item.vue:231", "获取用户信息失败:", error);
        }
      };
      const selectedTimeSlot = vue.ref(0);
      const tags = vue.ref([]);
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
      function getDefaultImage() {
        const type = skillDetail.value.type;
        const category = skillDetail.value.categoryName || "";
        const title = skillDetail.value.title || "";
        const defaultImages = {
          teach: {
            "编程开发": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "设计与创意": "https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "语言学习": "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "音乐艺术": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "摄影摄像": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "运动健身": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "数据分析": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "default": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
          },
          learn: {
            "编程开发": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "设计与创意": "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "语言学习": "https://images.unsplash.com/photo-1512813498716-3e640fed3f39?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "音乐艺术": "https://images.unsplash.com/photo-1507838153414-b4b713384a76?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "摄影摄像": "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "运动健身": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "数据分析": "https://images.unsplash.com/photo-1543286386-713bdd548da4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "default": "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
          }
        };
        if (category) {
          for (const key in defaultImages[type]) {
            if (category.includes(key) || key.includes(category)) {
              return defaultImages[type][key];
            }
          }
        }
        if (title) {
          for (const key in defaultImages[type]) {
            if (title.includes(key) || key.includes(title)) {
              return defaultImages[type][key];
            }
          }
        }
        return defaultImages[type].default;
      }
      const relatedSkills = vue.ref([]);
      const loadRelatedSkills = async (categoryId, currentSkillId) => {
        if (!categoryId) {
          formatAppLog("log", "at pages/item/item.vue:352", "分类ID无效，无法加载相关技能");
          return;
        }
        try {
          const res = await getCoursesByCategoryId(categoryId);
          formatAppLog("log", "at pages/item/item.vue:357", "获取相关技能成功:", res);
          if (res && res.code === 1 && res.data) {
            relatedSkills.value = res.data.filter((skill) => skill.id !== currentSkillId).map((skill) => ({
              id: skill.id,
              image: skill.imageUrl || getDefaultImage(),
              // 使用默认图片
              title: skill.courseName,
              type: skill.type === 1 ? "teach" : "learn",
              typeText: skill.type === 1 ? "我能教" : "想学习",
              userImage: skill.avatarUrl || "/static/profile/user.png",
              // 使用默认头像
              userName: skill.userName || "用户",
              price: skill.skillcoinPrice,
              categoryName: skill.categoryName,
              categoryId: skill.categoryId
              // 添加 categoryId
              // 可以在这里添加其他需要的字段，例如 description
            }));
          } else {
            formatAppLog("error", "at pages/item/item.vue:375", "获取相关技能API返回错误或无数据", res);
            relatedSkills.value = [];
          }
        } catch (error) {
          formatAppLog("error", "at pages/item/item.vue:379", "获取相关技能失败:", error);
          relatedSkills.value = [];
        }
      };
      const assessmentResult = vue.ref(null);
      const isAssessing = vue.ref(false);
      const assessmentError = vue.ref(null);
      const handleAssessCourse = async () => {
        if (!skillDetail.value || !skillDetail.value.id) {
          assessmentError.value = "无法获取课程ID";
          return;
        }
        isAssessing.value = true;
        assessmentResult.value = null;
        assessmentError.value = null;
        try {
          const res = await assessCourse(skillDetail.value.id);
          formatAppLog("log", "at pages/item/item.vue:402", "课程评估结果:", res);
          if (res && res.code === 1 && res.data) {
            assessmentResult.value = res.data;
          } else {
            assessmentError.value = res.msg || "获取评估结果失败";
          }
        } catch (error) {
          formatAppLog("error", "at pages/item/item.vue:409", "课程评估请求失败:", error);
          assessmentError.value = error.message || "请求评估时发生错误";
        } finally {
          isAssessing.value = false;
        }
      };
      onLoad((options) => {
        formatAppLog("log", "at pages/item/item.vue:418", "Item页面接收到的参数:", options);
        if (options) {
          const imageUrl = options.imageUrl || options.image || "";
          const defaultImage = options.type === "teach" ? "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" : "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60";
          const userImage = options.userImage || options.avatar || "https://randomuser.me/api/portraits/men/45.jpg";
          const userName = options.userName || options.name || (options.type === "teach" ? "专业讲师" : "学习爱好者");
          skillDetail.value = {
            id: options.id || "1",
            image: decodeURIComponent(imageUrl) || defaultImage,
            title: decodeURIComponent(options.title || "未知技能"),
            description: decodeURIComponent(options.description || ""),
            type: options.type || "teach",
            typeText: options.type === "learn" ? "想学习" : "我能教",
            userImage: decodeURIComponent(userImage),
            userName: decodeURIComponent(userName),
            price: parseInt(options.price || 20),
            categoryId: options.categoryId,
            categoryName: decodeURIComponent(options.categoryName || "")
          };
          if (skillDetail.value.image === "undefined") {
            skillDetail.value.image = defaultImage;
          }
          if (skillDetail.value.userImage === "undefined") {
            skillDetail.value.userImage = "https://randomuser.me/api/portraits/men/45.jpg";
          }
          if (skillDetail.value.userName === "undefined") {
            skillDetail.value.userName = options.type === "teach" ? "专业讲师" : "学习爱好者";
          }
          if (!skillDetail.value.description || skillDetail.value.description === "undefined") {
            skillDetail.value.description = skillDetail.value.type === "teach" ? `提供专业的${skillDetail.value.title}教学，适合零基础或有一定基础的学习者。` : `希望学习${skillDetail.value.title}相关技能，寻找有经验的老师指导。`;
          }
          if (skillDetail.value.categoryName && skillDetail.value.categoryName !== "undefined") {
            tags.value = [skillDetail.value.categoryName, ...generateTags(skillDetail.value.title).slice(0, 4)];
          } else {
            tags.value = generateTags(skillDetail.value.title);
          }
          if (skillDetail.value.type === "learn") {
            relatedSkills.value = relatedSkills.value.map((skill) => ({
              ...skill,
              type: Math.random() > 0.7 ? "learn" : "teach",
              typeText: Math.random() > 0.7 ? "想学习" : "我能教"
            }));
          }
          if (skillDetail.value.id && !isNaN(Number(skillDetail.value.id))) {
            formatAppLog("log", "at pages/item/item.vue:483", "尝试加载课程ID对应的用户信息:", skillDetail.value.id);
            loadUserInfo(skillDetail.value.id);
          } else {
            formatAppLog("log", "at pages/item/item.vue:486", "无法加载用户信息: 课程ID无效", skillDetail.value.id);
          }
          if (skillDetail.value.categoryId && skillDetail.value.id) {
            formatAppLog("log", "at pages/item/item.vue:491", "尝试加载相关技能，分类ID:", skillDetail.value.categoryId);
            loadRelatedSkills(skillDetail.value.categoryId, skillDetail.value.id);
          } else {
            formatAppLog("log", "at pages/item/item.vue:494", "无法加载相关技能: 分类ID或课程ID无效", skillDetail.value.categoryId, skillDetail.value.id);
          }
        }
      });
      function goBack() {
        uni.navigateBack();
      }
      function confirmBooking() {
        selectedTimeSlot.value = 0;
        const title = skillDetail.value.type === "teach" ? "确认预约" : "确认收益";
        const content = skillDetail.value.type === "teach" ? `您确定要预约${skillDetail.value.title}课程吗？将消费${skillDetail.value.price}技能币。` : `您确定要收到来自${skillDetail.value.title}的预约吗？将获得${skillDetail.value.price}技能币收益。`;
        uni.showModal({
          title,
          content,
          success: (res) => {
            if (res.confirm) {
              uni.showToast({
                title: skillDetail.value.type === "teach" ? "预约成功！" : "确认成功！",
                icon: "success"
              });
              const params = {
                id: skillDetail.value.id,
                title: encodeURIComponent(skillDetail.value.title),
                userImage: encodeURIComponent(skillDetail.value.userImage),
                userName: encodeURIComponent(skillDetail.value.userName),
                price: skillDetail.value.price,
                type: skillDetail.value.type,
                categoryName: encodeURIComponent(skillDetail.value.categoryName || ""),
                userId: courseUser.value.userId || "",
                teachCount: courseUser.value.teachCount || 0,
                learnCount: courseUser.value.learnCount || 0
              };
              const queryString = Object.entries(params).filter(([_2, value]) => value !== void 0 && value !== "undefined").map(([key, value]) => `${key}=${value}`).join("&");
              uni.navigateTo({
                url: `/pages/booking_transaction/booking_transaction?${queryString}`
              });
            }
          }
        });
      }
      function goToSkillDetail(skill) {
        const params = {
          id: skill.id || "",
          image: encodeURIComponent(skill.image || ""),
          title: encodeURIComponent(skill.title || ""),
          type: skill.type || "teach",
          userImage: encodeURIComponent(skill.userImage || ""),
          userName: encodeURIComponent(skill.userName || ""),
          price: skill.price || 20,
          description: encodeURIComponent(skill.description || ""),
          categoryName: encodeURIComponent(skill.categoryName || ""),
          categoryId: skill.categoryId
          // 添加 categoryId
        };
        const queryString = Object.entries(params).filter(([_2, value]) => value !== void 0 && value !== "undefined").map(([key, value]) => `${key}=${value}`).join("&");
        uni.navigateTo({
          url: `/pages/item/item?${queryString}`
        });
      }
      const __returned__ = { skillDetail, courseUser, loadUserInfo, selectedTimeSlot, tags, generateTags, getFieldByTitle, getDefaultImage, relatedSkills, loadRelatedSkills, assessmentResult, isAssessing, assessmentError, handleAssessCourse, goBack, confirmBooking, goToSkillDetail, ref: vue.ref, computed: vue.computed, onMounted: vue.onMounted, get onLoad() {
        return onLoad;
      }, get getUserByCourseId() {
        return getUserByCourseId;
      }, get getCoursesByCategoryId() {
        return getCoursesByCategoryId;
      }, get assessCourse() {
        return assessCourse;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 主要内容区 "),
      vue.createElementVNode("view", { class: "main-content" }, [
        vue.createCommentVNode(" 技能详情卡片 "),
        vue.createElementVNode("view", { class: "skill-detail-card" }, [
          vue.createCommentVNode(" 技能图片 "),
          vue.createElementVNode("view", { class: "skill-image" }, [
            $setup.skillDetail.image && $setup.skillDetail.image !== "undefined" ? (vue.openBlock(), vue.createElementBlock("image", {
              key: 0,
              src: $setup.skillDetail.image,
              mode: "aspectFill"
            }, null, 8, ["src"])) : (vue.openBlock(), vue.createElementBlock("image", {
              key: 1,
              src: $setup.getDefaultImage(),
              mode: "aspectFill"
            }, null, 8, ["src"])),
            vue.createElementVNode(
              "view",
              {
                class: vue.normalizeClass(["skill-type-badge", $setup.skillDetail.type === "teach" ? "teach-badge" : "learn-badge"])
              },
              vue.toDisplayString($setup.skillDetail.typeText),
              3
              /* TEXT, CLASS */
            ),
            $setup.skillDetail.categoryName && $setup.skillDetail.categoryName !== "undefined" ? (vue.openBlock(), vue.createElementBlock(
              "view",
              {
                key: 2,
                class: "skill-category-badge"
              },
              vue.toDisplayString($setup.skillDetail.categoryName),
              1
              /* TEXT */
            )) : vue.createCommentVNode("v-if", true)
          ]),
          vue.createCommentVNode(" 基本信息区 "),
          vue.createElementVNode("view", { class: "skill-info" }, [
            vue.createElementVNode(
              "text",
              { class: "skill-title" },
              vue.toDisplayString($setup.skillDetail.title),
              1
              /* TEXT */
            ),
            vue.createElementVNode("view", { class: "skill-meta" }),
            vue.createElementVNode("view", { class: "skill-price" }, [
              vue.createTextVNode(
                vue.toDisplayString($setup.skillDetail.price) + " ",
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "price-unit" }, "技能币")
            ])
          ]),
          vue.createCommentVNode(" 技能详细描述 "),
          vue.createElementVNode("view", { class: "skill-description" }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "📝"),
              vue.createElementVNode("text", null, "技能描述")
            ]),
            vue.createElementVNode("view", { class: "description-text" }, [
              $setup.skillDetail.type === "teach" && $setup.skillDetail.description !== "无" ? (vue.openBlock(), vue.createElementBlock(
                "text",
                { key: 0 },
                vue.toDisplayString($setup.skillDetail.description),
                1
                /* TEXT */
              )) : $setup.skillDetail.type === "teach" ? (vue.openBlock(), vue.createElementBlock(
                "text",
                { key: 1 },
                " 欢迎来到" + vue.toDisplayString($setup.skillDetail.title) + "课程！这门课程专为零基础或者有一些基础的学习者设计，将从基础概念开始，带你一步步掌握核心知识点和实战技能。 课程内容包括但不限于： - 基础概念和安装配置 - 实用技巧和方法 - 实战项目：从设计到完成的全流程 通过这门课程，你将能够独立应用所学技能，并且具备继续深入学习的能力。适合想要进入该领域或者提升技能的学习者。 ",
                1
                /* TEXT */
              )) : $setup.skillDetail.type === "learn" && $setup.skillDetail.description !== "无" ? (vue.openBlock(), vue.createElementBlock(
                "text",
                { key: 2 },
                vue.toDisplayString($setup.skillDetail.description),
                1
                /* TEXT */
              )) : (vue.openBlock(), vue.createElementBlock(
                "text",
                { key: 3 },
                " 我希望能学习" + vue.toDisplayString($setup.skillDetail.title) + "的相关技能，从基础开始系统地学习。希望能找到有经验的老师指导，帮助我更快地掌握这项技能。 我期望学习的内容包括： - 基础知识和入门技巧 - 进阶方法和实用技能 - 实际应用和案例分析 希望通过学习，能够独立应用这项技能，并为今后的学习或工作打下良好基础。 ",
                1
                /* TEXT */
              ))
            ]),
            $setup.skillDetail.categoryName && $setup.skillDetail.categoryName !== "undefined" ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "section-title"
            }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "🔖"),
              vue.createElementVNode("text", null, "技能分类")
            ])) : vue.createCommentVNode("v-if", true),
            $setup.skillDetail.categoryName && $setup.skillDetail.categoryName !== "undefined" ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 1,
              class: "description-text"
            }, [
              vue.createElementVNode("text", null, [
                vue.createTextVNode(
                  " 本" + vue.toDisplayString($setup.skillDetail.type === "teach" ? "教学" : "学习") + "内容属于 ",
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "category-highlight" },
                  vue.toDisplayString($setup.skillDetail.categoryName),
                  1
                  /* TEXT */
                ),
                vue.createTextVNode(" 分类，是该领域内非常实用且受欢迎的技能。 ")
              ])
            ])) : vue.createCommentVNode("v-if", true)
          ]),
          vue.createCommentVNode(" 课程智能评估 "),
          $setup.skillDetail.type === "teach" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "assessment-section"
          }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "🤖"),
              vue.createElementVNode("text", null, "课程智能评估")
            ]),
            vue.createElementVNode("button", {
              class: "assessment-button",
              onClick: $setup.handleAssessCourse,
              disabled: $setup.isAssessing,
              loading: $setup.isAssessing
            }, vue.toDisplayString($setup.isAssessing ? "正在评估中..." : "获取评估报告"), 9, ["disabled", "loading"]),
            $setup.assessmentError ? (vue.openBlock(), vue.createElementBlock(
              "view",
              {
                key: 0,
                class: "assessment-error"
              },
              " 评估失败: " + vue.toDisplayString($setup.assessmentError),
              1
              /* TEXT */
            )) : vue.createCommentVNode("v-if", true),
            $setup.assessmentResult ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 1,
              class: "assessment-result"
            }, [
              vue.createElementVNode("text", { class: "result-title" }, "评估结果："),
              vue.createElementVNode(
                "text",
                null,
                vue.toDisplayString($setup.assessmentResult),
                1
                /* TEXT */
              )
            ])) : vue.createCommentVNode("v-if", true)
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 教师信息或学习者信息 "),
          vue.createElementVNode("view", { class: "user-info-section" }, [
            vue.createElementVNode("view", { class: "user-avatar" }, [
              $setup.skillDetail.userImage && $setup.skillDetail.userImage !== "undefined" ? (vue.openBlock(), vue.createElementBlock("image", {
                key: 0,
                src: $setup.skillDetail.userImage,
                mode: "aspectFill"
              }, null, 8, ["src"])) : (vue.openBlock(), vue.createElementBlock("image", {
                key: 1,
                src: _imports_0$1,
                mode: "aspectFill"
              }))
            ]),
            vue.createElementVNode("view", { class: "user-details" }, [
              vue.createElementVNode(
                "text",
                { class: "user-name" },
                vue.toDisplayString($setup.skillDetail.userName || "用户"),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "user-bio" }, [
                vue.createTextVNode(
                  vue.toDisplayString($setup.skillDetail.type === "teach" ? $setup.getFieldByTitle($setup.skillDetail.title) + " 专家" : "学习爱好者") + " ",
                  1
                  /* TEXT */
                ),
                $setup.courseUser.userId ? (vue.openBlock(), vue.createElementBlock(
                  "text",
                  { key: 0 },
                  "| ID: " + vue.toDisplayString($setup.courseUser.userId),
                  1
                  /* TEXT */
                )) : vue.createCommentVNode("v-if", true)
              ]),
              $setup.courseUser.userId ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "user-stats"
              }, [
                vue.createElementVNode("view", { class: "stat-item" }, [
                  vue.createTextVNode("教授课程："),
                  vue.createElementVNode(
                    "text",
                    { class: "stat-value" },
                    vue.toDisplayString($setup.courseUser.teachCount || 0),
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode("view", { class: "stat-item" }, [
                  vue.createTextVNode("学习课程："),
                  vue.createElementVNode(
                    "text",
                    { class: "stat-value" },
                    vue.toDisplayString($setup.courseUser.learnCount || 0),
                    1
                    /* TEXT */
                  )
                ])
              ])) : $setup.skillDetail.type === "teach" ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "user-stats"
              }, [
                vue.createElementVNode("view", { class: "stat-item" }, [
                  vue.createTextVNode("教授时长："),
                  vue.createElementVNode(
                    "text",
                    { class: "stat-value" },
                    vue.toDisplayString(Math.floor(Math.random() * 50 + 10)) + "小时",
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode("view", { class: "stat-item" }, [
                  vue.createTextVNode("学生数："),
                  vue.createElementVNode(
                    "text",
                    { class: "stat-value" },
                    vue.toDisplayString(Math.floor(Math.random() * 20 + 5)) + "人",
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode("view", { class: "stat-item" }, [
                  vue.createTextVNode("平均评分："),
                  vue.createElementVNode(
                    "text",
                    { class: "stat-value" },
                    vue.toDisplayString((4.5 + Math.random() * 0.5).toFixed(1)),
                    1
                    /* TEXT */
                  )
                ])
              ])) : vue.createCommentVNode("v-if", true)
            ])
          ]),
          vue.createCommentVNode(" 预约部分 "),
          vue.createElementVNode("view", { class: "booking-section" }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "🕒"),
              vue.createElementVNode("text", null, "课程预约")
            ]),
            vue.createElementVNode("view", { class: "booking-description" }, [
              vue.createElementVNode("text", null, "您可以直接点击下方按钮预约该课程，预约后交流具体时间。")
            ])
          ])
        ]),
        vue.createCommentVNode(" 相关技能推荐 "),
        vue.createElementVNode("view", { class: "related-skills" }, [
          vue.createElementVNode("view", { class: "section-header" }, [
            vue.createElementVNode("text", { class: "section-title-text" }, "相关技能推荐")
          ]),
          vue.createElementVNode("scroll-view", {
            "scroll-x": "",
            class: "related-skills-scroll"
          }, [
            vue.createElementVNode("view", { class: "related-skill-cards" }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($setup.relatedSkills, (skill, index) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    class: "related-skill-card",
                    key: index,
                    onClick: ($event) => $setup.goToSkillDetail(skill)
                  }, [
                    vue.createElementVNode("view", { class: "related-card-image" }, [
                      vue.createElementVNode("image", {
                        src: skill.image,
                        mode: "aspectFill"
                      }, null, 8, ["src"])
                    ]),
                    vue.createElementVNode("view", { class: "related-card-content" }, [
                      vue.createElementVNode(
                        "text",
                        {
                          class: vue.normalizeClass(["related-card-type", skill.type === "teach" ? "type-teach" : "type-learn"])
                        },
                        vue.toDisplayString(skill.typeText),
                        3
                        /* TEXT, CLASS */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "related-card-title" },
                        vue.toDisplayString(skill.title),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("view", { class: "related-card-footer" }, [
                        vue.createElementVNode("view", { class: "related-user-info" }, [
                          vue.createElementVNode("image", {
                            src: skill.userImage,
                            mode: "aspectFill"
                          }, null, 8, ["src"]),
                          vue.createElementVNode(
                            "text",
                            null,
                            vue.toDisplayString(skill.userName),
                            1
                            /* TEXT */
                          )
                        ]),
                        vue.createElementVNode(
                          "text",
                          { class: "related-skill-price" },
                          vue.toDisplayString(skill.price) + "币/小时",
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ], 8, ["onClick"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ])
        ])
      ]),
      vue.createCommentVNode(" 底部预约按钮 "),
      vue.createElementVNode("view", { class: "bottom-booking" }, [
        vue.createElementVNode(
          "button",
          {
            class: "booking-button",
            onClick: $setup.confirmBooking
          },
          vue.toDisplayString($setup.skillDetail.type === "teach" ? "确认预约" : "去收益") + " (" + vue.toDisplayString($setup.skillDetail.type === "teach" ? "消费" : "收益") + vue.toDisplayString($setup.skillDetail.price) + "技能币) ",
          1
          /* TEXT */
        )
      ])
    ]);
  }
  const PagesItemItem = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__file", "D:/vue/skilio-uni-app/pages/item/item.vue"]]);
  const baseURL = "/wxUser/achievement";
  const getAllAchievements = () => {
    return get(baseURL + "/list");
  };
  const getCurrentUserAchievements = () => {
    return get(baseURL + "/myAchievements");
  };
  function getUserSkillcoinBalance() {
    return request.get("/skillcoin/balance");
  }
  const _imports_0 = "/static/icons/time_b.png";
  const _imports_1 = "/static/icons/AccumulationDuration.png";
  const _imports_2$1 = "/static/icons/SkillsNumber.png";
  const _imports_3 = "/static/icons/score.png";
  const _imports_4 = "/static/icons/editorialMaterial.png";
  const _imports_5 = "/static/icons/ShareHomepage.png";
  const _imports_6 = "/static/profile/skilio.png";
  const _imports_7 = "/static/icons/wallet.png";
  const _imports_8 = "/static/icons/Recharge.png";
  const _imports_9 = "/static/icons/Withdrawal.png";
  const _imports_10 = "/static/icons/排行榜 (2).png";
  const deleteButtonWidth = 160;
  const _sfc_main$9 = {
    __name: "profile",
    setup(__props, { expose: __expose }) {
      __expose();
      const userInfo = vue.reactive({});
      const currentValues = vue.reactive({});
      const achievements = vue.reactive([]);
      const achievementStats = vue.reactive({
        totalUnlocked: "0/0",
        achievementLevel: 0,
        totalRewards: 0
      });
      const tabs = [
        { id: "teach", name: "我能教" },
        { id: "learn", name: "想学习" },
        { id: "history", name: "历史记录" }
      ];
      const currentTab = vue.ref("teach");
      const teachSkills = vue.reactive([]);
      const learnSkills = vue.reactive([]);
      const historySkills = vue.reactive([
        {
          title: "HTML/CSS基础教学",
          description: "教授了网页开发的基础知识，包括HTML标签、CSS样式和简单的页面布局。",
          price: 15,
          rating: "4.9",
          status: "已完成",
          type: "teach",
          x: 0
        },
        {
          title: "Java基础编程",
          description: "学习了Java语言基础、面向对象编程概念和简单的算法实现。",
          price: 20,
          rating: "4.7",
          status: "已完成",
          type: "learn",
          x: 0
        }
      ]);
      const allAchievements = vue.ref([]);
      const userAchievements = vue.ref([]);
      const displayAchievements = vue.computed(() => {
        const userAchievementMap = {};
        userAchievements.value.forEach((ua) => {
          userAchievementMap[ua.achievementId] = ua;
        });
        return allAchievements.value.map((achievement) => {
          const userAchievement = userAchievementMap[achievement.id];
          if (userAchievement) {
            return {
              name: achievement.name || "未命名成就",
              progress: userAchievement.isCompleted === 1 ? "已完成" : `${userAchievement.completionProgress || 0}/${achievement.unlockConditions || 1}`,
              icon: generateAchievementIconUrl(achievement.iconUrl || achievement.name),
              isCompleted: userAchievement.isCompleted || 0,
              current: userAchievement.completionProgress || 0
            };
          } else {
            return {
              name: achievement.name || "未命名成就",
              progress: `0/${achievement.unlockConditions || 1}`,
              icon: generateAchievementIconUrl(achievement.iconUrl || achievement.name),
              isCompleted: 0,
              current: 0
            };
          }
        }).sort((a2, b2) => {
          if (a2.isCompleted !== b2.isCompleted) {
            return b2.isCompleted - a2.isCompleted;
          }
          if (a2.current !== b2.current) {
            return b2.current - a2.current;
          }
          return 0;
        }).slice(0, 12);
      });
      function generateAchievementIconUrl(nameOrUrl) {
        if (!nameOrUrl)
          return "http://8.134.185.186:9000/skilio/achievement/default.png";
        if (nameOrUrl.startsWith("http")) {
          return nameOrUrl;
        }
        const iconNameMap = {
          "初入江湖": "beginner",
          "社交达人": "social",
          "知识启蒙": "knowledge",
          "备受好评": "rating",
          "技能传授者": "teacher",
          "坚持不懈": "calendar",
          "热心评价": "chat",
          "技能多面手": "versatile",
          "学习先锋": "learning",
          "超级导师": "mentor",
          "终身学习者": "lifetime",
          "推广大使": "ambassador"
        };
        if (iconNameMap[nameOrUrl]) {
          return `http://8.134.185.186:9000/skilio/achievement/${iconNameMap[nameOrUrl]}.png`;
        }
        if (Object.values(iconNameMap).includes(nameOrUrl)) {
          return `http://8.134.185.186:9000/skilio/achievement/${nameOrUrl}.png`;
        }
        const iconName = nameOrUrl.replace(/\s+/g, "").toLowerCase();
        return `http://8.134.185.186:9000/skilio/achievement/${iconName}.png`;
      }
      const resetAllSwipeItems = () => {
        teachSkills.forEach((skill) => {
          skill.x = 0;
        });
        learnSkills.forEach((skill) => {
          skill.x = 0;
        });
        historySkills.forEach((skill) => {
          skill.x = 0;
        });
      };
      const switchTab = (tabId) => {
        currentTab.value = tabId;
        resetAllSwipeItems();
        if (tabId === "teach" && teachSkills.length === 0) {
          loadTeachableCourses();
        } else if (tabId === "learn" && learnSkills.length === 0) {
          loadLearningCourses();
        }
      };
      const navigateTo = (url) => {
        uni.navigateTo({
          url
        });
      };
      const shareProfile = () => {
        uni.showToast({
          title: "分享功能开发中",
          icon: "none"
        });
      };
      const showRechargeModal = () => {
        uni.showToast({
          title: "充值功能开发中",
          icon: "none"
        });
      };
      const showWithdrawModal = () => {
        uni.showToast({
          title: "提现功能开发中",
          icon: "none"
        });
      };
      const navigateToSkillDetail = (skill, type) => {
        resetAllSwipeItems();
        const params = {
          id: skill.id || `${type}-${skill.title}`,
          type,
          title: skill.title,
          description: skill.description,
          price: skill.price,
          categoryId: skill.categoryId,
          categoryName: skill.categoryName,
          imageUrl: skill.imageUrl
        };
        const queryString = Object.entries(params).filter(([_2, value]) => value !== void 0).map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&");
        uni.navigateTo({
          url: `/pages/item/item?${queryString}`
        });
      };
      const navigateToLeaderboard = () => {
        uni.switchTab({
          url: "/pages/leaderboard/leaderboard"
        });
      };
      const updateUserInfo2 = () => {
        const storedUserInfo = uni.getStorageSync("userInfo");
        if (storedUserInfo) {
          Object.assign(userInfo, storedUserInfo);
        }
      };
      const loadAchievements = async () => {
        try {
          const [allRes, userRes] = await Promise.all([
            getAllAchievements(),
            getCurrentUserAchievements()
          ]);
          if (allRes && allRes.code === 1 && allRes.data) {
            allAchievements.value = allRes.data;
          } else {
            formatAppLog("error", "at pages/profile/profile.vue:488", "获取系统成就列表失败");
            useDefaultAchievements();
            return;
          }
          if (userRes && userRes.code === 1 && userRes.data) {
            userAchievements.value = userRes.data;
          } else {
            formatAppLog("error", "at pages/profile/profile.vue:498", "获取用户成就数据失败");
            useDefaultUserAchievements();
          }
          calculateAchievementStats();
        } catch (err) {
          formatAppLog("error", "at pages/profile/profile.vue:506", "加载成就数据失败:", err);
          useDefaultAchievements();
        }
      };
      function calculateAchievementStats() {
        const completed = userAchievements.value.filter((item) => item.isCompleted === 1).length;
        const total = allAchievements.value.length || userAchievements.value.length || 1;
        const level = Math.max(1, Math.floor(completed / 3));
        const totalRewards = userAchievements.value.filter((item) => item.isCompleted === 1).reduce((sum, item) => {
          const achievement = allAchievements.value.find((a2) => a2.id === item.achievementId);
          return sum + (achievement ? achievement.skillcoinReward : 0);
        }, 0);
        achievementStats.totalUnlocked = `${completed}/${total}`;
        achievementStats.achievementLevel = level;
        achievementStats.totalRewards = totalRewards;
      }
      const useDefaultAchievements = () => {
        allAchievements.value = [
          {
            id: 1,
            name: "初入江湖",
            description: "完成第一次技能交换",
            iconUrl: "beginner",
            unlockConditions: 1,
            skillcoinReward: 20,
            status: 1
          },
          {
            id: 2,
            name: "社交达人",
            description: "关注 10 位用户",
            iconUrl: "social",
            unlockConditions: 10,
            skillcoinReward: 30,
            status: 1
          },
          {
            id: 3,
            name: "知识启蒙",
            description: "发布第一个技能教学",
            iconUrl: "knowledge",
            unlockConditions: 1,
            skillcoinReward: 50,
            status: 1
          },
          {
            id: 4,
            name: "热心评价",
            description: "给 5 个技能交换评分",
            iconUrl: "chat",
            unlockConditions: 5,
            skillcoinReward: 15,
            status: 1
          },
          {
            id: 5,
            name: "备受好评",
            description: "获得 10 个五星评价",
            iconUrl: "rating",
            unlockConditions: 10,
            skillcoinReward: 50,
            status: 1
          },
          {
            id: 6,
            name: "技能传授者",
            description: "完成 5 次技能教学",
            iconUrl: "teacher",
            unlockConditions: 5,
            skillcoinReward: 60,
            status: 1
          },
          {
            id: 7,
            name: "坚持不懈",
            description: "连续登录 7 天",
            iconUrl: "calendar",
            unlockConditions: 7,
            skillcoinReward: 15,
            status: 1
          },
          {
            id: 8,
            name: "技能多面手",
            description: "在 3 个不同领域发布技能",
            iconUrl: "versatile",
            unlockConditions: 3,
            skillcoinReward: 40,
            status: 1
          },
          {
            id: 9,
            name: "学习先锋",
            description: "学习 10 种不同技能",
            iconUrl: "learning",
            unlockConditions: 10,
            skillcoinReward: 80,
            status: 1
          },
          {
            id: 10,
            name: "超级导师",
            description: "累计教授超过 50 小时",
            iconUrl: "mentor",
            unlockConditions: 50,
            skillcoinReward: 100,
            status: 1
          },
          {
            id: 11,
            name: "终身学习者",
            description: "累计学习超过 100 小时",
            iconUrl: "lifetime",
            unlockConditions: 100,
            skillcoinReward: 150,
            status: 1
          },
          {
            id: 12,
            name: "推广大使",
            description: "成功邀请 5 名好友注册平台",
            iconUrl: "ambassador",
            unlockConditions: 5,
            skillcoinReward: 200,
            status: 1
          }
        ];
        useDefaultUserAchievements();
      };
      const useDefaultUserAchievements = () => {
        userAchievements.value = [
          {
            id: 1,
            userId: 1,
            achievementId: 1,
            achievementName: "初入江湖",
            iconUrl: "beginner",
            description: "完成第一次技能交换",
            isCompleted: 1,
            completionProgress: 1,
            unlockConditions: 1
          },
          {
            id: 2,
            userId: 1,
            achievementId: 2,
            achievementName: "社交达人",
            iconUrl: "social",
            description: "关注 10 位用户",
            isCompleted: 1,
            completionProgress: 10,
            unlockConditions: 10
          },
          {
            id: 3,
            userId: 1,
            achievementId: 3,
            achievementName: "知识启蒙",
            iconUrl: "knowledge",
            description: "发布第一个技能教学",
            isCompleted: 1,
            completionProgress: 1,
            unlockConditions: 1
          },
          {
            id: 4,
            userId: 1,
            achievementId: 4,
            achievementName: "热心评价",
            iconUrl: "chat",
            description: "给 5 个技能交换评分",
            isCompleted: 1,
            completionProgress: 5,
            unlockConditions: 5
          },
          {
            id: 5,
            userId: 1,
            achievementId: 5,
            achievementName: "备受好评",
            iconUrl: "rating",
            description: "获得 10 个五星评价",
            isCompleted: 0,
            completionProgress: 7,
            unlockConditions: 10
          },
          {
            id: 6,
            userId: 1,
            achievementId: 6,
            achievementName: "技能传授者",
            iconUrl: "teacher",
            description: "完成 5 次技能教学",
            isCompleted: 0,
            completionProgress: 3,
            unlockConditions: 5
          }
        ];
        calculateAchievementStats();
      };
      const loadTeachableCourses = async () => {
        try {
          const res = await getTeachableCourses();
          if (res && res.code === 1 && res.data) {
            teachSkills.length = 0;
            res.data.forEach((course) => {
              teachSkills.push({
                id: course.id,
                title: course.courseName,
                description: course.description,
                price: course.skillcoinPrice,
                matches: course.categoryName ? `分类: ${course.categoryName}` : "未分类",
                status: "已发布",
                categoryId: course.categoryId,
                categoryName: course.categoryName,
                imageUrl: course.imageUrl,
                x: 0
                // 初始化滑动位置
              });
            });
          } else {
            useDefaultTeachSkills();
          }
        } catch (error) {
          formatAppLog("error", "at pages/profile/profile.vue:754", "获取可教授课程失败:", error);
          useDefaultTeachSkills();
        }
      };
      const loadLearningCourses = async () => {
        try {
          const res = await getLearningCourses();
          if (res && res.code === 1 && res.data) {
            learnSkills.length = 0;
            res.data.forEach((course) => {
              learnSkills.push({
                id: course.id,
                title: course.courseName,
                description: course.description,
                price: course.skillcoinPrice,
                matches: course.categoryName ? `分类: ${course.categoryName}` : "未分类",
                status: "已发布",
                categoryId: course.categoryId,
                categoryName: course.categoryName,
                imageUrl: course.imageUrl,
                x: 0
                // 初始化滑动位置
              });
            });
          } else {
            useDefaultLearnSkills();
          }
        } catch (error) {
          formatAppLog("error", "at pages/profile/profile.vue:785", "获取想学习课程失败:", error);
          useDefaultLearnSkills();
        }
      };
      const useDefaultTeachSkills = () => {
        teachSkills.length = 0;
        teachSkills.push(
          {
            title: "Vue.js前端开发入门到精通",
            description: "3年前端开发经验，可教授Vue全家桶、组件化开发、状态管理等内容，适合零基础学习。",
            price: 20,
            matches: "5人想学",
            status: "已发布",
            x: 0
          },
          {
            title: "UI设计基础与实战",
            description: "熟悉Figma、Sketch等设计工具，可教授界面设计原则、交互设计和原型制作，有实际项目经验。",
            price: 25,
            matches: "3人想学",
            status: "已发布",
            x: 0
          },
          {
            title: "Python数据分析入门",
            description: "可教授Python基础、Pandas数据处理、Matplotlib数据可视化等内容，适合数据分析初学者。",
            price: 15,
            matches: "-",
            status: "草稿",
            x: 0
          }
        );
      };
      const useDefaultLearnSkills = () => {
        learnSkills.length = 0;
        learnSkills.push(
          {
            title: "吉他弹唱入门",
            description: "想学习基础的吉他弹唱技巧，希望能够自弹自唱简单的民谣歌曲，完全零基础。",
            price: 15,
            matches: "2人能教",
            status: "已发布",
            x: 0
          },
          {
            title: "摄影构图与后期",
            description: "想学习摄影的基本构图技巧和Lightroom后期处理，提升照片质量，有一定基础。",
            price: 20,
            matches: "4人能教",
            status: "已发布",
            x: 0
          }
        );
      };
      const getCurrentValuesTest = async () => {
        const res = await getCurrentValues();
        formatAppLog("log", "at pages/profile/profile.vue:847", res);
        Object.assign(currentValues, res.data);
        await loadAchievements();
        formatAppLog("log", "at pages/profile/profile.vue:852", "成就数据已刷新", achievements, achievementStats);
      };
      onLoad(async () => {
        updateUserInfo2();
        const res = await getCurrentValues();
        formatAppLog("log", "at pages/profile/profile.vue:859", res);
        Object.assign(currentValues, res.data);
        await fetchSkillcoinBalance();
        await loadAchievements();
        await loadTeachableCourses();
        uni.$on("userInfoUpdated", (newUserInfo) => {
          formatAppLog("log", "at pages/profile/profile.vue:873", "Profile页面接收到用户信息更新事件", newUserInfo);
          if (newUserInfo) {
            Object.assign(userInfo, newUserInfo);
          } else {
            updateUserInfo2();
          }
        });
      });
      onShow(() => {
        updateUserInfo2();
        fetchSkillcoinBalance();
        loadAchievements();
        if (currentTab.value === "teach") {
          loadTeachableCourses();
        } else if (currentTab.value === "learn") {
          loadLearningCourses();
        }
      });
      vue.onUnmounted(() => {
        uni.$off("userInfoUpdated");
      });
      const fetchSkillcoinBalance = async () => {
        try {
          const res = await getUserSkillcoinBalance();
          if (res && res.code === 1 && res.data !== void 0) {
            currentValues.skillcoinBalance = res.data;
          } else {
            formatAppLog("error", "at pages/profile/profile.vue:911", "获取技能币余额失败:", res);
          }
        } catch (error) {
          formatAppLog("error", "at pages/profile/profile.vue:914", "获取技能币余额出错:", error);
        }
      };
      const touchStartX = vue.ref(0);
      const touchStartY = vue.ref(0);
      const closeOtherSwipeItems = (currentIndex, type) => {
        const currentList = type === "teach" ? teachSkills : type === "learn" ? learnSkills : historySkills;
        currentList.forEach((item, index) => {
          if (index !== currentIndex && item.x !== 0) {
            item.x = 0;
          }
        });
        if (type !== "teach") {
          teachSkills.forEach((item) => {
            item.x = 0;
          });
        }
        if (type !== "learn") {
          learnSkills.forEach((item) => {
            item.x = 0;
          });
        }
        if (type !== "history") {
          historySkills.forEach((item) => {
            item.x = 0;
          });
        }
      };
      const touchStart = (e2, index, type) => {
        touchStartX.value = e2.touches[0].clientX;
        touchStartY.value = e2.touches[0].clientY;
        closeOtherSwipeItems(index, type);
      };
      const touchMove = (e2, index, type) => {
        if (!e2.touches[0])
          return;
        const moveX = e2.touches[0].clientX - touchStartX.value;
        const moveY = e2.touches[0].clientY - touchStartY.value;
        if (Math.abs(moveY) > Math.abs(moveX))
          return;
        let skillList;
        if (type === "teach") {
          skillList = teachSkills;
        } else if (type === "learn") {
          skillList = learnSkills;
        } else {
          skillList = historySkills;
        }
        let x = moveX;
        if (x > 0)
          x = 0;
        if (x < -deleteButtonWidth)
          x = -deleteButtonWidth;
        skillList[index].x = x;
      };
      const touchEnd = (e2, index, type) => {
        let skillList;
        if (type === "teach") {
          skillList = teachSkills;
        } else if (type === "learn") {
          skillList = learnSkills;
        } else {
          skillList = historySkills;
        }
        const x = skillList[index].x;
        if (x < -deleteButtonWidth / 2) {
          skillList[index].x = -deleteButtonWidth;
        } else {
          skillList[index].x = 0;
        }
      };
      const confirmDeleteSkill = (skill, type) => {
        if (!skill.id) {
          uni.showToast({
            title: "无法删除没有ID的课程",
            icon: "none"
          });
          return;
        }
        uni.showModal({
          title: "确认删除",
          content: `确定要删除课程"${skill.title}"吗？此操作不可撤销。`,
          success: (res) => {
            if (res.confirm) {
              deleteSkill(skill, type);
            }
          }
        });
      };
      const deleteSkill = async (skill, type) => {
        try {
          uni.showLoading({
            title: "删除中..."
          });
          const res = await deleteCourse(skill.id);
          if (res && res.code === 1) {
            uni.showToast({
              title: "删除成功",
              icon: "success"
            });
            let skillList;
            if (type === "teach") {
              skillList = teachSkills;
            } else if (type === "learn") {
              skillList = learnSkills;
            } else {
              skillList = historySkills;
            }
            const index = skillList.findIndex((item) => item.id === skill.id);
            if (index !== -1) {
              skillList.splice(index, 1);
            }
            if (type === "teach" || type === "learn") {
              currentValues.skillCount = (currentValues.skillCount || 0) - 1;
            }
          } else {
            uni.showToast({
              title: (res == null ? void 0 : res.msg) || "删除失败",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/profile/profile.vue:1074", "删除课程出错:", error);
          uni.showToast({
            title: "删除失败，请重试",
            icon: "none"
          });
        } finally {
          uni.hideLoading();
        }
      };
      const __returned__ = { userInfo, currentValues, achievements, achievementStats, tabs, currentTab, teachSkills, learnSkills, historySkills, allAchievements, userAchievements, displayAchievements, generateAchievementIconUrl, resetAllSwipeItems, switchTab, navigateTo, shareProfile, showRechargeModal, showWithdrawModal, navigateToSkillDetail, navigateToLeaderboard, updateUserInfo: updateUserInfo2, loadAchievements, calculateAchievementStats, useDefaultAchievements, useDefaultUserAchievements, loadTeachableCourses, loadLearningCourses, useDefaultTeachSkills, useDefaultLearnSkills, getCurrentValuesTest, fetchSkillcoinBalance, touchStartX, touchStartY, deleteButtonWidth, closeOtherSwipeItems, touchStart, touchMove, touchEnd, confirmDeleteSkill, deleteSkill, ref: vue.ref, reactive: vue.reactive, onMounted: vue.onMounted, onUnmounted: vue.onUnmounted, computed: vue.computed, get onLoad() {
        return onLoad;
      }, get onShow() {
        return onShow;
      }, get getCurrentValues() {
        return getCurrentValues;
      }, get getCurrentUserAchievements() {
        return getCurrentUserAchievements;
      }, get getAllAchievements() {
        return getAllAchievements;
      }, get getTeachableCourses() {
        return getTeachableCourses;
      }, get getLearningCourses() {
        return getLearningCourses;
      }, get deleteCourse() {
        return deleteCourse;
      }, get getUserSkillcoinBalance() {
        return getUserSkillcoinBalance;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 个人信息卡片 "),
      vue.createElementVNode("view", { class: "profile-header" }, [
        vue.createElementVNode("view", { class: "profile-avatar" }, [
          vue.createElementVNode("image", {
            src: $setup.userInfo.avatarUrl || "/static/profile/user.png",
            mode: "aspectFill"
          }, null, 8, ["src"])
        ]),
        vue.createElementVNode("view", { class: "profile-info" }, [
          vue.createElementVNode(
            "text",
            { class: "profile-name" },
            vue.toDisplayString($setup.userInfo.name || "未命名"),
            1
            /* TEXT */
          ),
          vue.createElementVNode(
            "text",
            { class: "profile-bio" },
            vue.toDisplayString($setup.userInfo.bio || "无"),
            1
            /* TEXT */
          ),
          vue.createElementVNode("view", { class: "profile-stats" }, [
            vue.createElementVNode("view", { class: "stat-item" }, [
              vue.createElementVNode("image", {
                class: "icon-image",
                src: _imports_0
              }),
              vue.createElementVNode(
                "text",
                { class: "stat-value" },
                vue.toDisplayString($setup.currentValues.teachCount || 0),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "stat-label" }, "教授时长")
            ]),
            vue.createElementVNode("view", { class: "stat-item" }, [
              vue.createElementVNode("image", {
                class: "icon-image",
                src: _imports_1
              }),
              vue.createElementVNode(
                "text",
                { class: "stat-value" },
                vue.toDisplayString($setup.currentValues.learnCount || 0),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "stat-label" }, "学习时长")
            ]),
            vue.createElementVNode("view", { class: "stat-item" }, [
              vue.createElementVNode("image", {
                class: "icon-image",
                src: _imports_2$1
              }),
              vue.createElementVNode(
                "text",
                { class: "stat-value" },
                vue.toDisplayString($setup.currentValues.skillCount || 0),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "stat-label" }, "技能数")
            ]),
            vue.createElementVNode("view", { class: "stat-item" }, [
              vue.createElementVNode("image", {
                class: "icon-image",
                src: _imports_3
              }),
              vue.createElementVNode(
                "text",
                { class: "stat-value" },
                vue.toDisplayString($setup.currentValues.skillScore || 0),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "stat-label" }, "评分")
            ])
          ]),
          vue.createElementVNode("view", { class: "profile-actions" }, [
            vue.createElementVNode("button", {
              class: "btn btn-primary",
              onClick: _cache[0] || (_cache[0] = ($event) => $setup.navigateTo("/pages/settings/settings"))
            }, [
              vue.createElementVNode("image", {
                class: "icon-image",
                style: { "margin-right": "20rpx" },
                src: _imports_4
              }),
              vue.createElementVNode("text", null, "编辑资料")
            ]),
            vue.createElementVNode("button", {
              class: "btn btn-outline",
              onClick: $setup.shareProfile
            }, [
              vue.createElementVNode("image", {
                class: "icon-image",
                style: { "margin-right": "20rpx" },
                src: _imports_5
              }),
              vue.createElementVNode("text", null, "分享主页")
            ])
          ])
        ])
      ]),
      vue.createCommentVNode(" 技能币卡片 "),
      vue.createElementVNode("view", { class: "skill-coin-card" }, [
        vue.createElementVNode("view", { class: "coin-header" }, [
          vue.createElementVNode("text", { class: "coin-title" }, [
            vue.createElementVNode("image", {
              class: "icon-image",
              src: _imports_6
            }),
            vue.createTextVNode(" 我的技能币 ")
          ]),
          vue.createElementVNode(
            "text",
            { class: "coin-balance" },
            vue.toDisplayString($setup.currentValues.skillcoinBalance || 0),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "coin-actions" }, [
          vue.createElementVNode("view", {
            class: "coin-btn",
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.navigateTo("/pages/wallet/wallet"))
          }, [
            vue.createElementVNode("image", {
              class: "icon-image",
              src: _imports_7
            }),
            vue.createElementVNode("text", null, "钱包总览")
          ]),
          vue.createElementVNode("view", {
            class: "coin-btn",
            onClick: $setup.showRechargeModal
          }, [
            vue.createElementVNode("image", {
              class: "icon-image",
              src: _imports_8
            }),
            vue.createElementVNode("text", null, "充值")
          ]),
          vue.createElementVNode("view", {
            class: "coin-btn",
            onClick: $setup.showWithdrawModal
          }, [
            vue.createElementVNode("image", {
              class: "icon-image",
              src: _imports_9
            }),
            vue.createElementVNode("text", null, "提现")
          ])
        ])
      ]),
      vue.createCommentVNode(" 成就卡片 "),
      vue.createElementVNode("view", { class: "achievements-card" }, [
        vue.createElementVNode("view", { class: "card-header" }, [
          vue.createElementVNode("text", { class: "card-title" }, "我的成就"),
          vue.createElementVNode("text", {
            class: "card-link",
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.navigateTo("/pages/achievements/achievements"))
          }, "查看全部")
        ]),
        vue.createCommentVNode(" 成就概览 "),
        vue.createElementVNode("view", { class: "achievement-stats" }, [
          vue.createElementVNode("view", { class: "stats-item" }, [
            vue.createElementVNode(
              "text",
              { class: "stats-value" },
              vue.toDisplayString($setup.achievementStats.totalUnlocked),
              1
              /* TEXT */
            ),
            vue.createElementVNode("text", { class: "stats-label" }, "已解锁成就")
          ]),
          vue.createElementVNode("view", { class: "stats-item" }, [
            vue.createElementVNode(
              "text",
              { class: "stats-value" },
              vue.toDisplayString($setup.achievementStats.achievementLevel),
              1
              /* TEXT */
            ),
            vue.createElementVNode("text", { class: "stats-label" }, "成就等级")
          ]),
          vue.createElementVNode("view", { class: "stats-item" }, [
            vue.createElementVNode(
              "text",
              { class: "stats-value" },
              vue.toDisplayString($setup.achievementStats.totalRewards),
              1
              /* TEXT */
            ),
            vue.createElementVNode("text", { class: "stats-label" }, "累计奖励技能币")
          ])
        ]),
        vue.createElementVNode("view", { class: "achievements-list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.displayAchievements, (item, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "achievement-item",
                key: index
              }, [
                vue.createElementVNode("view", { class: "achievement-icon" }, [
                  item.icon && item.icon.startsWith("http") ? (vue.openBlock(), vue.createElementBlock("image", {
                    key: 0,
                    src: item.icon,
                    mode: "aspectFit"
                  }, null, 8, ["src"])) : item.icon ? (vue.openBlock(), vue.createElementBlock(
                    "text",
                    {
                      key: 1,
                      class: vue.normalizeClass(["iconfont", item.icon])
                    },
                    null,
                    2
                    /* CLASS */
                  )) : (vue.openBlock(), vue.createElementBlock("text", {
                    key: 2,
                    class: "iconfont icon-medal"
                  }))
                ]),
                vue.createElementVNode(
                  "text",
                  { class: "achievement-name" },
                  vue.toDisplayString(item.name),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "achievement-progress" },
                  vue.toDisplayString(item.progress),
                  1
                  /* TEXT */
                )
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        vue.createCommentVNode(" 查看排行榜按钮 "),
        vue.createElementVNode("view", { class: "leaderboard-btn-container" }, [
          vue.createElementVNode("button", {
            class: "btn btn-outline leaderboard-btn",
            onClick: $setup.navigateToLeaderboard
          }, [
            vue.createElementVNode("image", {
              class: "icon-image",
              src: _imports_10,
              style: { "margin-right": "20rpx" }
            }),
            vue.createElementVNode("text", null, "查看技能排行榜")
          ])
        ])
      ]),
      vue.createCommentVNode(" 技能标签页 "),
      vue.createElementVNode("view", { class: "skills-tabs" }, [
        (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.tabs, (tab, index) => {
            return vue.createElementVNode("view", {
              class: vue.normalizeClass(["tab", { active: $setup.currentTab === tab.id }]),
              key: index,
              onClick: ($event) => $setup.switchTab(tab.id)
            }, vue.toDisplayString(tab.name), 11, ["onClick"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))
      ]),
      vue.createCommentVNode(" 技能内容 "),
      vue.createElementVNode("view", { class: "skills-content" }, [
        $setup.currentTab === "teach" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "skill-list"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.teachSkills, (skill, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "skill-wrapper",
                key: index
              }, [
                vue.createElementVNode("view", {
                  class: "skill-item",
                  onTouchstart: ($event) => $setup.touchStart($event, index, "teach"),
                  onTouchmove: ($event) => $setup.touchMove($event, index, "teach"),
                  onTouchend: ($event) => $setup.touchEnd($event, index, "teach"),
                  onClick: ($event) => $setup.navigateToSkillDetail(skill, "teach"),
                  style: vue.normalizeStyle({ transform: `translateX(${skill.x || 0}rpx)` })
                }, [
                  vue.createElementVNode("view", { class: "skill-header" }, [
                    vue.createElementVNode("text", { class: "skill-type type-teach" }, "我能教"),
                    vue.createElementVNode(
                      "text",
                      { class: "skill-status" },
                      vue.toDisplayString(skill.status),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode("view", { class: "skill-content" }, [
                    skill.imageUrl ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 0,
                      class: "skill-image"
                    }, [
                      vue.createElementVNode("image", {
                        src: skill.imageUrl,
                        mode: "aspectFill"
                      }, null, 8, ["src"])
                    ])) : vue.createCommentVNode("v-if", true),
                    vue.createElementVNode("view", { class: "skill-info" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "skill-title" },
                        vue.toDisplayString(skill.title),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "skill-description" },
                        vue.toDisplayString(skill.description),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("view", { class: "skill-footer" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "skill-price" },
                          vue.toDisplayString(skill.price) + "币/小时",
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode(
                          "text",
                          { class: "skill-matches" },
                          vue.toDisplayString(skill.matches),
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ])
                ], 44, ["onTouchstart", "onTouchmove", "onTouchend", "onClick"]),
                vue.createElementVNode("view", {
                  class: "delete-btn",
                  onClick: vue.withModifiers(($event) => $setup.confirmDeleteSkill(skill, "teach"), ["stop"])
                }, "删除", 8, ["onClick"])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : vue.createCommentVNode("v-if", true),
        $setup.currentTab === "learn" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "skill-list"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.learnSkills, (skill, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "skill-wrapper",
                key: index
              }, [
                vue.createElementVNode("view", {
                  class: "skill-item",
                  onTouchstart: ($event) => $setup.touchStart($event, index, "learn"),
                  onTouchmove: ($event) => $setup.touchMove($event, index, "learn"),
                  onTouchend: ($event) => $setup.touchEnd($event, index, "learn"),
                  onClick: ($event) => $setup.navigateToSkillDetail(skill, "learn"),
                  style: vue.normalizeStyle({ transform: `translateX(${skill.x || 0}rpx)` })
                }, [
                  vue.createElementVNode("view", { class: "skill-header" }, [
                    vue.createElementVNode("text", { class: "skill-type type-learn" }, "想学习"),
                    vue.createElementVNode(
                      "text",
                      { class: "skill-status" },
                      vue.toDisplayString(skill.status),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode("view", { class: "skill-content" }, [
                    skill.imageUrl ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 0,
                      class: "skill-image"
                    }, [
                      vue.createElementVNode("image", {
                        src: skill.imageUrl,
                        mode: "aspectFill"
                      }, null, 8, ["src"])
                    ])) : vue.createCommentVNode("v-if", true),
                    vue.createElementVNode("view", { class: "skill-info" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "skill-title" },
                        vue.toDisplayString(skill.title),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "skill-description" },
                        vue.toDisplayString(skill.description),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("view", { class: "skill-footer" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "skill-price" },
                          vue.toDisplayString(skill.price) + "币/小时",
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode(
                          "text",
                          { class: "skill-matches" },
                          vue.toDisplayString(skill.matches),
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ])
                ], 44, ["onTouchstart", "onTouchmove", "onTouchend", "onClick"]),
                vue.createElementVNode("view", {
                  class: "delete-btn",
                  onClick: vue.withModifiers(($event) => $setup.confirmDeleteSkill(skill, "learn"), ["stop"])
                }, "删除", 8, ["onClick"])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : vue.createCommentVNode("v-if", true),
        $setup.currentTab === "history" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 2,
          class: "skill-list"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.historySkills, (skill, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "skill-wrapper",
                key: index
              }, [
                vue.createElementVNode("view", {
                  class: "skill-item",
                  onTouchstart: ($event) => $setup.touchStart($event, index, "history"),
                  onTouchmove: ($event) => $setup.touchMove($event, index, "history"),
                  onTouchend: ($event) => $setup.touchEnd($event, index, "history"),
                  onClick: ($event) => $setup.navigateToSkillDetail(skill, skill.type),
                  style: vue.normalizeStyle({ transform: `translateX(${skill.x || 0}rpx)` })
                }, [
                  vue.createElementVNode("view", { class: "skill-header" }, [
                    vue.createElementVNode(
                      "text",
                      {
                        class: vue.normalizeClass(["skill-type", "type-" + skill.type])
                      },
                      vue.toDisplayString(skill.type === "teach" ? "我能教" : "想学习"),
                      3
                      /* TEXT, CLASS */
                    ),
                    vue.createElementVNode(
                      "text",
                      { class: "skill-status" },
                      vue.toDisplayString(skill.status),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode("view", { class: "skill-content" }, [
                    skill.imageUrl ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 0,
                      class: "skill-image"
                    }, [
                      vue.createElementVNode("image", {
                        src: skill.imageUrl,
                        mode: "aspectFill"
                      }, null, 8, ["src"])
                    ])) : vue.createCommentVNode("v-if", true),
                    vue.createElementVNode("view", { class: "skill-info" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "skill-title" },
                        vue.toDisplayString(skill.title),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "skill-description" },
                        vue.toDisplayString(skill.description),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("view", { class: "skill-footer" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "skill-price" },
                          vue.toDisplayString(skill.price) + "币/小时",
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode(
                          "text",
                          { class: "skill-matches" },
                          vue.toDisplayString(skill.rating) + "分评价",
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ])
                ], 44, ["onTouchstart", "onTouchmove", "onTouchend", "onClick"]),
                vue.createElementVNode("view", {
                  class: "delete-btn",
                  onClick: vue.withModifiers(($event) => $setup.confirmDeleteSkill(skill, "history"), ["stop"])
                }, "删除", 8, ["onClick"])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : vue.createCommentVNode("v-if", true)
      ])
    ]);
  }
  const PagesProfileProfile = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__file", "D:/vue/skilio-uni-app/pages/profile/profile.vue"]]);
  function obj2strClass(obj) {
    let classess = "";
    for (let key in obj) {
      const val = obj[key];
      if (val) {
        classess += `${key} `;
      }
    }
    return classess;
  }
  function obj2strStyle(obj) {
    let style = "";
    for (let key in obj) {
      const val = obj[key];
      style += `${key}:${val};`;
    }
    return style;
  }
  const _sfc_main$8 = {
    name: "uni-easyinput",
    emits: [
      "click",
      "iconClick",
      "update:modelValue",
      "input",
      "focus",
      "blur",
      "confirm",
      "clear",
      "eyes",
      "change",
      "keyboardheightchange"
    ],
    model: {
      prop: "modelValue",
      event: "update:modelValue"
    },
    options: {
      virtualHost: true
    },
    inject: {
      form: {
        from: "uniForm",
        default: null
      },
      formItem: {
        from: "uniFormItem",
        default: null
      }
    },
    props: {
      name: String,
      value: [Number, String],
      modelValue: [Number, String],
      type: {
        type: String,
        default: "text"
      },
      clearable: {
        type: Boolean,
        default: true
      },
      autoHeight: {
        type: Boolean,
        default: false
      },
      placeholder: {
        type: String,
        default: " "
      },
      placeholderStyle: String,
      focus: {
        type: Boolean,
        default: false
      },
      disabled: {
        type: Boolean,
        default: false
      },
      maxlength: {
        type: [Number, String],
        default: 140
      },
      confirmType: {
        type: String,
        default: "done"
      },
      clearSize: {
        type: [Number, String],
        default: 24
      },
      inputBorder: {
        type: Boolean,
        default: true
      },
      prefixIcon: {
        type: String,
        default: ""
      },
      suffixIcon: {
        type: String,
        default: ""
      },
      trim: {
        type: [Boolean, String],
        default: false
      },
      cursorSpacing: {
        type: Number,
        default: 0
      },
      passwordIcon: {
        type: Boolean,
        default: true
      },
      adjustPosition: {
        type: Boolean,
        default: true
      },
      primaryColor: {
        type: String,
        default: "#2979ff"
      },
      styles: {
        type: Object,
        default() {
          return {
            color: "#333",
            backgroundColor: "#fff",
            disableColor: "#F7F6F6",
            borderColor: "#e5e5e5"
          };
        }
      },
      errorMessage: {
        type: [String, Boolean],
        default: ""
      }
    },
    data() {
      return {
        focused: false,
        val: "",
        showMsg: "",
        border: false,
        isFirstBorder: false,
        showClearIcon: false,
        showPassword: false,
        focusShow: false,
        localMsg: "",
        isEnter: false
        // 用于判断当前是否是使用回车操作
      };
    },
    computed: {
      // 输入框内是否有值
      isVal() {
        const val = this.val;
        if (val || val === 0) {
          return true;
        }
        return false;
      },
      msg() {
        return this.localMsg || this.errorMessage;
      },
      // 因为uniapp的input组件的maxlength组件必须要数值，这里转为数值，用户可以传入字符串数值
      inputMaxlength() {
        return Number(this.maxlength);
      },
      // 处理外层样式的style
      boxStyle() {
        return `color:${this.inputBorder && this.msg ? "#e43d33" : this.styles.color};`;
      },
      // input 内容的类和样式处理
      inputContentClass() {
        return obj2strClass({
          "is-input-border": this.inputBorder,
          "is-input-error-border": this.inputBorder && this.msg,
          "is-textarea": this.type === "textarea",
          "is-disabled": this.disabled,
          "is-focused": this.focusShow
        });
      },
      inputContentStyle() {
        const focusColor = this.focusShow ? this.primaryColor : this.styles.borderColor;
        const borderColor = this.inputBorder && this.msg ? "#dd524d" : focusColor;
        return obj2strStyle({
          "border-color": borderColor || "#e5e5e5",
          "background-color": this.disabled ? this.styles.disableColor : this.styles.backgroundColor
        });
      },
      // input右侧样式
      inputStyle() {
        const paddingRight = this.type === "password" || this.clearable || this.prefixIcon ? "" : "10px";
        return obj2strStyle({
          "padding-right": paddingRight,
          "padding-left": this.prefixIcon ? "" : "10px"
        });
      }
    },
    watch: {
      value(newVal) {
        if (newVal === null) {
          this.val = "";
          return;
        }
        this.val = newVal;
      },
      modelValue(newVal) {
        if (newVal === null) {
          this.val = "";
          return;
        }
        this.val = newVal;
      },
      focus(newVal) {
        this.$nextTick(() => {
          this.focused = this.focus;
          this.focusShow = this.focus;
        });
      }
    },
    created() {
      this.init();
      if (this.form && this.formItem) {
        this.$watch("formItem.errMsg", (newVal) => {
          this.localMsg = newVal;
        });
      }
    },
    mounted() {
      this.$nextTick(() => {
        this.focused = this.focus;
        this.focusShow = this.focus;
      });
    },
    methods: {
      /**
       * 初始化变量值
       */
      init() {
        if (this.value || this.value === 0) {
          this.val = this.value;
        } else if (this.modelValue || this.modelValue === 0 || this.modelValue === "") {
          this.val = this.modelValue;
        } else {
          this.val = "";
        }
      },
      /**
       * 点击图标时触发
       * @param {Object} type
       */
      onClickIcon(type) {
        this.$emit("iconClick", type);
      },
      /**
       * 显示隐藏内容，密码框时生效
       */
      onEyes() {
        this.showPassword = !this.showPassword;
        this.$emit("eyes", this.showPassword);
      },
      /**
       * 输入时触发
       * @param {Object} event
       */
      onInput(event) {
        let value = event.detail.value;
        if (this.trim) {
          if (typeof this.trim === "boolean" && this.trim) {
            value = this.trimStr(value);
          }
          if (typeof this.trim === "string") {
            value = this.trimStr(value, this.trim);
          }
        }
        if (this.errMsg)
          this.errMsg = "";
        this.val = value;
        this.$emit("input", value);
        this.$emit("update:modelValue", value);
      },
      /**
       * 外部调用方法
       * 获取焦点时触发
       * @param {Object} event
       */
      onFocus() {
        this.$nextTick(() => {
          this.focused = true;
        });
        this.$emit("focus", null);
      },
      _Focus(event) {
        this.focusShow = true;
        this.$emit("focus", event);
      },
      /**
       * 外部调用方法
       * 失去焦点时触发
       * @param {Object} event
       */
      onBlur() {
        this.focused = false;
        this.$emit("blur", null);
      },
      _Blur(event) {
        event.detail.value;
        this.focusShow = false;
        this.$emit("blur", event);
        if (this.isEnter === false) {
          this.$emit("change", this.val);
        }
        if (this.form && this.formItem) {
          const { validateTrigger } = this.form;
          if (validateTrigger === "blur") {
            this.formItem.onFieldChange();
          }
        }
      },
      /**
       * 按下键盘的发送键
       * @param {Object} e
       */
      onConfirm(e2) {
        this.$emit("confirm", this.val);
        this.isEnter = true;
        this.$emit("change", this.val);
        this.$nextTick(() => {
          this.isEnter = false;
        });
      },
      /**
       * 清理内容
       * @param {Object} event
       */
      onClear(event) {
        this.val = "";
        this.$emit("input", "");
        this.$emit("update:modelValue", "");
        this.$emit("clear");
      },
      /**
       * 键盘高度发生变化的时候触发此事件
       * 兼容性：微信小程序2.7.0+、App 3.1.0+
       * @param {Object} event
       */
      onkeyboardheightchange(event) {
        this.$emit("keyboardheightchange", event);
      },
      /**
       * 去除空格
       */
      trimStr(str, pos = "both") {
        if (pos === "both") {
          return str.trim();
        } else if (pos === "left") {
          return str.trimLeft();
        } else if (pos === "right") {
          return str.trimRight();
        } else if (pos === "start") {
          return str.trimStart();
        } else if (pos === "end") {
          return str.trimEnd();
        } else if (pos === "all") {
          return str.replace(/\s+/g, "");
        } else if (pos === "none") {
          return str;
        }
        return str;
      }
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_0$2);
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["uni-easyinput", { "uni-easyinput-error": $options.msg }]),
        style: vue.normalizeStyle($options.boxStyle)
      },
      [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["uni-easyinput__content", $options.inputContentClass]),
            style: vue.normalizeStyle($options.inputContentStyle)
          },
          [
            $props.prefixIcon ? (vue.openBlock(), vue.createBlock(_component_uni_icons, {
              key: 0,
              class: "content-clear-icon",
              type: $props.prefixIcon,
              color: "#c0c4cc",
              onClick: _cache[0] || (_cache[0] = ($event) => $options.onClickIcon("prefix")),
              size: "22"
            }, null, 8, ["type"])) : vue.createCommentVNode("v-if", true),
            vue.renderSlot(_ctx.$slots, "left", {}, void 0, true),
            $props.type === "textarea" ? (vue.openBlock(), vue.createElementBlock("textarea", {
              key: 1,
              class: vue.normalizeClass(["uni-easyinput__content-textarea", { "input-padding": $props.inputBorder }]),
              name: $props.name,
              value: $data.val,
              placeholder: $props.placeholder,
              placeholderStyle: $props.placeholderStyle,
              disabled: $props.disabled,
              "placeholder-class": "uni-easyinput__placeholder-class",
              maxlength: $options.inputMaxlength,
              focus: $data.focused,
              autoHeight: $props.autoHeight,
              "cursor-spacing": $props.cursorSpacing,
              "adjust-position": $props.adjustPosition,
              onInput: _cache[1] || (_cache[1] = (...args) => $options.onInput && $options.onInput(...args)),
              onBlur: _cache[2] || (_cache[2] = (...args) => $options._Blur && $options._Blur(...args)),
              onFocus: _cache[3] || (_cache[3] = (...args) => $options._Focus && $options._Focus(...args)),
              onConfirm: _cache[4] || (_cache[4] = (...args) => $options.onConfirm && $options.onConfirm(...args)),
              onKeyboardheightchange: _cache[5] || (_cache[5] = (...args) => $options.onkeyboardheightchange && $options.onkeyboardheightchange(...args))
            }, null, 42, ["name", "value", "placeholder", "placeholderStyle", "disabled", "maxlength", "focus", "autoHeight", "cursor-spacing", "adjust-position"])) : (vue.openBlock(), vue.createElementBlock("input", {
              key: 2,
              type: $props.type === "password" ? "text" : $props.type,
              class: "uni-easyinput__content-input",
              style: vue.normalizeStyle($options.inputStyle),
              name: $props.name,
              value: $data.val,
              password: !$data.showPassword && $props.type === "password",
              placeholder: $props.placeholder,
              placeholderStyle: $props.placeholderStyle,
              "placeholder-class": "uni-easyinput__placeholder-class",
              disabled: $props.disabled,
              maxlength: $options.inputMaxlength,
              focus: $data.focused,
              confirmType: $props.confirmType,
              "cursor-spacing": $props.cursorSpacing,
              "adjust-position": $props.adjustPosition,
              onFocus: _cache[6] || (_cache[6] = (...args) => $options._Focus && $options._Focus(...args)),
              onBlur: _cache[7] || (_cache[7] = (...args) => $options._Blur && $options._Blur(...args)),
              onInput: _cache[8] || (_cache[8] = (...args) => $options.onInput && $options.onInput(...args)),
              onConfirm: _cache[9] || (_cache[9] = (...args) => $options.onConfirm && $options.onConfirm(...args)),
              onKeyboardheightchange: _cache[10] || (_cache[10] = (...args) => $options.onkeyboardheightchange && $options.onkeyboardheightchange(...args))
            }, null, 44, ["type", "name", "value", "password", "placeholder", "placeholderStyle", "disabled", "maxlength", "focus", "confirmType", "cursor-spacing", "adjust-position"])),
            $props.type === "password" && $props.passwordIcon ? (vue.openBlock(), vue.createElementBlock(
              vue.Fragment,
              { key: 3 },
              [
                vue.createCommentVNode(" 开启密码时显示小眼睛 "),
                $options.isVal ? (vue.openBlock(), vue.createBlock(_component_uni_icons, {
                  key: 0,
                  class: vue.normalizeClass(["content-clear-icon", { "is-textarea-icon": $props.type === "textarea" }]),
                  type: $data.showPassword ? "eye-slash-filled" : "eye-filled",
                  size: 22,
                  color: $data.focusShow ? $props.primaryColor : "#c0c4cc",
                  onClick: $options.onEyes
                }, null, 8, ["class", "type", "color", "onClick"])) : vue.createCommentVNode("v-if", true)
              ],
              64
              /* STABLE_FRAGMENT */
            )) : vue.createCommentVNode("v-if", true),
            $props.suffixIcon ? (vue.openBlock(), vue.createElementBlock(
              vue.Fragment,
              { key: 4 },
              [
                $props.suffixIcon ? (vue.openBlock(), vue.createBlock(_component_uni_icons, {
                  key: 0,
                  class: "content-clear-icon",
                  type: $props.suffixIcon,
                  color: "#c0c4cc",
                  onClick: _cache[11] || (_cache[11] = ($event) => $options.onClickIcon("suffix")),
                  size: "22"
                }, null, 8, ["type"])) : vue.createCommentVNode("v-if", true)
              ],
              64
              /* STABLE_FRAGMENT */
            )) : (vue.openBlock(), vue.createElementBlock(
              vue.Fragment,
              { key: 5 },
              [
                $props.clearable && $options.isVal && !$props.disabled && $props.type !== "textarea" ? (vue.openBlock(), vue.createBlock(_component_uni_icons, {
                  key: 0,
                  class: vue.normalizeClass(["content-clear-icon", { "is-textarea-icon": $props.type === "textarea" }]),
                  type: "clear",
                  size: $props.clearSize,
                  color: $options.msg ? "#dd524d" : $data.focusShow ? $props.primaryColor : "#c0c4cc",
                  onClick: $options.onClear
                }, null, 8, ["class", "size", "color", "onClick"])) : vue.createCommentVNode("v-if", true)
              ],
              64
              /* STABLE_FRAGMENT */
            )),
            vue.renderSlot(_ctx.$slots, "right", {}, void 0, true)
          ],
          6
          /* CLASS, STYLE */
        )
      ],
      6
      /* CLASS, STYLE */
    );
  }
  const __easycom_1$1 = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-f7a14e66"], ["__file", "D:/vue/skilio-uni-app/node_modules/@dcloudio/uni-ui/lib/uni-easyinput/uni-easyinput.vue"]]);
  class MPAnimation {
    constructor(options, _this) {
      this.options = options;
      this.animation = uni.createAnimation({
        ...options
      });
      this.currentStepAnimates = {};
      this.next = 0;
      this.$ = _this;
    }
    _nvuePushAnimates(type, args) {
      let aniObj = this.currentStepAnimates[this.next];
      let styles = {};
      if (!aniObj) {
        styles = {
          styles: {},
          config: {}
        };
      } else {
        styles = aniObj;
      }
      if (animateTypes1.includes(type)) {
        if (!styles.styles.transform) {
          styles.styles.transform = "";
        }
        let unit = "";
        if (type === "rotate") {
          unit = "deg";
        }
        styles.styles.transform += `${type}(${args + unit}) `;
      } else {
        styles.styles[type] = `${args}`;
      }
      this.currentStepAnimates[this.next] = styles;
    }
    _animateRun(styles = {}, config2 = {}) {
      let ref = this.$.$refs["ani"].ref;
      if (!ref)
        return;
      return new Promise((resolve, reject) => {
        nvueAnimation.transition(ref, {
          styles,
          ...config2
        }, (res) => {
          resolve();
        });
      });
    }
    _nvueNextAnimate(animates, step = 0, fn) {
      let obj = animates[step];
      if (obj) {
        let {
          styles,
          config: config2
        } = obj;
        this._animateRun(styles, config2).then(() => {
          step += 1;
          this._nvueNextAnimate(animates, step, fn);
        });
      } else {
        this.currentStepAnimates = {};
        typeof fn === "function" && fn();
        this.isEnd = true;
      }
    }
    step(config2 = {}) {
      this.animation.step(config2);
      return this;
    }
    run(fn) {
      this.$.animationData = this.animation.export();
      this.$.timer = setTimeout(() => {
        typeof fn === "function" && fn();
      }, this.$.durationTime);
    }
  }
  const animateTypes1 = [
    "matrix",
    "matrix3d",
    "rotate",
    "rotate3d",
    "rotateX",
    "rotateY",
    "rotateZ",
    "scale",
    "scale3d",
    "scaleX",
    "scaleY",
    "scaleZ",
    "skew",
    "skewX",
    "skewY",
    "translate",
    "translate3d",
    "translateX",
    "translateY",
    "translateZ"
  ];
  const animateTypes2 = ["opacity", "backgroundColor"];
  const animateTypes3 = ["width", "height", "left", "right", "top", "bottom"];
  animateTypes1.concat(animateTypes2, animateTypes3).forEach((type) => {
    MPAnimation.prototype[type] = function(...args) {
      this.animation[type](...args);
      return this;
    };
  });
  function createAnimation(option, _this) {
    if (!_this)
      return;
    clearTimeout(_this.timer);
    return new MPAnimation(option, _this);
  }
  const _sfc_main$7 = {
    name: "uniTransition",
    emits: ["click", "change"],
    props: {
      show: {
        type: Boolean,
        default: false
      },
      modeClass: {
        type: [Array, String],
        default() {
          return "fade";
        }
      },
      duration: {
        type: Number,
        default: 300
      },
      styles: {
        type: Object,
        default() {
          return {};
        }
      },
      customClass: {
        type: String,
        default: ""
      },
      onceRender: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        isShow: false,
        transform: "",
        opacity: 1,
        animationData: {},
        durationTime: 300,
        config: {}
      };
    },
    watch: {
      show: {
        handler(newVal) {
          if (newVal) {
            this.open();
          } else {
            if (this.isShow) {
              this.close();
            }
          }
        },
        immediate: true
      }
    },
    computed: {
      // 生成样式数据
      stylesObject() {
        let styles = {
          ...this.styles,
          "transition-duration": this.duration / 1e3 + "s"
        };
        let transform = "";
        for (let i2 in styles) {
          let line = this.toLine(i2);
          transform += line + ":" + styles[i2] + ";";
        }
        return transform;
      },
      // 初始化动画条件
      transformStyles() {
        return "transform:" + this.transform + ";opacity:" + this.opacity + ";" + this.stylesObject;
      }
    },
    created() {
      this.config = {
        duration: this.duration,
        timingFunction: "ease",
        transformOrigin: "50% 50%",
        delay: 0
      };
      this.durationTime = this.duration;
    },
    methods: {
      /**
       *  ref 触发 初始化动画
       */
      init(obj = {}) {
        if (obj.duration) {
          this.durationTime = obj.duration;
        }
        this.animation = createAnimation(Object.assign(this.config, obj), this);
      },
      /**
       * 点击组件触发回调
       */
      onClick() {
        this.$emit("click", {
          detail: this.isShow
        });
      },
      /**
       * ref 触发 动画分组
       * @param {Object} obj
       */
      step(obj, config2 = {}) {
        if (!this.animation)
          return;
        for (let i2 in obj) {
          try {
            if (typeof obj[i2] === "object") {
              this.animation[i2](...obj[i2]);
            } else {
              this.animation[i2](obj[i2]);
            }
          } catch (e2) {
            formatAppLog("error", "at node_modules/@dcloudio/uni-ui/lib/uni-transition/uni-transition.vue:148", `方法 ${i2} 不存在`);
          }
        }
        this.animation.step(config2);
        return this;
      },
      /**
       *  ref 触发 执行动画
       */
      run(fn) {
        if (!this.animation)
          return;
        this.animation.run(fn);
      },
      // 开始过度动画
      open() {
        clearTimeout(this.timer);
        this.transform = "";
        this.isShow = true;
        let { opacity, transform } = this.styleInit(false);
        if (typeof opacity !== "undefined") {
          this.opacity = opacity;
        }
        this.transform = transform;
        this.$nextTick(() => {
          this.timer = setTimeout(() => {
            this.animation = createAnimation(this.config, this);
            this.tranfromInit(false).step();
            this.animation.run();
            this.$emit("change", {
              detail: this.isShow
            });
          }, 20);
        });
      },
      // 关闭过度动画
      close(type) {
        if (!this.animation)
          return;
        this.tranfromInit(true).step().run(() => {
          this.isShow = false;
          this.animationData = null;
          this.animation = null;
          let { opacity, transform } = this.styleInit(false);
          this.opacity = opacity || 1;
          this.transform = transform;
          this.$emit("change", {
            detail: this.isShow
          });
        });
      },
      // 处理动画开始前的默认样式
      styleInit(type) {
        let styles = {
          transform: ""
        };
        let buildStyle = (type2, mode) => {
          if (mode === "fade") {
            styles.opacity = this.animationType(type2)[mode];
          } else {
            styles.transform += this.animationType(type2)[mode] + " ";
          }
        };
        if (typeof this.modeClass === "string") {
          buildStyle(type, this.modeClass);
        } else {
          this.modeClass.forEach((mode) => {
            buildStyle(type, mode);
          });
        }
        return styles;
      },
      // 处理内置组合动画
      tranfromInit(type) {
        let buildTranfrom = (type2, mode) => {
          let aniNum = null;
          if (mode === "fade") {
            aniNum = type2 ? 0 : 1;
          } else {
            aniNum = type2 ? "-100%" : "0";
            if (mode === "zoom-in") {
              aniNum = type2 ? 0.8 : 1;
            }
            if (mode === "zoom-out") {
              aniNum = type2 ? 1.2 : 1;
            }
            if (mode === "slide-right") {
              aniNum = type2 ? "100%" : "0";
            }
            if (mode === "slide-bottom") {
              aniNum = type2 ? "100%" : "0";
            }
          }
          this.animation[this.animationMode()[mode]](aniNum);
        };
        if (typeof this.modeClass === "string") {
          buildTranfrom(type, this.modeClass);
        } else {
          this.modeClass.forEach((mode) => {
            buildTranfrom(type, mode);
          });
        }
        return this.animation;
      },
      animationType(type) {
        return {
          fade: type ? 0 : 1,
          "slide-top": `translateY(${type ? "0" : "-100%"})`,
          "slide-right": `translateX(${type ? "0" : "100%"})`,
          "slide-bottom": `translateY(${type ? "0" : "100%"})`,
          "slide-left": `translateX(${type ? "0" : "-100%"})`,
          "zoom-in": `scaleX(${type ? 1 : 0.8}) scaleY(${type ? 1 : 0.8})`,
          "zoom-out": `scaleX(${type ? 1 : 1.2}) scaleY(${type ? 1 : 1.2})`
        };
      },
      // 内置动画类型与实际动画对应字典
      animationMode() {
        return {
          fade: "opacity",
          "slide-top": "translateY",
          "slide-right": "translateX",
          "slide-bottom": "translateY",
          "slide-left": "translateX",
          "zoom-in": "scale",
          "zoom-out": "scale"
        };
      },
      // 驼峰转中横线
      toLine(name) {
        return name.replace(/([A-Z])/g, "-$1").toLowerCase();
      }
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.withDirectives((vue.openBlock(), vue.createElementBlock("view", {
      ref: "ani",
      animation: $data.animationData,
      class: vue.normalizeClass($props.customClass),
      style: vue.normalizeStyle($options.transformStyles),
      onClick: _cache[0] || (_cache[0] = (...args) => $options.onClick && $options.onClick(...args))
    }, [
      vue.renderSlot(_ctx.$slots, "default")
    ], 14, ["animation"])), [
      [vue.vShow, $data.isShow]
    ]);
  }
  const __easycom_0 = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__file", "D:/vue/skilio-uni-app/node_modules/@dcloudio/uni-ui/lib/uni-transition/uni-transition.vue"]]);
  const _sfc_main$6 = {
    name: "uniPopup",
    components: {},
    emits: ["change", "maskClick"],
    props: {
      // 开启动画
      animation: {
        type: Boolean,
        default: true
      },
      // 弹出层类型，可选值，top: 顶部弹出层；bottom：底部弹出层；center：全屏弹出层
      // message: 消息提示 ; dialog : 对话框
      type: {
        type: String,
        default: "center"
      },
      // maskClick
      isMaskClick: {
        type: Boolean,
        default: null
      },
      // TODO 2 个版本后废弃属性 ，使用 isMaskClick
      maskClick: {
        type: Boolean,
        default: null
      },
      backgroundColor: {
        type: String,
        default: "none"
      },
      safeArea: {
        type: Boolean,
        default: true
      },
      maskBackgroundColor: {
        type: String,
        default: "rgba(0, 0, 0, 0.4)"
      },
      borderRadius: {
        type: String
      }
    },
    watch: {
      /**
       * 监听type类型
       */
      type: {
        handler: function(type) {
          if (!this.config[type])
            return;
          this[this.config[type]](true);
        },
        immediate: true
      },
      isDesktop: {
        handler: function(newVal) {
          if (!this.config[newVal])
            return;
          this[this.config[this.type]](true);
        },
        immediate: true
      },
      /**
       * 监听遮罩是否可点击
       * @param {Object} val
       */
      maskClick: {
        handler: function(val) {
          this.mkclick = val;
        },
        immediate: true
      },
      isMaskClick: {
        handler: function(val) {
          this.mkclick = val;
        },
        immediate: true
      },
      // H5 下禁止底部滚动
      showPopup(show) {
      }
    },
    data() {
      return {
        duration: 300,
        ani: [],
        showPopup: false,
        showTrans: false,
        popupWidth: 0,
        popupHeight: 0,
        config: {
          top: "top",
          bottom: "bottom",
          center: "center",
          left: "left",
          right: "right",
          message: "top",
          dialog: "center",
          share: "bottom"
        },
        maskClass: {
          position: "fixed",
          bottom: 0,
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: "rgba(0, 0, 0, 0.4)"
        },
        transClass: {
          backgroundColor: "transparent",
          borderRadius: this.borderRadius || "0",
          position: "fixed",
          left: 0,
          right: 0
        },
        maskShow: true,
        mkclick: true,
        popupstyle: "top"
      };
    },
    computed: {
      getStyles() {
        let res = { backgroundColor: this.bg };
        if (this.borderRadius || "0") {
          res = Object.assign(res, { borderRadius: this.borderRadius });
        }
        return res;
      },
      isDesktop() {
        return this.popupWidth >= 500 && this.popupHeight >= 500;
      },
      bg() {
        if (this.backgroundColor === "" || this.backgroundColor === "none") {
          return "transparent";
        }
        return this.backgroundColor;
      }
    },
    mounted() {
      const fixSize = () => {
        const {
          windowWidth,
          windowHeight,
          windowTop,
          safeArea,
          screenHeight,
          safeAreaInsets
        } = uni.getSystemInfoSync();
        this.popupWidth = windowWidth;
        this.popupHeight = windowHeight + (windowTop || 0);
        if (safeArea && this.safeArea) {
          this.safeAreaInsets = safeAreaInsets.bottom;
        } else {
          this.safeAreaInsets = 0;
        }
      };
      fixSize();
    },
    // TODO vue3
    unmounted() {
      this.setH5Visible();
    },
    activated() {
      this.setH5Visible(!this.showPopup);
    },
    deactivated() {
      this.setH5Visible(true);
    },
    created() {
      if (this.isMaskClick === null && this.maskClick === null) {
        this.mkclick = true;
      } else {
        this.mkclick = this.isMaskClick !== null ? this.isMaskClick : this.maskClick;
      }
      if (this.animation) {
        this.duration = 300;
      } else {
        this.duration = 0;
      }
      this.messageChild = null;
      this.clearPropagation = false;
      this.maskClass.backgroundColor = this.maskBackgroundColor;
    },
    methods: {
      setH5Visible(visible = true) {
      },
      /**
       * 公用方法，不显示遮罩层
       */
      closeMask() {
        this.maskShow = false;
      },
      /**
       * 公用方法，遮罩层禁止点击
       */
      disableMask() {
        this.mkclick = false;
      },
      // TODO nvue 取消冒泡
      clear(e2) {
        e2.stopPropagation();
        this.clearPropagation = true;
      },
      open(direction) {
        if (this.showPopup) {
          return;
        }
        let innerType = ["top", "center", "bottom", "left", "right", "message", "dialog", "share"];
        if (!(direction && innerType.indexOf(direction) !== -1)) {
          direction = this.type;
        }
        if (!this.config[direction]) {
          formatAppLog("error", "at node_modules/@dcloudio/uni-ui/lib/uni-popup/uni-popup.vue:310", "缺少类型：", direction);
          return;
        }
        this[this.config[direction]]();
        this.$emit("change", {
          show: true,
          type: direction
        });
      },
      close(type) {
        this.showTrans = false;
        this.$emit("change", {
          show: false,
          type: this.type
        });
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
          this.showPopup = false;
        }, 300);
      },
      // TODO 处理冒泡事件，头条的冒泡事件有问题 ，先这样兼容
      touchstart() {
        this.clearPropagation = false;
      },
      onTap() {
        if (this.clearPropagation) {
          this.clearPropagation = false;
          return;
        }
        this.$emit("maskClick");
        if (!this.mkclick)
          return;
        this.close();
      },
      /**
       * 顶部弹出样式处理
       */
      top(type) {
        this.popupstyle = this.isDesktop ? "fixforpc-top" : "top";
        this.ani = ["slide-top"];
        this.transClass = {
          position: "fixed",
          left: 0,
          right: 0,
          backgroundColor: this.bg,
          borderRadius: this.borderRadius || "0"
        };
        if (type)
          return;
        this.showPopup = true;
        this.showTrans = true;
        this.$nextTick(() => {
          this.showPoptrans();
          if (this.messageChild && this.type === "message") {
            this.messageChild.timerClose();
          }
        });
      },
      /**
       * 底部弹出样式处理
       */
      bottom(type) {
        this.popupstyle = "bottom";
        this.ani = ["slide-bottom"];
        this.transClass = {
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          paddingBottom: this.safeAreaInsets + "px",
          backgroundColor: this.bg,
          borderRadius: this.borderRadius || "0"
        };
        if (type)
          return;
        this.showPoptrans();
      },
      /**
       * 中间弹出样式处理
       */
      center(type) {
        this.popupstyle = "center";
        this.ani = ["zoom-out", "fade"];
        this.transClass = {
          position: "fixed",
          display: "flex",
          flexDirection: "column",
          bottom: 0,
          left: 0,
          right: 0,
          top: 0,
          justifyContent: "center",
          alignItems: "center",
          borderRadius: this.borderRadius || "0"
        };
        if (type)
          return;
        this.showPoptrans();
      },
      left(type) {
        this.popupstyle = "left";
        this.ani = ["slide-left"];
        this.transClass = {
          position: "fixed",
          left: 0,
          bottom: 0,
          top: 0,
          backgroundColor: this.bg,
          borderRadius: this.borderRadius || "0",
          display: "flex",
          flexDirection: "column"
        };
        if (type)
          return;
        this.showPoptrans();
      },
      right(type) {
        this.popupstyle = "right";
        this.ani = ["slide-right"];
        this.transClass = {
          position: "fixed",
          bottom: 0,
          right: 0,
          top: 0,
          backgroundColor: this.bg,
          borderRadius: this.borderRadius || "0",
          display: "flex",
          flexDirection: "column"
        };
        if (type)
          return;
        this.showPoptrans();
      },
      showPoptrans() {
        this.$nextTick(() => {
          this.showPopup = true;
          this.showTrans = true;
        });
      }
    }
  };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_transition = resolveEasycom(vue.resolveDynamicComponent("uni-transition"), __easycom_0);
    return $data.showPopup ? (vue.openBlock(), vue.createElementBlock(
      "view",
      {
        key: 0,
        class: vue.normalizeClass(["uni-popup", [$data.popupstyle, $options.isDesktop ? "fixforpc-z-index" : ""]])
      },
      [
        vue.createElementVNode(
          "view",
          {
            onTouchstart: _cache[1] || (_cache[1] = (...args) => $options.touchstart && $options.touchstart(...args))
          },
          [
            $data.maskShow ? (vue.openBlock(), vue.createBlock(_component_uni_transition, {
              key: "1",
              name: "mask",
              "mode-class": "fade",
              styles: $data.maskClass,
              duration: $data.duration,
              show: $data.showTrans,
              onClick: $options.onTap
            }, null, 8, ["styles", "duration", "show", "onClick"])) : vue.createCommentVNode("v-if", true),
            vue.createVNode(_component_uni_transition, {
              key: "2",
              "mode-class": $data.ani,
              name: "content",
              styles: $data.transClass,
              duration: $data.duration,
              show: $data.showTrans,
              onClick: $options.onTap
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode(
                  "view",
                  {
                    class: vue.normalizeClass(["uni-popup__wrapper", [$data.popupstyle]]),
                    style: vue.normalizeStyle($options.getStyles),
                    onClick: _cache[0] || (_cache[0] = (...args) => $options.clear && $options.clear(...args))
                  },
                  [
                    vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
                  ],
                  6
                  /* CLASS, STYLE */
                )
              ]),
              _: 3
              /* FORWARDED */
            }, 8, ["mode-class", "styles", "duration", "show", "onClick"])
          ],
          32
          /* NEED_HYDRATION */
        )
      ],
      2
      /* CLASS */
    )) : vue.createCommentVNode("v-if", true);
  }
  const __easycom_1 = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-7db519c7"], ["__file", "D:/vue/skilio-uni-app/node_modules/@dcloudio/uni-ui/lib/uni-popup/uni-popup.vue"]]);
  function getAllProvinces() {
    return commonGet("/region/provinces");
  }
  function getCitiesByProvinceId(provinceId) {
    return commonGet(`/region/cities/${provinceId}`);
  }
  function getAreasByCityId(cityId) {
    return commonGet(`/region/areas/${cityId}`);
  }
  function getStreetsByAreaId(areaId) {
    return commonGet(`/region/streets/${areaId}`);
  }
  function getCascadeRegions() {
    return commonGet("/region/cascade");
  }
  const _sfc_main$5 = {
    __name: "settings",
    setup(__props, { expose: __expose }) {
      __expose();
      const activeTab = vue.ref("profile-settings");
      const paymentTypeIndex = vue.ref(0);
      const menuItems = [
        { id: "profile-settings", title: "个人资料", icon: "person" },
        { id: "account-settings", title: "账号安全", icon: "shield" },
        { id: "notification-settings", title: "通知设置", icon: "notification" },
        { id: "privacy-settings", title: "隐私设置", icon: "locked" },
        { id: "payment-settings", title: "支付方式", icon: "wallet" }
      ];
      const regionArray = vue.ref([[], [], [], []]);
      const regionIndex = vue.ref([0, 0, 0, 0]);
      const regionSelected = vue.ref("");
      const regionData = vue.ref({
        provinces: [],
        // 省份数据
        cities: {},
        // 城市数据，格式: { provinceId: [cities] }
        areas: {},
        // 区域数据，格式: { cityId: [areas] }
        streets: {}
        // 街道数据，格式: { areaId: [streets] }
      });
      const securityData = vue.reactive({
        newPassword: "",
        confirmPassword: "",
        twoFactorEnabled: false
      });
      const passwordPopup = vue.ref(null);
      const passwordData = vue.reactive({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
        email: "",
        verificationCode: "",
        verificationId: null,
        countdown: 0
      });
      const notificationOptions = vue.reactive([
        { title: "系统通知", desc: "接收系统更新、维护和重要公告", checked: true },
        { title: "匹配提醒", desc: "有新的技能匹配时通知我", checked: true },
        { title: "消息通知", desc: "收到新消息时通知我", checked: true },
        { title: "活动推送", desc: "接收平台活动和优惠信息", checked: false },
        { title: "邮件订阅", desc: "通过邮件接收平台更新和周报", checked: false }
      ]);
      const privacyOptions = vue.reactive([
        { title: "个人资料可见性", desc: "允许其他用户查看我的个人资料", checked: true },
        { title: "在线状态", desc: "向其他用户显示我的在线状态", checked: true },
        { title: "搜索可见性", desc: "允许其他用户通过搜索找到我", checked: true },
        { title: "技能展示", desc: "公开展示我的技能和评分", checked: true }
      ]);
      const paymentTypes = ["银行卡", "支付宝", "微信支付"];
      const paymentMethods = vue.reactive([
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
      const newPayment = vue.reactive({
        account: "",
        cardholder: "",
        phone: ""
      });
      const switchTab = (tabId) => {
        activeTab.value = tabId;
      };
      const saveSettings = async () => {
        try {
          let dataToUpdate = {};
          if (activeTab.value === "profile-settings") {
            dataToUpdate = {
              name: formData.name,
              bio: formData.bio,
              location: formData.location,
              personalUrl: formData.personalUrl,
              avatarUrl: formData.avatarUrl
            };
          } else if (activeTab.value === "account-settings") {
            dataToUpdate = {
              email: formData.email,
              phone: formData.phone
            };
            if (securityData.newPassword && securityData.newPassword === securityData.confirmPassword) {
              dataToUpdate.password = securityData.newPassword;
            } else if (securityData.newPassword) {
              uni.showToast({
                title: "两次密码输入不一致",
                icon: "none"
              });
              return;
            }
            dataToUpdate.twoFactorEnabled = securityData.twoFactorEnabled;
          } else if (activeTab.value === "notification-settings") {
            dataToUpdate.notificationSettings = notificationOptions.map((option) => ({
              type: option.title,
              enabled: option.checked
            }));
          } else if (activeTab.value === "privacy-settings") {
            dataToUpdate.privacySettings = privacyOptions.map((option) => ({
              type: option.title,
              enabled: option.checked
            }));
          }
          const res = await updateUserInfo(dataToUpdate);
          if (res && res.code === 1) {
            const updatedUserInfo = await getUserInfo(true);
            uni.setStorageSync("userInfo", updatedUserInfo);
            uni.$emit("userInfoUpdated", updatedUserInfo);
            uni.showToast({
              title: "设置已保存！",
              icon: "success"
            });
          } else {
            uni.showToast({
              title: (res == null ? void 0 : res.msg) || "保存失败，请重试",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/settings/settings.vue:428", "保存设置失败:", error);
          uni.showToast({
            title: "保存失败，请检查网络连接",
            icon: "none"
          });
        }
      };
      const cancelEdit = () => {
        uni.navigateBack({
          delta: 1
        });
      };
      const deleteAccount = () => {
        uni.showModal({
          title: "确认注销",
          content: "您确定要注销账号吗？此操作不可逆，所有数据将被永久删除。",
          success: (res) => {
            if (res.confirm) {
              uni.showToast({
                title: "申请已提交",
                icon: "success"
              });
            }
          }
        });
      };
      const toggleTwoFactor = (e2) => {
        securityData.twoFactorEnabled = e2.detail.value;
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
      const onPaymentTypeChange = (e2) => {
        paymentTypeIndex.value = e2.detail.value;
      };
      const unbindPayment = (index) => {
        paymentMethods.splice(index, 1);
      };
      const addPaymentMethod = () => {
        uni.showToast({
          title: "添加成功",
          icon: "success"
        });
      };
      const changeAvatar = () => {
        uni.chooseImage({
          count: 1,
          sizeType: ["original", "compressed"],
          sourceType: ["album"],
          success: function(res) {
            const tempFilePaths = res.tempFilePaths;
            updateAvatar(tempFilePaths[0]).then((response) => {
              if (response && response.code === 1) {
                const imageUrl = response.data;
                formatAppLog("log", "at pages/settings/settings.vue:513", "头像上传成功:", imageUrl);
                formData.avatarUrl = imageUrl;
                return getUserInfo(true);
              } else {
                throw new Error((response == null ? void 0 : response.msg) || "上传失败");
              }
            }).then((userInfo) => {
              uni.setStorageSync("userInfo", userInfo);
              uni.$emit("userInfoUpdated", userInfo);
              uni.showToast({
                title: "头像更新成功",
                icon: "success"
              });
            }).catch((error) => {
              formatAppLog("error", "at pages/settings/settings.vue:538", "头像上传失败:", error);
              uni.showToast({
                title: error.message || "上传失败，请重试",
                icon: "none"
              });
            });
          },
          fail: (error) => {
            formatAppLog("error", "at pages/settings/settings.vue:547", "选择图片失败:", error);
            uni.showToast({
              title: "选择图片失败",
              icon: "none"
            });
          }
        });
      };
      const initRegionData = async () => {
        try {
          const res = await getAllProvinces();
          formatAppLog("log", "at pages/settings/settings.vue:564", "省份数据响应:", res);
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
          formatAppLog("log", "at pages/settings/settings.vue:589", "尝试使用级联接口加载区域数据");
          await loadCascadeData();
        } catch (error) {
          formatAppLog("error", "at pages/settings/settings.vue:592", "初始化区域数据失败:", error);
          await loadCascadeData();
        }
      };
      const loadCascadeData = async () => {
        var _a, _b, _c;
        try {
          const res = await getCascadeRegions();
          formatAppLog("log", "at pages/settings/settings.vue:604", "级联数据响应:", res);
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
          formatAppLog("error", "at pages/settings/settings.vue:642", "加载级联数据失败:", error);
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
          const res = await getCitiesByProvinceId(provinceId);
          formatAppLog("log", "at pages/settings/settings.vue:685", `城市数据响应 (provinceId=${provinceId}):`, res);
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
          formatAppLog("error", "at pages/settings/settings.vue:709", "加载城市数据失败:", error);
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
          const res = await getAreasByCityId(cityId);
          formatAppLog("log", "at pages/settings/settings.vue:734", `区域数据响应 (cityId=${cityId}):`, res);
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
          formatAppLog("error", "at pages/settings/settings.vue:758", "加载区域数据失败:", error);
          regionArray.value[2] = [];
        }
      };
      const loadStreets = async (areaId) => {
        try {
          if (regionData.value.streets[areaId]) {
            regionArray.value[3] = regionData.value.streets[areaId];
            return;
          }
          const res = await getStreetsByAreaId(areaId);
          formatAppLog("log", "at pages/settings/settings.vue:777", `街道数据响应 (areaId=${areaId}):`, res);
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
          formatAppLog("error", "at pages/settings/settings.vue:796", "加载街道数据失败:", error);
          regionArray.value[3] = [];
        }
      };
      const regionColumnChange = async (e2) => {
        const { column, value } = e2.detail;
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
      const regionChange = (e2) => {
        const indexes = e2.detail.value;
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
      const formData = vue.reactive({
        id: "",
        name: "",
        username: "",
        phone: "",
        email: "",
        sex: "",
        idNumber: "",
        avatarUrl: "",
        bio: "",
        location: "",
        personalUrl: ""
      });
      const openPasswordModal = () => {
        passwordData.oldPassword = "";
        passwordData.newPassword = "";
        passwordData.confirmPassword = "";
        passwordData.email = formData.email || "";
        passwordData.verificationCode = "";
        passwordData.verificationId = null;
        passwordPopup.value.open();
      };
      const closePasswordModal = () => {
        passwordPopup.value.close();
      };
      const getVerificationCode = async () => {
        if (!passwordData.email) {
          uni.showToast({
            title: "请输入电子邮箱",
            icon: "none"
          });
          return;
        }
        try {
          const res = await sendVerificationCode(passwordData.email);
          if (res && res.code === 1) {
            passwordData.verificationId = res.data;
            passwordData.countdown = 60;
            const timer = setInterval(() => {
              passwordData.countdown--;
              if (passwordData.countdown <= 0) {
                clearInterval(timer);
              }
            }, 1e3);
            uni.showToast({
              title: "验证码已发送",
              icon: "success"
            });
          } else {
            uni.showToast({
              title: (res == null ? void 0 : res.msg) || "验证码发送失败",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/settings/settings.vue:942", "获取验证码失败:", error);
          uni.showToast({
            title: "验证码发送失败",
            icon: "none"
          });
        }
      };
      const changePassword = async () => {
        var _a;
        if (!passwordData.oldPassword) {
          uni.showToast({
            title: "请输入旧密码",
            icon: "none"
          });
          return;
        }
        if (!passwordData.newPassword) {
          uni.showToast({
            title: "请输入新密码",
            icon: "none"
          });
          return;
        }
        if (passwordData.newPassword !== passwordData.confirmPassword) {
          uni.showToast({
            title: "两次密码输入不一致",
            icon: "none"
          });
          return;
        }
        if (!passwordData.verificationCode) {
          uni.showToast({
            title: "请输入验证码",
            icon: "none"
          });
          return;
        }
        if (!passwordData.verificationId) {
          uni.showToast({
            title: "请先获取验证码",
            icon: "none"
          });
          return;
        }
        try {
          let data = {
            oldPassword: passwordData.oldPassword,
            newPassword: passwordData.newPassword,
            verificationId: passwordData.verificationId,
            verificationCode: passwordData.verificationCode
          };
          formatAppLog("log", "at pages/settings/settings.vue:1001", data);
          const res = await updatePassword(data);
          formatAppLog("log", "at pages/settings/settings.vue:1003", "密码修改响应:", res);
          if (res && (res.code === 1 || res.data && res.data.code === 1)) {
            uni.showToast({
              title: "密码修改成功，请重新登录",
              icon: "success",
              duration: 2e3
            });
            closePasswordModal();
            setTimeout(() => {
              uni.removeStorageSync("token");
              uni.removeStorageSync("userInfo");
              uni.reLaunch({
                url: "/pages/launch/launch"
              });
            }, 1500);
          } else {
            uni.showToast({
              title: res.msg || ((_a = res.data) == null ? void 0 : _a.msg) || "密码修改失败",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/settings/settings.vue:1034", "修改密码失败:", error);
          uni.showToast({
            title: "密码修改失败",
            icon: "none"
          });
        }
      };
      vue.onMounted(() => {
        const newUserInfo = uni.getStorageSync("userInfo");
        if (newUserInfo) {
          Object.assign(formData, newUserInfo);
        }
        initRegionData();
      });
      const __returned__ = { activeTab, paymentTypeIndex, menuItems, regionArray, regionIndex, regionSelected, regionData, securityData, passwordPopup, passwordData, notificationOptions, privacyOptions, paymentTypes, paymentMethods, newPayment, switchTab, saveSettings, cancelEdit, deleteAccount, toggleTwoFactor, toggleNotification, togglePrivacy, resetNotificationSettings, resetPrivacySettings, onPaymentTypeChange, unbindPayment, addPaymentMethod, changeAvatar, initRegionData, loadCascadeData, processRegionData, loadCities, loadAreas, loadStreets, regionColumnChange, regionChange, formData, openPasswordModal, closePasswordModal, getVerificationCode, changePassword, ref: vue.ref, reactive: vue.reactive, onMounted: vue.onMounted, get getAllProvinces() {
        return getAllProvinces;
      }, get getCitiesByProvinceId() {
        return getCitiesByProvinceId;
      }, get getAreasByCityId() {
        return getAreasByCityId;
      }, get getStreetsByAreaId() {
        return getStreetsByAreaId;
      }, get getCascadeRegions() {
        return getCascadeRegions;
      }, get getUserInfo() {
        return getUserInfo;
      }, get updateAvatarUrl() {
        return updateAvatarUrl;
      }, get updatePassword() {
        return updatePassword;
      }, get updateUserInfo() {
        return updateUserInfo;
      }, get updateAvatar() {
        return updateAvatar;
      }, get sendVerificationCode() {
        return sendVerificationCode;
      }, get config() {
        return config;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_0$2);
    const _component_uni_easyinput = resolveEasycom(vue.resolveDynamicComponent("uni-easyinput"), __easycom_1$1);
    const _component_uni_popup = resolveEasycom(vue.resolveDynamicComponent("uni-popup"), __easycom_1);
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 设置内容区 "),
      vue.createElementVNode("view", { class: "settings-container" }, [
        vue.createCommentVNode(" 设置菜单 "),
        vue.createElementVNode("scroll-view", {
          "scroll-x": "true",
          class: "settings-menu",
          "show-scrollbar": "false"
        }, [
          (vue.openBlock(), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.menuItems, (item, index) => {
              return vue.createElementVNode("view", {
                class: vue.normalizeClass(["settings-menu-item", { active: $setup.activeTab === item.id }]),
                key: index,
                onClick: ($event) => $setup.switchTab(item.id)
              }, [
                vue.createVNode(_component_uni_icons, {
                  type: item.icon,
                  size: "18",
                  color: $setup.activeTab === item.id ? "#4a6bff" : "#555"
                }, null, 8, ["type", "color"]),
                vue.createElementVNode(
                  "text",
                  null,
                  vue.toDisplayString(item.title),
                  1
                  /* TEXT */
                )
              ], 10, ["onClick"]);
            }),
            64
            /* STABLE_FRAGMENT */
          ))
        ]),
        vue.createCommentVNode(" 设置内容 "),
        vue.createElementVNode("view", { class: "settings-content" }, [
          vue.createCommentVNode(" 个人资料设置 "),
          $setup.activeTab === "profile-settings" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "settings-section"
          }, [
            vue.createElementVNode("view", { class: "settings-section-title" }, "个人资料设置"),
            vue.createCommentVNode(" 头像上传 "),
            vue.createElementVNode("view", { class: "avatar-upload" }, [
              vue.createElementVNode("view", {
                class: "avatar-preview",
                onClick: $setup.changeAvatar
              }, [
                vue.createElementVNode("image", {
                  src: $setup.formData.avatarUrl || "/static/profile/user.png",
                  mode: "aspectFill"
                }, null, 8, ["src"])
              ])
            ]),
            vue.createCommentVNode(" 基本信息 "),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "用户名"),
              vue.createVNode(_component_uni_easyinput, {
                disabled: "",
                modelValue: $setup.formData.username,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.formData.username = $event),
                placeholder: "请输入内容"
              }, null, 8, ["modelValue"])
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "昵称"),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  type: "text",
                  class: "form-input",
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.formData.name = $event),
                  placeholder: "请输入昵称"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.formData.name]
              ])
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "个人简介"),
              vue.withDirectives(vue.createElementVNode(
                "textarea",
                {
                  class: "form-textarea",
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.formData.bio = $event),
                  placeholder: "请输入个人简介"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.formData.bio]
              ]),
              vue.createElementVNode("text", { class: "form-helper" }, "简短介绍自己，让其他用户了解你的技能和兴趣")
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "所在地"),
              vue.createElementVNode("picker", {
                mode: "multiSelector",
                value: $setup.regionIndex,
                range: $setup.regionArray,
                "range-key": "name",
                onColumnchange: $setup.regionColumnChange,
                onChange: $setup.regionChange
              }, [
                vue.createElementVNode(
                  "view",
                  { class: "uni-input" },
                  vue.toDisplayString($setup.formData.location || "请选择所在地"),
                  1
                  /* TEXT */
                )
              ], 40, ["value", "range"])
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "个人主页"),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  type: "text",
                  class: "form-input",
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.formData.personalUrl = $event),
                  placeholder: "请输入个人主页"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.formData.personalUrl]
              ]),
              vue.createElementVNode("text", { class: "form-helper" }, "可以是你的GitHub、博客或其他社交媒体链接")
            ]),
            vue.createElementVNode("view", { class: "btn-actions" }, [
              vue.createElementVNode("button", {
                class: "btn btn-outline",
                onClick: $setup.cancelEdit
              }, "取消"),
              vue.createElementVNode("button", {
                class: "btn btn-primary",
                onClick: $setup.saveSettings
              }, "保存更改")
            ])
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 账号安全设置 "),
          $setup.activeTab === "account-settings" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "settings-section"
          }, [
            vue.createElementVNode("view", { class: "settings-section-title" }, "账号安全"),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "电子邮箱"),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  type: "text",
                  class: "form-input disabled-input",
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.formData.email = $event),
                  placeholder: "请输入电子邮箱",
                  disabled: ""
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.formData.email]
              ]),
              vue.createElementVNode("text", { class: "form-helper" }, "用于接收重要通知和找回密码")
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "手机号码"),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  type: "text",
                  class: "form-input disabled-input",
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.formData.phone = $event),
                  placeholder: "请输入手机号码",
                  disabled: ""
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.formData.phone]
              ]),
              vue.createElementVNode("text", { class: "form-helper" }, "用于账号验证和安全保护")
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("button", {
                class: "btn btn-primary",
                onClick: $setup.openPasswordModal
              }, "修改密码")
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("view", { class: "toggle-item" }, [
                vue.createElementVNode("view", { class: "toggle-info" }, [
                  vue.createElementVNode("text", { class: "toggle-title" }, "启用两步验证"),
                  vue.createElementVNode("text", { class: "toggle-desc" }, "使用手机验证码或认证应用增强账号安全")
                ]),
                vue.createElementVNode("switch", {
                  color: "#4a6bff",
                  checked: $setup.securityData.twoFactorEnabled,
                  onChange: $setup.toggleTwoFactor
                }, null, 40, ["checked"])
              ])
            ]),
            vue.createElementVNode("view", { class: "btn-actions" }, [
              vue.createElementVNode("button", {
                class: "btn btn-outline",
                onClick: $setup.cancelEdit
              }, "取消"),
              vue.createElementVNode("button", {
                class: "btn btn-primary",
                onClick: $setup.saveSettings
              }, "保存更改")
            ])
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 通知设置 "),
          $setup.activeTab === "notification-settings" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 2,
            class: "settings-section"
          }, [
            vue.createElementVNode("view", { class: "settings-section-title" }, "通知设置"),
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.notificationOptions, (option, index) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  class: "notification-option",
                  key: index
                }, [
                  vue.createElementVNode("view", { class: "notification-info" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "notification-title" },
                      vue.toDisplayString(option.title),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "text",
                      { class: "notification-desc" },
                      vue.toDisplayString(option.desc),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode("switch", {
                    color: "#4a6bff",
                    checked: option.checked,
                    onChange: (e2) => $setup.toggleNotification(index, e2.detail.value)
                  }, null, 40, ["checked", "onChange"])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            vue.createElementVNode("view", { class: "btn-actions" }, [
              vue.createElementVNode("button", {
                class: "btn btn-outline",
                onClick: $setup.resetNotificationSettings
              }, "恢复默认"),
              vue.createElementVNode("button", {
                class: "btn btn-primary",
                onClick: $setup.saveSettings
              }, "保存更改")
            ])
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 隐私设置 "),
          $setup.activeTab === "privacy-settings" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 3,
            class: "settings-section"
          }, [
            vue.createElementVNode("view", { class: "settings-section-title" }, "隐私设置"),
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.privacyOptions, (option, index) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  class: "notification-option",
                  key: index
                }, [
                  vue.createElementVNode("view", { class: "notification-info" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "notification-title" },
                      vue.toDisplayString(option.title),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "text",
                      { class: "notification-desc" },
                      vue.toDisplayString(option.desc),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode("switch", {
                    color: "#4a6bff",
                    checked: option.checked,
                    onChange: (e2) => $setup.togglePrivacy(index, e2.detail.value)
                  }, null, 40, ["checked", "onChange"])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            vue.createElementVNode("view", {
              class: "form-group",
              style: { "margin-top": "20rpx" }
            }, [
              vue.createElementVNode("text", { class: "form-label" }, "屏蔽列表"),
              vue.createElementVNode("view", { class: "block-list" }, [
                vue.createElementVNode("text", { class: "empty-hint" }, "您当前没有屏蔽任何用户")
              ])
            ]),
            vue.createElementVNode("view", { class: "btn-actions" }, [
              vue.createElementVNode("button", {
                class: "btn btn-outline",
                onClick: $setup.resetPrivacySettings
              }, "恢复默认"),
              vue.createElementVNode("button", {
                class: "btn btn-primary",
                onClick: $setup.saveSettings
              }, "保存更改")
            ])
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 支付方式设置 "),
          $setup.activeTab === "payment-settings" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 4,
            class: "settings-section"
          }, [
            vue.createElementVNode("view", { class: "settings-section-title" }, "支付方式"),
            vue.createElementVNode("view", { class: "payment-section" }, [
              vue.createElementVNode("text", { class: "payment-section-subtitle" }, "已绑定的支付方式"),
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($setup.paymentMethods, (payment, index) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    class: "payment-item",
                    key: index
                  }, [
                    vue.createElementVNode("view", { class: "payment-info" }, [
                      vue.createVNode(_component_uni_icons, {
                        type: payment.icon,
                        size: "24",
                        color: payment.color
                      }, null, 8, ["type", "color"]),
                      vue.createElementVNode("view", { class: "payment-text" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "payment-name" },
                          vue.toDisplayString(payment.name),
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode(
                          "text",
                          { class: "payment-account" },
                          vue.toDisplayString(payment.account),
                          1
                          /* TEXT */
                        )
                      ])
                    ]),
                    vue.createElementVNode("button", {
                      class: "btn btn-small btn-outline",
                      onClick: ($event) => $setup.unbindPayment(index)
                    }, "解除绑定", 8, ["onClick"])
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]),
            vue.createElementVNode("view", {
              class: "payment-section",
              style: { "margin-top": "20rpx" }
            }, [
              vue.createElementVNode("text", { class: "payment-section-subtitle" }, "添加新的支付方式"),
              vue.createElementVNode("view", { class: "form-group" }, [
                vue.createElementVNode("text", { class: "form-label" }, "支付方式类型"),
                vue.createElementVNode("picker", {
                  value: $setup.paymentTypeIndex,
                  range: $setup.paymentTypes,
                  onChange: $setup.onPaymentTypeChange
                }, [
                  vue.createElementVNode(
                    "view",
                    { class: "uni-input" },
                    vue.toDisplayString($setup.paymentTypes[$setup.paymentTypeIndex]),
                    1
                    /* TEXT */
                  )
                ], 40, ["value"])
              ]),
              vue.createElementVNode("view", { class: "form-group" }, [
                vue.createElementVNode("text", { class: "form-label" }, "账户信息"),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    type: "text",
                    class: "form-input",
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.newPayment.account = $event),
                    placeholder: "输入账号或卡号"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.newPayment.account]
                ])
              ]),
              vue.createElementVNode("view", { class: "form-group" }, [
                vue.createElementVNode("text", { class: "form-label" }, "持卡人姓名"),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    type: "text",
                    class: "form-input",
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.newPayment.cardholder = $event),
                    placeholder: "输入持卡人姓名"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.newPayment.cardholder]
                ])
              ]),
              vue.createElementVNode("view", { class: "form-group" }, [
                vue.createElementVNode("text", { class: "form-label" }, "手机号码"),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    type: "text",
                    class: "form-input",
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.newPayment.phone = $event),
                    placeholder: "输入手机号码"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.newPayment.phone]
                ])
              ])
            ]),
            vue.createElementVNode("view", { class: "btn-actions" }, [
              vue.createElementVNode("button", {
                class: "btn btn-outline",
                onClick: $setup.cancelEdit
              }, "取消"),
              vue.createElementVNode("button", {
                class: "btn btn-primary",
                onClick: $setup.addPaymentMethod
              }, "添加支付方式")
            ])
          ])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" 账号注销区域 "),
          vue.createElementVNode("view", { class: "settings-section danger-section" }, [
            vue.createElementVNode("view", { class: "settings-section-title danger-title" }, "账号注销"),
            vue.createElementVNode("text", { class: "danger-desc" }, "注销账号将永久删除您的所有数据，包括个人资料、技能记录和交易历史。此操作不可逆，请谨慎操作。"),
            vue.createElementVNode("view", {
              class: "btn-actions",
              style: { "justify-content": "flex-start" }
            }, [
              vue.createElementVNode("button", {
                class: "btn btn-danger",
                onClick: $setup.deleteAccount
              }, "申请注销账号")
            ])
          ])
        ])
      ]),
      vue.createCommentVNode(" 修改密码弹窗 "),
      vue.createVNode(
        _component_uni_popup,
        {
          ref: "passwordPopup",
          type: "center"
        },
        {
          default: vue.withCtx(() => [
            vue.createElementVNode("view", { class: "modal-container" }, [
              vue.createElementVNode("view", { class: "modal-header" }, [
                vue.createElementVNode("text", { class: "modal-title" }, "修改密码"),
                vue.createVNode(_component_uni_icons, {
                  type: "close",
                  size: "24",
                  onClick: $setup.closePasswordModal
                })
              ]),
              vue.createElementVNode("view", { class: "modal-body" }, [
                vue.createElementVNode("view", { class: "form-group" }, [
                  vue.createElementVNode("text", { class: "form-label" }, "旧密码"),
                  vue.withDirectives(vue.createElementVNode(
                    "input",
                    {
                      type: "password",
                      class: "form-input",
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.passwordData.oldPassword = $event),
                      placeholder: "请输入旧密码"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vue.vModelText, $setup.passwordData.oldPassword]
                  ])
                ]),
                vue.createElementVNode("view", { class: "form-group" }, [
                  vue.createElementVNode("text", { class: "form-label" }, "新密码"),
                  vue.withDirectives(vue.createElementVNode(
                    "input",
                    {
                      type: "password",
                      class: "form-input",
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.passwordData.newPassword = $event),
                      placeholder: "请输入新密码"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vue.vModelText, $setup.passwordData.newPassword]
                  ])
                ]),
                vue.createElementVNode("view", { class: "form-group" }, [
                  vue.createElementVNode("text", { class: "form-label" }, "确认新密码"),
                  vue.withDirectives(vue.createElementVNode(
                    "input",
                    {
                      type: "password",
                      class: "form-input",
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => $setup.passwordData.confirmPassword = $event),
                      placeholder: "请再次输入新密码"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vue.vModelText, $setup.passwordData.confirmPassword]
                  ])
                ]),
                vue.createElementVNode("view", { class: "form-group" }, [
                  vue.createElementVNode("text", { class: "form-label" }, "电子邮箱"),
                  vue.withDirectives(vue.createElementVNode(
                    "input",
                    {
                      type: "text",
                      class: "form-input disabled-input",
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => $setup.passwordData.email = $event),
                      placeholder: "请输入电子邮箱",
                      disabled: ""
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vue.vModelText, $setup.passwordData.email]
                  ])
                ]),
                vue.createElementVNode("view", { class: "form-group verification-code-group" }, [
                  vue.createElementVNode("text", { class: "form-label" }, "验证码"),
                  vue.createElementVNode("view", { class: "verification-code-container" }, [
                    vue.withDirectives(vue.createElementVNode(
                      "input",
                      {
                        type: "text",
                        class: "form-input verification-input",
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => $setup.passwordData.verificationCode = $event),
                        placeholder: "请输入验证码"
                      },
                      null,
                      512
                      /* NEED_PATCH */
                    ), [
                      [vue.vModelText, $setup.passwordData.verificationCode]
                    ]),
                    vue.createElementVNode("button", {
                      class: "btn verification-btn",
                      disabled: $setup.passwordData.countdown > 0,
                      onClick: $setup.getVerificationCode
                    }, vue.toDisplayString($setup.passwordData.countdown > 0 ? `${$setup.passwordData.countdown}秒后重试` : "获取验证码"), 9, ["disabled"])
                  ])
                ])
              ]),
              vue.createElementVNode("view", { class: "modal-footer" }, [
                vue.createElementVNode("button", {
                  class: "btn btn-outline",
                  onClick: $setup.closePasswordModal
                }, "取消"),
                vue.createElementVNode("button", {
                  class: "btn btn-primary",
                  onClick: $setup.changePassword
                }, "确认修改")
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        },
        512
        /* NEED_PATCH */
      )
    ]);
  }
  const PagesSettingsSettings = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__file", "D:/vue/skilio-uni-app/pages/settings/settings.vue"]]);
  const _sfc_main$4 = {
    __name: "achievements",
    setup(__props, { expose: __expose }) {
      __expose();
      const stats = vue.reactive({
        totalUnlocked: "0/0",
        achievementLevel: 0,
        totalRewards: 0
      });
      const allAchievements = vue.ref([]);
      const userAchievements = vue.ref([]);
      const mergedAchievements = vue.computed(() => {
        const userAchievementMap = {};
        userAchievements.value.forEach((ua) => {
          userAchievementMap[ua.achievementId] = ua;
        });
        return allAchievements.value.map((achievement) => {
          const userAchievement = userAchievementMap[achievement.id];
          if (userAchievement) {
            let iconUrl = achievement.iconUrl || userAchievement.iconUrl;
            if (iconUrl && typeof iconUrl === "string" && !iconUrl.startsWith("http")) {
              const baseUrl2 = "";
              if (iconUrl.startsWith("/")) {
                iconUrl = baseUrl2 + iconUrl;
              } else {
                iconUrl = baseUrl2 + "/" + iconUrl;
              }
            }
            formatAppLog("log", "at pages/achievements/achievements.vue:155", `处理成就图标: ${achievement.name}, 图标URL: ${iconUrl}`);
            return {
              id: achievement.id,
              title: achievement.name,
              description: achievement.description,
              icon: iconUrl || getDefaultIconForType(achievement.type),
              isCompleted: userAchievement.isCompleted || 0,
              current: userAchievement.completionProgress || 0,
              total: achievement.unlockConditions || 100,
              progressPercent: userAchievement.isCompleted === 1 ? 100 : Math.min(Math.round((userAchievement.completionProgress || 0) / (achievement.unlockConditions || 100) * 100), 99),
              reward: achievement.skillcoinReward || 0,
              date: userAchievement.isCompleted === 1 ? (/* @__PURE__ */ new Date()).toISOString().split("T")[0] : void 0,
              // 使用当前日期作为完成日期
              status: userAchievement.isCompleted === 1 ? "已完成" : `进行中 (${userAchievement.completionProgress || 0}/${achievement.unlockConditions || 100})`
            };
          } else {
            return {
              id: achievement.id,
              title: achievement.name,
              description: achievement.description,
              icon: "lock",
              // 锁定图标
              isCompleted: 0,
              current: 0,
              total: achievement.unlockConditions || 100,
              progressPercent: 0,
              reward: achievement.skillcoinReward || 0,
              status: `未开始 (0/${achievement.unlockConditions || 100})`
            };
          }
        }).sort((a2, b2) => {
          if (a2.isCompleted !== b2.isCompleted) {
            return b2.isCompleted - a2.isCompleted;
          }
          if (a2.current !== b2.current) {
            return b2.current - a2.current;
          }
          return a2.id - b2.id;
        });
      });
      function getDefaultIconForType(type) {
        if (!type)
          return "star-filled";
        const typeLower = typeof type === "string" ? type.toLowerCase() : "";
        const typeIconMap = {
          "beginner": "beginner",
          "social": "social",
          "knowledge": "knowledge",
          "rating": "rating",
          "teacher": "teacher",
          "learning": "learning"
        };
        return typeIconMap[typeLower] || "star-filled";
      }
      const completedAchievements = vue.computed(() => {
        return mergedAchievements.value.filter((item) => item.isCompleted === 1);
      });
      const inProgressAchievements = vue.computed(() => {
        return mergedAchievements.value.filter((item) => item.isCompleted === 0 && item.current > 0);
      });
      const lockedAchievements = vue.computed(() => {
        return mergedAchievements.value.filter((item) => item.isCompleted === 0 && item.current === 0);
      });
      const loading = vue.ref(true);
      const error = vue.ref(false);
      function iconNameFromUrl(url) {
        if (!url)
          return "star-filled";
        try {
          if (typeof url === "string" && (url.startsWith("http://") || url.startsWith("https://"))) {
            return url;
          }
          return url;
        } catch (e2) {
          formatAppLog("error", "at pages/achievements/achievements.vue:255", "处理图标URL失败:", e2);
          return "star-filled";
        }
      }
      function calculateStats() {
        const completed = userAchievements.value.filter((item) => item.isCompleted === 1).length;
        const total = allAchievements.value.length || 1;
        const level = Math.max(1, Math.floor(completed / 3));
        const totalRewards = userAchievements.value.filter((item) => item.isCompleted === 1).reduce((sum, item) => {
          const achievement = allAchievements.value.find((a2) => a2.id === item.achievementId);
          return sum + (achievement ? achievement.skillcoinReward : 0);
        }, 0);
        stats.totalUnlocked = `${completed}/${total}`;
        stats.achievementLevel = level;
        stats.totalRewards = totalRewards;
      }
      const loadAchievements = async () => {
        try {
          loading.value = true;
          error.value = false;
          const [allRes, userRes] = await Promise.all([
            getAllAchievements(),
            getCurrentUserAchievements()
          ]);
          if (allRes && allRes.code === 1 && allRes.data) {
            allAchievements.value = allRes.data;
            formatAppLog("log", "at pages/achievements/achievements.vue:298", "获取到系统成就列表:", allAchievements.value);
            allAchievements.value.forEach((achievement) => {
              formatAppLog("log", "at pages/achievements/achievements.vue:302", `成就 ${achievement.name} 的iconUrl:`, achievement.iconUrl);
            });
          } else {
            formatAppLog("error", "at pages/achievements/achievements.vue:305", "获取系统成就列表失败", allRes);
            useDefaultData();
            return;
          }
          if (userRes && userRes.code === 1 && userRes.data) {
            userAchievements.value = userRes.data;
            formatAppLog("log", "at pages/achievements/achievements.vue:314", "获取到用户成就:", userAchievements.value);
            userAchievements.value.forEach((achievement) => {
              formatAppLog("log", "at pages/achievements/achievements.vue:318", `用户成就 ID:${achievement.achievementId} 的iconUrl:`, achievement.iconUrl);
            });
          } else {
            formatAppLog("error", "at pages/achievements/achievements.vue:321", "获取用户成就数据失败", userRes);
            useDefaultUserData();
          }
          calculateStats();
          formatAppLog("log", "at pages/achievements/achievements.vue:330", "合并后的成就数据:", mergedAchievements.value);
        } catch (err) {
          formatAppLog("error", "at pages/achievements/achievements.vue:332", "加载成就数据失败:", err);
          error.value = true;
          useDefaultData();
        } finally {
          loading.value = false;
        }
      };
      function useDefaultData() {
        allAchievements.value = [
          {
            id: 1,
            name: "初入江湖",
            description: "完成第一次技能交换",
            iconUrl: "beginner",
            unlockConditions: 1,
            skillcoinReward: 20,
            status: 1
          },
          {
            id: 2,
            name: "社交达人",
            description: "关注 10 位用户",
            iconUrl: "social",
            unlockConditions: 10,
            skillcoinReward: 30,
            status: 1
          },
          {
            id: 3,
            name: "知识启蒙",
            description: "发布第一个技能教学",
            iconUrl: "knowledge",
            unlockConditions: 1,
            skillcoinReward: 50,
            status: 1
          },
          {
            id: 4,
            name: "备受好评",
            description: "获得 10 个五星评价",
            iconUrl: "rating",
            unlockConditions: 10,
            skillcoinReward: 50,
            status: 1
          },
          {
            id: 5,
            name: "技能传授者",
            description: "完成 5 次技能教学",
            iconUrl: "teacher",
            unlockConditions: 5,
            skillcoinReward: 60,
            status: 1
          },
          {
            id: 6,
            name: "超级导师",
            description: "累计教授超过 50 小时",
            iconUrl: "mentor",
            unlockConditions: 50,
            skillcoinReward: 100,
            status: 1
          },
          {
            id: 7,
            name: "终身学习者",
            description: "累计学习超过 100 小时",
            iconUrl: "lifetime",
            unlockConditions: 100,
            skillcoinReward: 150,
            status: 1
          }
        ];
        useDefaultUserData();
      }
      function useDefaultUserData() {
        userAchievements.value = [
          {
            id: 1,
            userId: 1,
            achievementId: 1,
            achievementName: "初入江湖",
            iconUrl: "beginner",
            description: "完成第一次技能交换",
            isCompleted: 1,
            completionProgress: 1,
            unlockConditions: 1
          },
          {
            id: 2,
            userId: 1,
            achievementId: 2,
            achievementName: "社交达人",
            iconUrl: "social",
            description: "关注 10 位用户",
            isCompleted: 1,
            completionProgress: 10,
            unlockConditions: 10
          },
          {
            id: 3,
            userId: 1,
            achievementId: 3,
            achievementName: "知识启蒙",
            iconUrl: "knowledge",
            description: "发布第一个技能教学",
            isCompleted: 1,
            completionProgress: 1,
            unlockConditions: 1
          },
          {
            id: 4,
            userId: 1,
            achievementId: 4,
            achievementName: "备受好评",
            iconUrl: "rating",
            description: "获得 10 个五星评价",
            isCompleted: 0,
            completionProgress: 7,
            unlockConditions: 10
          },
          {
            id: 5,
            userId: 1,
            achievementId: 5,
            achievementName: "技能传授者",
            iconUrl: "teacher",
            description: "完成 5 次技能教学",
            isCompleted: 0,
            completionProgress: 3,
            unlockConditions: 5
          },
          {
            id: 6,
            userId: 1,
            achievementId: 6,
            achievementName: "超级导师",
            iconUrl: "mentor",
            description: "累计教授超过 50 小时",
            isCompleted: 0,
            completionProgress: 0,
            unlockConditions: 50
          }
        ];
        calculateStats();
      }
      const refreshAchievements = () => {
        loadAchievements();
      };
      const navigateTo = (url) => {
        uni.navigateTo({
          url
        });
      };
      vue.onMounted(() => {
        loadAchievements();
      });
      function getIconText(iconType) {
        if (!iconType)
          return "★";
        const typeLower = typeof iconType === "string" ? iconType.toLowerCase() : "";
        const textMap = {
          "beginner": "★",
          "social": "👥",
          "knowledge": "📚",
          "rating": "🏅",
          "teacher": "👨‍🏫",
          "versatile": "⭐",
          "learning": "📖",
          "mentor": "👤",
          "lifetime": "📅",
          "ambassador": "🏆",
          "lock": "🔒",
          "star-filled": "★",
          "personadd-filled": "👥",
          "book": "📚",
          "medal": "🏅",
          "staff": "👨‍🏫",
          "star": "⭐",
          "folder": "📁",
          "person": "👤",
          "calendar": "📅",
          "forward": "➡️",
          "person-filled": "👤"
        };
        if (textMap[typeLower]) {
          return textMap[typeLower];
        }
        for (const [key, value] of Object.entries(textMap)) {
          if (typeLower.includes(key)) {
            return value;
          }
        }
        formatAppLog("log", "at pages/achievements/achievements.vue:551", "未找到匹配的图标类型:", iconType, "，使用默认★图标");
        return "★";
      }
      const getIconImageUrl = (iconType) => {
        if (!iconType)
          return "/static/icons/star.png";
        const iconMap = {
          "beginner": "/static/icons/star.png",
          "social": "/static/icons/social.png",
          "knowledge": "/static/icons/book.png",
          "rating": "/static/icons/medal.png",
          "teacher": "/static/icons/teacher.png",
          "versatile": "/static/icons/star.png",
          "learning": "/static/icons/folder.png",
          "mentor": "/static/icons/person.png",
          "lifetime": "/static/icons/calendar.png",
          "ambassador": "/static/icons/ambassador.png",
          "lock": "/static/icons/lock.png",
          "star-filled": "/static/icons/star.png"
        };
        return iconMap[iconType] || "/static/icons/star.png";
      };
      function isValidUrl(url) {
        if (!url)
          return false;
        if (typeof url === "string" && (url.startsWith("http://") || url.startsWith("https://"))) {
          const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".svg", ".webp"];
          const lowerUrl = url.toLowerCase();
          if (imageExtensions.some((ext) => lowerUrl.endsWith(ext)) || lowerUrl.includes("/images/") || lowerUrl.includes("/img/") || lowerUrl.includes("/icon/")) {
            return true;
          }
          return true;
        }
        return false;
      }
      function handleIconError(event, item) {
        formatAppLog("error", "at pages/achievements/achievements.vue:606", "图标加载失败:", item.icon);
        if (event && event.target) {
          item.iconLoadFailed = true;
        }
      }
      const __returned__ = { stats, allAchievements, userAchievements, mergedAchievements, getDefaultIconForType, completedAchievements, inProgressAchievements, lockedAchievements, loading, error, iconNameFromUrl, calculateStats, loadAchievements, useDefaultData, useDefaultUserData, refreshAchievements, navigateTo, getIconText, getIconImageUrl, isValidUrl, handleIconError, ref: vue.ref, onMounted: vue.onMounted, reactive: vue.reactive, computed: vue.computed, get getAllAchievements() {
        return getAllAchievements;
      }, get getCurrentUserAchievements() {
        return getCurrentUserAchievements;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 页面标题 "),
      vue.createElementVNode("view", { class: "page-header" }, [
        vue.createElementVNode("text", { class: "page-title" }, "我的成就"),
        vue.createElementVNode("text", { class: "page-subtitle" }, "记录你的技能成长历程")
      ]),
      vue.createCommentVNode(" 加载中状态 "),
      $setup.loading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "loading-container"
      }, [
        vue.createElementVNode("text", { class: "loading-text" }, "加载成就中...")
      ])) : $setup.error ? (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 1 },
        [
          vue.createCommentVNode(" 错误状态 "),
          vue.createElementVNode("view", { class: "error-container" }, [
            vue.createElementVNode("text", { class: "error-text" }, "获取成就数据失败"),
            vue.createElementVNode("button", {
              class: "retry-btn",
              onClick: $setup.refreshAchievements
            }, "重试")
          ])
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      )) : (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 2 },
        [
          vue.createCommentVNode(" 成就内容 "),
          vue.createElementVNode("view", null, [
            vue.createCommentVNode(" 成就概览卡片 "),
            vue.createElementVNode("view", { class: "overview-card" }, [
              vue.createElementVNode("text", { class: "card-title" }, "成就概览"),
              vue.createElementVNode("view", { class: "stats-summary" }, [
                vue.createElementVNode("view", { class: "stats-item" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "stats-value" },
                    vue.toDisplayString($setup.stats.totalUnlocked),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("text", { class: "stats-label" }, "已解锁成就")
                ]),
                vue.createElementVNode("view", { class: "stats-item" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "stats-value" },
                    vue.toDisplayString($setup.stats.achievementLevel),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("text", { class: "stats-label" }, "成就等级")
                ]),
                vue.createElementVNode("view", { class: "stats-item" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "stats-value" },
                    vue.toDisplayString($setup.stats.totalRewards),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("text", { class: "stats-label" }, "累计奖励技能币")
                ])
              ])
            ]),
            vue.createCommentVNode(" 已完成成就 "),
            $setup.completedAchievements.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "achievement-section"
            }, [
              vue.createElementVNode("text", { class: "section-title" }, "已完成成就"),
              vue.createElementVNode("view", { class: "achievement-list" }, [
                (vue.openBlock(true), vue.createElementBlock(
                  vue.Fragment,
                  null,
                  vue.renderList($setup.completedAchievements, (item, index) => {
                    return vue.openBlock(), vue.createElementBlock("view", {
                      class: "achievement-item",
                      key: index
                    }, [
                      vue.createElementVNode("view", { class: "achievement-icon" }, [
                        vue.createCommentVNode(" 使用后端图片地址 "),
                        $setup.isValidUrl(item.icon) && !item.iconLoadFailed ? (vue.openBlock(), vue.createElementBlock("image", {
                          key: 0,
                          class: "icon-image",
                          src: item.icon,
                          mode: "aspectFit",
                          onError: ($event) => $setup.handleIconError($event, item)
                        }, null, 40, ["src", "onError"])) : (vue.openBlock(), vue.createElementBlock(
                          vue.Fragment,
                          { key: 1 },
                          [
                            vue.createCommentVNode(" 备用文本图标 "),
                            vue.createElementVNode(
                              "text",
                              { class: "icon-text" },
                              vue.toDisplayString($setup.getIconText(item.icon)),
                              1
                              /* TEXT */
                            )
                          ],
                          2112
                          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                        ))
                      ]),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-title" },
                        vue.toDisplayString(item.title || "未命名成就"),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-desc" },
                        vue.toDisplayString(item.description || "暂无描述"),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("view", { class: "achievement-progress" }, [
                        vue.createElementVNode("view", {
                          class: "progress-bar",
                          style: { width: "100%" }
                        })
                      ]),
                      vue.createElementVNode("text", { class: "achievement-status" }, "已完成"),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-date" },
                        "获得于 " + vue.toDisplayString(item.date || "未知日期"),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-reward" },
                        "奖励: " + vue.toDisplayString(item.reward || 0) + " 技能币",
                        1
                        /* TEXT */
                      )
                    ]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ])) : vue.createCommentVNode("v-if", true),
            vue.createCommentVNode(" 进行中成就 "),
            $setup.inProgressAchievements.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 1,
              class: "achievement-section"
            }, [
              vue.createElementVNode("text", { class: "section-title" }, "进行中成就"),
              vue.createElementVNode("view", { class: "achievement-list" }, [
                (vue.openBlock(true), vue.createElementBlock(
                  vue.Fragment,
                  null,
                  vue.renderList($setup.inProgressAchievements, (item, index) => {
                    return vue.openBlock(), vue.createElementBlock("view", {
                      class: "achievement-item",
                      key: index
                    }, [
                      vue.createElementVNode("view", { class: "achievement-icon" }, [
                        vue.createCommentVNode(" 使用后端图片地址 "),
                        $setup.isValidUrl(item.icon) && !item.iconLoadFailed ? (vue.openBlock(), vue.createElementBlock("image", {
                          key: 0,
                          class: "icon-image",
                          src: item.icon,
                          mode: "aspectFit",
                          onError: ($event) => $setup.handleIconError($event, item)
                        }, null, 40, ["src", "onError"])) : (vue.openBlock(), vue.createElementBlock(
                          vue.Fragment,
                          { key: 1 },
                          [
                            vue.createCommentVNode(" 备用文本图标 "),
                            vue.createElementVNode(
                              "text",
                              { class: "icon-text" },
                              vue.toDisplayString($setup.getIconText(item.icon)),
                              1
                              /* TEXT */
                            )
                          ],
                          2112
                          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                        ))
                      ]),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-title" },
                        vue.toDisplayString(item.title),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-desc" },
                        vue.toDisplayString(item.description),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("view", { class: "achievement-progress" }, [
                        vue.createElementVNode(
                          "view",
                          {
                            class: "progress-bar",
                            style: vue.normalizeStyle({ width: item.progressPercent + "%" })
                          },
                          null,
                          4
                          /* STYLE */
                        )
                      ]),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-status" },
                        "进行中 (" + vue.toDisplayString(item.current) + "/" + vue.toDisplayString(item.total) + ")",
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-reward" },
                        "奖励: " + vue.toDisplayString(item.reward) + " 技能币",
                        1
                        /* TEXT */
                      )
                    ]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ])) : vue.createCommentVNode("v-if", true),
            vue.createCommentVNode(" 未解锁成就 "),
            $setup.lockedAchievements.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 2,
              class: "achievement-section"
            }, [
              vue.createElementVNode("text", { class: "section-title" }, "未解锁成就"),
              vue.createElementVNode("view", { class: "achievement-list" }, [
                (vue.openBlock(true), vue.createElementBlock(
                  vue.Fragment,
                  null,
                  vue.renderList($setup.lockedAchievements, (item, index) => {
                    return vue.openBlock(), vue.createElementBlock("view", {
                      class: "achievement-item",
                      key: index
                    }, [
                      vue.createElementVNode("view", { class: "achievement-icon locked" }, [
                        vue.createCommentVNode(" 未解锁成就统一使用锁图标 "),
                        vue.createElementVNode("text", { class: "icon-text" }, "🔒")
                      ]),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-title" },
                        vue.toDisplayString(item.title),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-desc" },
                        vue.toDisplayString(item.description),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("view", { class: "achievement-progress" }, [
                        vue.createElementVNode(
                          "view",
                          {
                            class: "progress-bar",
                            style: vue.normalizeStyle({ width: item.progressPercent + "%" })
                          },
                          null,
                          4
                          /* STYLE */
                        )
                      ]),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-status" },
                        vue.toDisplayString(item.status),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "achievement-reward" },
                        "奖励: " + vue.toDisplayString(item.reward) + " 技能币",
                        1
                        /* TEXT */
                      )
                    ]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ])) : vue.createCommentVNode("v-if", true)
          ])
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      ))
    ]);
  }
  const PagesAchievementsAchievements = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__file", "D:/vue/skilio-uni-app/pages/achievements/achievements.vue"]]);
  function getWalletBalance() {
    return request.get("/skillcoin/balance");
  }
  function getWalletTransactions() {
    return request.get("/skillcoin/records");
  }
  const _sfc_main$3 = {
    __name: "wallet",
    setup(__props, { expose: __expose }) {
      __expose();
      const balance = vue.ref(0);
      const transactions = vue.reactive([]);
      async function fetchTransactions() {
        try {
          const res = await getWalletTransactions();
          formatAppLog("log", "at pages/wallet/wallet.vue:155", "API Response:", res);
          if (res && (res.code === 1 || res.code === 200) && Array.isArray(res.data)) {
            const formattedTransactions = res.data.map((record) => {
              let formattedTime = "未知时间";
              if (record.transactionTime) {
                try {
                  const date = new Date(record.transactionTime);
                  const year = date.getFullYear();
                  const month = String(date.getMonth() + 1).padStart(2, "0");
                  const day = String(date.getDate()).padStart(2, "0");
                  const hours = String(date.getHours()).padStart(2, "0");
                  const minutes = String(date.getMinutes()).padStart(2, "0");
                  formattedTime = `${year}-${month}-${day} ${hours}:${minutes}`;
                } catch (e2) {
                  formatAppLog("error", "at pages/wallet/wallet.vue:172", "Error formatting date:", record.transactionTime, e2);
                }
              }
              return {
                // Determine type based on transactionType or amount sign (adjust logic as needed)
                type: record.transactionAmount > 0 ? "income" : "expense",
                title: record.transactionDescription || "未知交易",
                // Use description as title
                time: formattedTime,
                amount: Math.abs(record.transactionAmount)
                // Use absolute amount
              };
            });
            transactions.splice(0, transactions.length, ...formattedTransactions);
          } else {
            formatAppLog("error", "at pages/wallet/wallet.vue:187", "Failed to fetch transactions or invalid data format:", res);
            uni.showToast({
              title: "加载交易记录失败",
              icon: "none"
            });
            if (res && res.code !== 1 && res.code !== 200) {
              transactions.splice(0, transactions.length);
            } else if (!Array.isArray(res.data)) {
              transactions.splice(0, transactions.length);
            }
          }
        } catch (error) {
          formatAppLog("error", "at pages/wallet/wallet.vue:201", "Error fetching transactions:", error);
          uni.showToast({
            title: "网络错误，请稍后再试",
            icon: "none"
          });
          transactions.splice(0, transactions.length);
        }
      }
      async function fetchBalance() {
        try {
          const res = await getWalletBalance();
          formatAppLog("log", "at pages/wallet/wallet.vue:217", "Balance API Response:", res);
          if (res && (res.code === 1 || res.code === 200) && typeof res.data === "number") {
            balance.value = res.data;
          } else {
            formatAppLog("error", "at pages/wallet/wallet.vue:223", "Failed to fetch balance or invalid data format:", res);
            uni.showToast({
              title: "加载余额失败",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/wallet/wallet.vue:231", "Error fetching balance:", error);
          uni.showToast({
            title: "网络错误，请稍后再试",
            icon: "none"
          });
        }
      }
      const rechargeAmounts = [20, 50, 100, 200, 500];
      const selectedRechargeAmount = vue.ref(100);
      const customRechargeAmount = vue.ref("");
      const paymentMethods = [
        { name: "支付宝", icon: "wallet-filled" },
        { name: "微信支付", icon: "weixin" },
        { name: "银行卡", icon: "vip-filled" }
      ];
      const selectedPaymentMethod = vue.ref("支付宝");
      const selectedWithdrawMethod = vue.ref("支付宝");
      const withdrawAmount = vue.ref("");
      const withdrawAccount = vue.ref("");
      const rechargePopup = vue.ref(null);
      const withdrawPopup = vue.ref(null);
      function showRechargeModal() {
        rechargePopup.value.open();
      }
      function closeRechargeModal() {
        rechargePopup.value.close();
      }
      function showWithdrawModal() {
        withdrawPopup.value.open();
      }
      function closeWithdrawModal() {
        withdrawPopup.value.close();
      }
      function selectRechargeAmount(amount) {
        selectedRechargeAmount.value = amount;
        customRechargeAmount.value = amount.toString();
      }
      function selectPaymentMethod(method) {
        selectedPaymentMethod.value = method;
      }
      function selectWithdrawMethod(method) {
        selectedWithdrawMethod.value = method;
      }
      function setMaxWithdraw() {
        withdrawAmount.value = balance.value.toString();
      }
      function handleRecharge() {
        const amount = parseInt(customRechargeAmount.value);
        if (!amount || isNaN(amount) || amount <= 0) {
          uni.showToast({
            title: "请输入有效的充值金额",
            icon: "none"
          });
          return;
        }
        formatAppLog("log", "at pages/wallet/wallet.vue:315", `充值${amount}技能币，支付方式：${selectedPaymentMethod.value}`);
        balance.value += amount;
        transactions.unshift({
          type: "income",
          title: "技能币充值",
          time: getCurrentTime(),
          amount
        });
        closeRechargeModal();
        uni.showToast({
          title: `充值成功！已充值${amount}技能币`,
          icon: "success"
        });
      }
      function handleWithdraw() {
        const amount = parseInt(withdrawAmount.value);
        if (!amount || isNaN(amount) || amount <= 0) {
          uni.showToast({
            title: "请输入有效的提现金额",
            icon: "none"
          });
          return;
        }
        if (amount < 10) {
          uni.showToast({
            title: "提现金额不能小于10个技能币",
            icon: "none"
          });
          return;
        }
        if (!withdrawAccount.value) {
          uni.showToast({
            title: "请输入收款账号",
            icon: "none"
          });
          return;
        }
        if (amount > balance.value) {
          uni.showToast({
            title: "提现金额不能大于当前余额",
            icon: "none"
          });
          return;
        }
        formatAppLog("log", "at pages/wallet/wallet.vue:375", `提现${amount}技能币，提现方式：${selectedWithdrawMethod.value}，收款账号：${withdrawAccount.value}`);
        balance.value -= amount;
        transactions.unshift({
          type: "expense",
          title: "技能币提现",
          time: getCurrentTime(),
          amount
        });
        closeWithdrawModal();
        uni.showToast({
          title: `提现申请已提交！`,
          icon: "success"
        });
      }
      function getCurrentTime() {
        const now = /* @__PURE__ */ new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        return `${year}-${month}-${day} ${hours}:${minutes}`;
      }
      onLoad(() => {
        formatAppLog("log", "at pages/wallet/wallet.vue:412", "钱包页面加载");
        fetchTransactions();
        fetchBalance();
      });
      const __returned__ = { balance, transactions, fetchTransactions, fetchBalance, rechargeAmounts, selectedRechargeAmount, customRechargeAmount, paymentMethods, selectedPaymentMethod, selectedWithdrawMethod, withdrawAmount, withdrawAccount, rechargePopup, withdrawPopup, showRechargeModal, closeRechargeModal, showWithdrawModal, closeWithdrawModal, selectRechargeAmount, selectPaymentMethod, selectWithdrawMethod, setMaxWithdraw, handleRecharge, handleWithdraw, getCurrentTime, ref: vue.ref, reactive: vue.reactive, get onLoad() {
        return onLoad;
      }, get getWalletBalance() {
        return getWalletBalance;
      }, get getWalletTransactions() {
        return getWalletTransactions;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_0$2);
    const _component_uni_popup = resolveEasycom(vue.resolveDynamicComponent("uni-popup"), __easycom_1);
    return vue.openBlock(), vue.createElementBlock("view", { class: "wallet-container" }, [
      vue.createCommentVNode(" 页面标题 "),
      vue.createElementVNode("view", { class: "page-title" }, [
        vue.createElementVNode("text", { class: "title-text" }, "技能币钱包"),
        vue.createElementVNode("text", { class: "subtitle-text" }, "管理你的技能币、查看收支记录与交易明细")
      ]),
      vue.createCommentVNode(" 钱包卡片 "),
      vue.createElementVNode("view", { class: "wallet-card" }, [
        vue.createCommentVNode(" 余额区域 "),
        vue.createElementVNode("view", { class: "balance-section" }, [
          vue.createElementVNode("text", { class: "balance-label" }, "当前余额"),
          vue.createElementVNode("view", { class: "balance-amount" }, [
            vue.createCommentVNode(' <text class="coin-icon">&#xe631;</text> '),
            vue.createCommentVNode(" Replaced with uni-icons "),
            vue.createVNode(_component_uni_icons, {
              type: "money-filled",
              size: "60",
              color: "#ff6b4a",
              style: { "margin-right": "20rpx" }
            }),
            vue.createElementVNode(
              "text",
              { class: "amount-text" },
              vue.toDisplayString($setup.balance),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "balance-actions" }, [
            vue.createElementVNode("button", {
              class: "btn btn-primary",
              onClick: $setup.showRechargeModal
            }, "充值技能币"),
            vue.createElementVNode("button", {
              class: "btn btn-outline",
              onClick: $setup.showWithdrawModal
            }, "提现")
          ])
        ]),
        vue.createCommentVNode(" 交易记录 "),
        vue.createElementVNode("view", { class: "transaction-list" }, [
          vue.createCommentVNode(" 交易项 "),
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.transactions, (item, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "transaction-item",
                key: index
              }, [
                vue.createElementVNode(
                  "view",
                  {
                    class: vue.normalizeClass(["transaction-icon", item.type === "income" ? "income" : "expense"])
                  },
                  [
                    vue.createElementVNode(
                      "text",
                      {
                        class: vue.normalizeClass(["icon-text", item.type === "income" ? "icon-income" : "icon-expense"])
                      },
                      vue.toDisplayString(item.type === "income" ? "↓" : "↑"),
                      3
                      /* TEXT, CLASS */
                    )
                  ],
                  2
                  /* CLASS */
                ),
                vue.createElementVNode("view", { class: "transaction-info" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "transaction-title" },
                    vue.toDisplayString(item.title),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "transaction-time" },
                    vue.toDisplayString(item.time),
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode(
                  "text",
                  {
                    class: vue.normalizeClass(["transaction-amount", item.type === "income" ? "amount-income" : "amount-expense"])
                  },
                  vue.toDisplayString(item.type === "income" ? "+" : "-") + vue.toDisplayString(item.amount),
                  3
                  /* TEXT, CLASS */
                )
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ]),
      vue.createCommentVNode(" 充值弹窗 "),
      vue.createVNode(
        _component_uni_popup,
        {
          ref: "rechargePopup",
          type: "center"
        },
        {
          default: vue.withCtx(() => [
            vue.createElementVNode("view", { class: "popup-content" }, [
              vue.createElementVNode("view", { class: "popup-header" }, [
                vue.createElementVNode("text", { class: "popup-title" }, "充值技能币"),
                vue.createElementVNode("text", {
                  class: "popup-close",
                  onClick: $setup.closeRechargeModal
                }, "×")
              ]),
              vue.createElementVNode("view", { class: "form-group" }, [
                vue.createElementVNode("text", { class: "form-label" }, "选择充值金额"),
                vue.createElementVNode("view", { class: "amount-options" }, [
                  (vue.openBlock(), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList($setup.rechargeAmounts, (amount, index) => {
                      return vue.createElementVNode("view", {
                        key: index,
                        class: vue.normalizeClass(["amount-option", $setup.selectedRechargeAmount === amount ? "selected" : ""]),
                        onClick: ($event) => $setup.selectRechargeAmount(amount)
                      }, vue.toDisplayString(amount) + "币 ", 11, ["onClick"]);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ]),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    type: "number",
                    class: "form-input",
                    placeholder: "输入充值金额",
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.customRechargeAmount = $event)
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.customRechargeAmount]
                ])
              ]),
              vue.createElementVNode("view", { class: "form-group" }, [
                vue.createElementVNode("text", { class: "form-label" }, "支付方式"),
                vue.createElementVNode("view", { class: "payment-methods" }, [
                  (vue.openBlock(), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList($setup.paymentMethods, (method, index) => {
                      return vue.createElementVNode("view", {
                        key: index,
                        class: vue.normalizeClass(["payment-method", $setup.selectedPaymentMethod === method.name ? "selected" : ""]),
                        onClick: ($event) => $setup.selectPaymentMethod(method.name)
                      }, [
                        vue.createCommentVNode(` <text :class="['payment-icon', method.icon]"></text> `),
                        vue.createCommentVNode(" Replaced with uni-icons "),
                        vue.createVNode(_component_uni_icons, {
                          type: method.icon,
                          size: "40",
                          color: "#4a6bff",
                          style: { "margin-bottom": "10rpx", "display": "block" }
                        }, null, 8, ["type"]),
                        vue.createElementVNode(
                          "text",
                          { class: "payment-method-name" },
                          vue.toDisplayString(method.name),
                          1
                          /* TEXT */
                        )
                      ], 10, ["onClick"]);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ])
              ]),
              vue.createElementVNode("view", { class: "popup-footer" }, [
                vue.createElementVNode("button", {
                  class: "btn btn-outline",
                  onClick: $setup.closeRechargeModal
                }, "取消"),
                vue.createElementVNode("button", {
                  class: "btn btn-primary",
                  onClick: $setup.handleRecharge
                }, "确认充值")
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        },
        512
        /* NEED_PATCH */
      ),
      vue.createCommentVNode(" 提现弹窗 "),
      vue.createVNode(
        _component_uni_popup,
        {
          ref: "withdrawPopup",
          type: "center"
        },
        {
          default: vue.withCtx(() => [
            vue.createElementVNode("view", { class: "popup-content" }, [
              vue.createElementVNode("view", { class: "popup-header" }, [
                vue.createElementVNode("text", { class: "popup-title" }, "提现"),
                vue.createElementVNode("text", {
                  class: "popup-close",
                  onClick: $setup.closeWithdrawModal
                }, "×")
              ]),
              vue.createElementVNode("view", { class: "form-group" }, [
                vue.createElementVNode("text", { class: "form-label" }, "提现金额"),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    type: "number",
                    class: "form-input",
                    placeholder: "输入提现金额",
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.withdrawAmount = $event)
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.withdrawAmount]
                ]),
                vue.createElementVNode("view", { class: "withdraw-options" }, [
                  vue.createElementVNode("text", { class: "withdraw-min" }, "最小提现金额：10个技能币"),
                  vue.createElementVNode("text", {
                    class: "withdraw-all",
                    onClick: $setup.setMaxWithdraw
                  }, "全部提现")
                ])
              ]),
              vue.createElementVNode("view", { class: "form-group" }, [
                vue.createElementVNode("text", { class: "form-label" }, "支付方式"),
                vue.createElementVNode("view", { class: "payment-methods" }, [
                  (vue.openBlock(), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList($setup.paymentMethods, (method, index) => {
                      return vue.createElementVNode("view", {
                        key: index,
                        class: vue.normalizeClass(["payment-method", $setup.selectedWithdrawMethod === method.name ? "selected" : ""]),
                        onClick: ($event) => $setup.selectWithdrawMethod(method.name)
                      }, [
                        vue.createCommentVNode(` <text :class="['payment-icon', method.icon]"></text> `),
                        vue.createCommentVNode(" Replaced with uni-icons "),
                        vue.createVNode(_component_uni_icons, {
                          type: method.icon,
                          size: "40",
                          color: "#4a6bff",
                          style: { "margin-bottom": "10rpx", "display": "block" }
                        }, null, 8, ["type"]),
                        vue.createElementVNode(
                          "text",
                          { class: "payment-method-name" },
                          vue.toDisplayString(method.name),
                          1
                          /* TEXT */
                        )
                      ], 10, ["onClick"]);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ])
              ]),
              vue.createElementVNode("view", { class: "form-group" }, [
                vue.createElementVNode("text", { class: "form-label" }, "收款账号"),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    type: "text",
                    class: "form-input",
                    placeholder: "输入收款账号",
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.withdrawAccount = $event)
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.withdrawAccount]
                ])
              ]),
              vue.createElementVNode("view", { class: "popup-footer" }, [
                vue.createElementVNode("button", {
                  class: "btn btn-outline",
                  onClick: $setup.closeWithdrawModal
                }, "取消"),
                vue.createElementVNode("button", {
                  class: "btn btn-warning",
                  onClick: $setup.handleWithdraw
                }, "确认提现")
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        },
        512
        /* NEED_PATCH */
      )
    ]);
  }
  const PagesWalletWallet = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__file", "D:/vue/skilio-uni-app/pages/wallet/wallet.vue"]]);
  const _imports_2 = "/static/icons/empty.png";
  const _sfc_main$2 = {
    __name: "search",
    setup(__props, { expose: __expose }) {
      __expose();
      const searchQuery = vue.ref("");
      const currentTab = vue.ref("all");
      const searchHistory = vue.ref([]);
      const hotSearches = vue.ref(["前端开发", "UI设计", "英语学习", "健身指导", "摄影技巧"]);
      const tabs = [
        { label: "全部", value: "all" },
        { label: "我能教", value: "teach" },
        { label: "想学习", value: "learn" }
      ];
      const searchResults = vue.ref([]);
      const loading = vue.ref(false);
      const handleSearch = async () => {
        if (!searchQuery.value.trim())
          return;
        formatAppLog("log", "at pages/search/search.vue:119", "Performing search for:", searchQuery.value);
        if (!searchHistory.value.includes(searchQuery.value)) {
          searchHistory.value.unshift(searchQuery.value);
          if (searchHistory.value.length > 10) {
            searchHistory.value.pop();
          }
          uni.setStorageSync("searchHistory", JSON.stringify(searchHistory.value));
        }
        loading.value = true;
        try {
          let type = null;
          if (currentTab.value === "teach") {
            type = 1;
          } else if (currentTab.value === "learn") {
            type = 0;
          }
          const res = await searchCourses(searchQuery.value, type);
          if (res && res.code === 1 && res.data) {
            searchResults.value = res.data.map((course) => ({
              id: course.id,
              image: course.imageUrl || "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
              title: course.courseName,
              description: course.description,
              type: course.type === 1 ? "teach" : "learn",
              typeText: course.type === 1 ? "我能教" : "想学习",
              userImage: course.avatarUrl,
              userName: course.userName,
              price: course.skillcoinPrice,
              categoryId: course.categoryId,
              categoryName: course.categoryName
            }));
          } else {
            formatAppLog("error", "at pages/search/search.vue:162", "搜索失败", res);
            searchResults.value = [];
            uni.showToast({
              title: "搜索失败，请重试",
              icon: "none"
            });
          }
        } catch (error) {
          formatAppLog("error", "at pages/search/search.vue:170", "搜索请求失败", error);
          searchResults.value = [];
          uni.showToast({
            title: "搜索失败，请重试",
            icon: "none"
          });
        } finally {
          loading.value = false;
        }
      };
      const getUrlQuery = () => {
        try {
          const pages2 = getCurrentPages();
          const currentPage = pages2[pages2.length - 1];
          formatAppLog("log", "at pages/search/search.vue:186", "Current page options:", currentPage.options);
          const query = currentPage.options.query;
          if (query) {
            formatAppLog("log", "at pages/search/search.vue:189", "Received search query:", query);
            searchQuery.value = decodeURIComponent(query);
            handleSearch();
          }
        } catch (error) {
          formatAppLog("error", "at pages/search/search.vue:194", "Error getting URL query:", error);
        }
      };
      const initSearchHistory = () => {
        try {
          const storedHistory = uni.getStorageSync("searchHistory");
          if (storedHistory) {
            searchHistory.value = JSON.parse(storedHistory);
          }
        } catch (error) {
          formatAppLog("error", "at pages/search/search.vue:206", "Error loading search history:", error);
          searchHistory.value = [];
        }
      };
      onLoad((options) => {
        formatAppLog("log", "at pages/search/search.vue:213", "Search page loaded with options:", options);
        initSearchHistory();
        if (options && options.query) {
          searchQuery.value = decodeURIComponent(options.query);
          formatAppLog("log", "at pages/search/search.vue:220", "Setting search query from options:", searchQuery.value);
          handleSearch();
        } else {
          getUrlQuery();
        }
      });
      const clearHistory = () => {
        searchHistory.value = [];
        uni.removeStorageSync("searchHistory");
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
        if (searchQuery.value.trim()) {
          handleSearch();
        }
      };
      const goBack = () => {
        uni.navigateBack();
      };
      const goToSkillDetail = (skill) => {
        const params = {
          id: skill.id || "1",
          // Provide a default or handle missing ID
          image: skill.imageUrl,
          // Use imageUrl from CourseVO
          title: skill.courseName,
          // Use courseName from CourseVO
          description: skill.description,
          type: skill.type === 1 ? "teach" : "learn",
          // Convert type
          userImage: skill.avatarUrl,
          // Use avatarUrl from CourseVO
          userName: skill.userName,
          price: skill.skillcoinPrice,
          // Use skillcoinPrice from CourseVO
          categoryId: skill.categoryId,
          // Add categoryId
          categoryName: skill.categoryName
          // Add categoryName
        };
        const queryString = Object.entries(params).filter(([_2, value]) => value !== void 0 && value !== null && value !== "").map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&");
        uni.navigateTo({
          url: `/pages/item/item?${queryString}`
        });
      };
      const __returned__ = { searchQuery, currentTab, searchHistory, hotSearches, tabs, searchResults, loading, handleSearch, getUrlQuery, initSearchHistory, clearHistory, searchHistoryItem, searchHotItem, switchTab, goBack, goToSkillDetail, ref: vue.ref, onMounted: vue.onMounted, get onLoad() {
        return onLoad;
      }, get searchCourses() {
        return searchCourses;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "search-page" }, [
      vue.createCommentVNode(" 搜索头部 "),
      vue.createElementVNode("view", { class: "search-header" }, [
        vue.createElementVNode("view", { class: "search-input-box" }, [
          vue.createElementVNode("image", {
            class: "search-icon",
            src: _imports_0$2
          }),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              type: "text",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.searchQuery = $event),
              placeholder: "搜索你感兴趣的技能或者用户",
              onConfirm: $setup.handleSearch,
              focus: ""
            },
            null,
            544
            /* NEED_HYDRATION, NEED_PATCH */
          ), [
            [vue.vModelText, $setup.searchQuery]
          ]),
          vue.createElementVNode("text", {
            class: "cancel-btn",
            onClick: $setup.goBack
          }, "取消")
        ])
      ]),
      vue.createCommentVNode(" 搜索历史 "),
      !$setup.searchQuery && $setup.searchHistory.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "search-history"
      }, [
        vue.createElementVNode("view", { class: "section-header" }, [
          vue.createElementVNode("text", { class: "title" }, "搜索历史"),
          vue.createElementVNode("text", {
            class: "clear-btn",
            onClick: $setup.clearHistory
          }, "清空")
        ]),
        vue.createElementVNode("view", { class: "history-tags" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.searchHistory, (item, index) => {
              return vue.openBlock(), vue.createElementBlock("text", {
                key: index,
                class: "history-tag",
                onClick: ($event) => $setup.searchHistoryItem(item)
              }, vue.toDisplayString(item), 9, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])) : vue.createCommentVNode("v-if", true),
      vue.createCommentVNode(" 热门搜索 "),
      !$setup.searchQuery ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "hot-searches"
      }, [
        vue.createElementVNode("view", { class: "section-header" }, [
          vue.createElementVNode("text", { class: "title" }, "热门搜索")
        ]),
        vue.createElementVNode("view", { class: "hot-tags" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.hotSearches, (item, index) => {
              return vue.openBlock(), vue.createElementBlock("text", {
                key: index,
                class: "hot-tag",
                onClick: ($event) => $setup.searchHotItem(item)
              }, vue.toDisplayString(item), 9, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])) : vue.createCommentVNode("v-if", true),
      vue.createCommentVNode(" 搜索结果 "),
      $setup.searchQuery ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 2,
        class: "search-results"
      }, [
        vue.createElementVNode("view", { class: "result-tabs" }, [
          (vue.openBlock(), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.tabs, (tab) => {
              return vue.createElementVNode("text", {
                key: tab.value,
                class: vue.normalizeClass(["tab-item", $setup.currentTab === tab.value ? "active" : ""]),
                onClick: ($event) => $setup.switchTab(tab.value)
              }, vue.toDisplayString(tab.label), 11, ["onClick"]);
            }),
            64
            /* STABLE_FRAGMENT */
          ))
        ]),
        vue.createCommentVNode(" 加载状态 "),
        $setup.loading ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "loading-state"
        }, [
          vue.createElementVNode("image", {
            src: _imports_1$1,
            class: "loading-icon"
          }),
          vue.createElementVNode("text", null, "正在搜索...")
        ])) : $setup.searchResults.length === 0 ? (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          { key: 1 },
          [
            vue.createCommentVNode(" 空状态 "),
            vue.createElementVNode("view", { class: "empty-state" }, [
              vue.createElementVNode("image", {
                src: _imports_2,
                class: "empty-icon"
              }),
              vue.createElementVNode("text", null, "未找到相关结果"),
              vue.createElementVNode("text", { class: "empty-hint" }, "换个关键词试试吧")
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          { key: 2 },
          [
            vue.createCommentVNode(" 结果列表 "),
            vue.createElementVNode("view", { class: "result-list" }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($setup.searchResults, (skill, index) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    class: "skill-card",
                    key: index,
                    onClick: ($event) => $setup.goToSkillDetail(skill)
                  }, [
                    vue.createElementVNode("view", { class: "card-image" }, [
                      vue.createElementVNode("image", {
                        src: skill.image,
                        alt: skill.title
                      }, null, 8, ["src", "alt"])
                    ]),
                    vue.createElementVNode("view", { class: "card-content" }, [
                      vue.createElementVNode(
                        "text",
                        {
                          class: vue.normalizeClass(["card-type", skill.type === "teach" ? "type-teach" : "type-learn"])
                        },
                        vue.toDisplayString(skill.typeText),
                        3
                        /* TEXT, CLASS */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "card-title" },
                        vue.toDisplayString(skill.title),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "card-description" },
                        vue.toDisplayString(skill.description),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("view", { class: "card-footer" }, [
                        vue.createElementVNode("view", { class: "user-info" }, [
                          vue.createElementVNode("image", {
                            src: skill.userImage,
                            alt: "用户头像"
                          }, null, 8, ["src"]),
                          vue.createElementVNode(
                            "text",
                            null,
                            vue.toDisplayString(skill.userName),
                            1
                            /* TEXT */
                          )
                        ]),
                        vue.createElementVNode(
                          "text",
                          { class: "skill-price" },
                          vue.toDisplayString(skill.price) + "币/小时",
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ], 8, ["onClick"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        ))
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesSearchSearch = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__file", "D:/vue/skilio-uni-app/pages/search/search.vue"]]);
  function createOrder(orderData) {
    return post("/wxUser/orders", orderData);
  }
  const _sfc_main$1 = {
    __name: "booking_transaction",
    setup(__props, { expose: __expose }) {
      __expose();
      const pageTitle = vue.computed(() => {
        return skillInfo.value.type === "teach" ? "预约交易" : "收益确认";
      });
      const pageSubtitle = vue.computed(() => {
        return skillInfo.value.type === "teach" ? "确认信息并完成支付，开始你的技能学习之旅" : "确认信息并接受预约，开始获得技能币收益";
      });
      const currentStep = vue.ref(1);
      const skillInfo = vue.ref({
        id: "",
        title: "",
        userImage: "",
        userName: "",
        price: 0,
        type: "",
        categoryName: "",
        userId: null,
        teachCount: 0,
        learnCount: 0,
        courseType: null
      });
      const serviceFee = vue.ref(0);
      const discount = vue.ref(0);
      const couponCode = vue.ref("");
      const message = vue.ref("");
      const paymentMethod = vue.ref("coins");
      const totalAmount = vue.computed(() => {
        if (skillInfo.value.type === "learn") {
          return skillInfo.value.price;
        }
        return skillInfo.value.price + serviceFee.value - discount.value;
      });
      const selectedDate = vue.ref(2);
      const selectedTime = vue.ref(4);
      const availableDates = vue.ref([
        { day: "23", weekday: "周一" },
        { day: "24", weekday: "周二" },
        { day: "25", weekday: "周三" },
        { day: "26", weekday: "周四" },
        { day: "27", weekday: "周五" },
        { day: "28", weekday: "周六" },
        { day: "29", weekday: "周日" }
      ]);
      const availableTimes = vue.ref([
        { slot: "09:00-10:00", disabled: true },
        { slot: "10:00-11:00", disabled: true },
        { slot: "11:00-12:00", disabled: false },
        { slot: "14:00-15:00", disabled: false },
        { slot: "15:00-16:00", disabled: false },
        { slot: "16:00-17:00", disabled: false },
        { slot: "19:00-20:00", disabled: false },
        { slot: "20:00-21:00", disabled: false }
      ]);
      const orderId = vue.ref(null);
      const loading = vue.ref(false);
      const wsClient = vue.ref(null);
      const currentUserId = vue.ref(null);
      onLoad((options) => {
        if (options) {
          formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:370", "Booking页面接收到的参数:", options);
          skillInfo.value = {
            id: options.id || "",
            title: decodeURIComponent(options.title || "未知技能"),
            userImage: decodeURIComponent(options.userImage || ""),
            userName: decodeURIComponent(options.userName || "未知用户"),
            price: parseInt(options.price || 20),
            type: options.type || "teach",
            categoryName: decodeURIComponent(options.categoryName || ""),
            userId: options.userId ? parseInt(options.userId) : null,
            teachCount: options.teachCount ? parseInt(options.teachCount) : 0,
            learnCount: options.learnCount ? parseInt(options.learnCount) : 0,
            courseType: options.courseType ? parseInt(options.courseType) : options.type === "teach" ? 1 : 0
          };
          initWebSocket();
        }
      });
      const initWebSocket = () => {
        if (!wsClient.value) {
          const userInfo = uni.getStorageSync("userInfo");
          const userId = userInfo == null ? void 0 : userInfo.id;
          if (!userId) {
            formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:398", "未找到用户ID，无法初始化WebSocket");
            return;
          }
          currentUserId.value = userId;
          wsClient.value = new WebSocketClient({
            url: config.wsUrl + "/websocket",
            reconnectInterval: 5e3,
            maxReconnectAttempts: 5,
            header: { "userId": userId }
          });
          wsClient.value.onMessage((data) => {
            formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:415", "Received WebSocket message:", data);
            try {
              if (typeof data === "string") {
                try {
                  data = JSON.parse(data);
                } catch (e2) {
                  formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:422", "无法解析WebSocket消息:", e2);
                }
              }
              if (data && (data.type === "order_status_updated" || data.type === "chat_created")) {
                if (data.type === "order_status_updated") {
                  handleOrderStatusUpdate(data.status);
                } else if (data.type === "chat_created") {
                  uni.showToast({
                    title: "聊天会话已创建",
                    icon: "success"
                  });
                }
              } else {
                formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:439", "忽略非订单相关消息");
              }
            } catch (err) {
              formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:442", "处理WebSocket消息出错:", err);
            }
          });
          wsClient.value.connect();
        }
      };
      function selectPayment(method) {
        paymentMethod.value = method;
      }
      function applyCoupon() {
        if (couponCode.value) {
          uni.showToast({
            title: "优惠券已应用",
            icon: "success"
          });
          discount.value = Math.min(5, Math.floor(skillInfo.value.price * 0.1));
        } else {
          uni.showToast({
            title: "请输入优惠券码",
            icon: "none"
          });
        }
      }
      function getTeacherBio() {
        let role = "";
        if (skillInfo.value.type === "teach") {
          role = "教师";
        } else {
          role = "学习者";
        }
        if (skillInfo.value.categoryName && skillInfo.value.categoryName !== "undefined") {
          return `${skillInfo.value.categoryName}${role}`;
        } else if (skillInfo.value.title) {
          return `${skillInfo.value.title.substring(0, 4)}${role}`;
        }
        return `专业${role}`;
      }
      function getSelectedDateTime() {
        return "预约后协商确定具体时间";
      }
      function notifyMessagePage() {
        formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:500", "直接通知消息页面刷新列表");
        uni.$emit("refreshChatList", {
          toUserId: skillInfo.value.userId,
          fromUserId: currentUserId.value,
          courseId: skillInfo.value.id,
          timestamp: Date.now()
        });
        getApp().globalData = getApp().globalData || {};
        getApp().globalData.needRefreshChatList = true;
        getApp().globalData.lastRefreshTime = Date.now();
        try {
          uni.setStorageSync("needRefreshChatList", true);
          uni.setStorageSync("lastChatRefreshTime", Date.now());
        } catch (e2) {
          formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:522", "保存刷新标记失败:", e2);
        }
        formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:525", "已通过多种方式通知接收方刷新聊天列表");
      }
      function nextStep() {
        if (skillInfo.value.type === "learn") {
          createBookingOrder(true);
          return;
        }
        if (currentStep.value === 1) {
          currentStep.value++;
        } else if (currentStep.value === 2) {
          createBookingOrder(true);
        }
      }
      function prevStep() {
        if (currentStep.value > 1) {
          currentStep.value--;
        }
      }
      function goBack() {
        uni.navigateBack();
      }
      async function createChatSession() {
        try {
          formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:561", "创建聊天会话 - 技能信息:", JSON.stringify(skillInfo.value));
          const toUserId = skillInfo.value.userId;
          formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:565", "对方用户ID:", toUserId, typeof toUserId);
          if (!toUserId) {
            formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:568", "对方用户ID为空，无法创建聊天会话");
            if (skillInfo.value.type === "teach") {
              const sellerId = orderId.value ? uni.getStorageSync(`order_${orderId.value}_sellerid`) : null;
              if (sellerId) {
                formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:575", "从订单中找到卖家ID:", sellerId);
                return await createChatSessionWithId(sellerId);
              }
            } else {
              const buyerId = orderId.value ? uni.getStorageSync(`order_${orderId.value}_buyerid`) : null;
              if (buyerId) {
                formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:582", "从订单中找到买家ID:", buyerId);
                return await createChatSessionWithId(buyerId);
              }
            }
            uni.showModal({
              title: "提示",
              content: "无法创建聊天会话，对方用户ID为空",
              showCancel: false
            });
            return false;
          }
          return await createChatSessionWithId(toUserId);
        } catch (err) {
          formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:597", "创建聊天会话异常:", err);
          return false;
        }
      }
      async function createChatSessionWithId(toUserId) {
        try {
          if (!toUserId) {
            formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:606", "传入的用户ID为空");
            return false;
          }
          const sessionData = {
            courseId: skillInfo.value.id,
            toUserId: parseInt(toUserId),
            // 确保是整数类型
            ordersId: orderId.value,
            // 添加订单ID
            message: message.value || `您好，我对"${skillInfo.value.title}"${skillInfo.value.type === "teach" ? "课程" : "需求"}很感兴趣，已预约成功。`
          };
          formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:618", "创建会话请求数据:", sessionData);
          const res = await createSessions(sessionData);
          formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:622", "创建会话响应:", res);
          if (res && res.code === 1) {
            formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:625", "聊天会话创建成功:", res);
            const sessionId = res.data;
            if (wsClient.value && wsClient.value.isConnected && sessionId) {
              try {
                wsClient.value.send(JSON.stringify({
                  type: "chat_created",
                  toUserId,
                  fromUserId: currentUserId.value,
                  courseId: skillInfo.value.id,
                  sessionId,
                  courseName: skillInfo.value.title,
                  message: sessionData.message
                }));
                formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:642", "已发送会话创建WebSocket通知");
              } catch (err) {
                formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:644", "发送WebSocket通知失败:", err);
              }
            }
            try {
              formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:650", "触发全局聊天列表刷新事件");
              uni.$emit("refreshChatList", {
                sessionId,
                fromUserId: currentUserId.value,
                toUserId
              });
            } catch (err) {
              formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:657", "触发全局事件失败:", err);
            }
            notifyMessagePage();
            return true;
          } else {
            formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:665", "创建聊天会话失败:", res);
            return false;
          }
        } catch (err) {
          formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:669", "创建会话异常:", err);
          return false;
        }
      }
      async function createBookingOrder(autoConfirm = false) {
        loading.value = true;
        try {
          const orderData = {
            courseId: skillInfo.value.id,
            transactionMethod: paymentMethod.value || "coins"
            // 默认使用技能币支付
          };
          formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:685", "创建订单请求数据:", orderData);
          const res = await createOrder(orderData);
          formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:689", "创建订单响应:", res);
          if (res && res.code === 1 && res.data) {
            formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:692", "订单创建成功:", res);
            orderId.value = res.data.id;
            if (res.data.userSellId) {
              uni.setStorageSync(`order_${res.data.id}_sellerid`, res.data.userSellId);
            }
            if (res.data.userBuyId) {
              uni.setStorageSync(`order_${res.data.id}_buyerid`, res.data.userBuyId);
            }
            if (!skillInfo.value.userId) {
              if (skillInfo.value.type === "teach" && res.data.userSellId) {
                skillInfo.value.userId = res.data.userSellId;
                formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:708", "从订单中更新老师ID:", skillInfo.value.userId);
              } else if (skillInfo.value.type === "learn" && res.data.userBuyId) {
                skillInfo.value.userId = res.data.userBuyId;
                formatAppLog("log", "at pages/booking_transaction/booking_transaction.vue:712", "从订单中更新学生ID:", skillInfo.value.userId);
              }
            }
            const chatCreated = await createChatSession();
            notifyMessagePage();
            if (chatCreated) {
              uni.showToast({
                title: skillInfo.value.type === "teach" ? "预约成功" : "收益确认成功",
                icon: "success"
              });
              currentStep.value = skillInfo.value.type === "teach" ? 3 : 2;
            } else {
              uni.showToast({
                title: skillInfo.value.type === "teach" ? "预约成功，但聊天创建失败" : "收益确认成功，但聊天创建失败",
                icon: "none"
              });
              currentStep.value = skillInfo.value.type === "teach" ? 3 : 2;
            }
          } else {
            uni.showToast({
              title: (res == null ? void 0 : res.msg) || "创建订单失败，请重试",
              icon: "none"
            });
            formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:745", "订单创建失败:", res);
          }
        } catch (err) {
          formatAppLog("error", "at pages/booking_transaction/booking_transaction.vue:748", "创建订单异常:", err);
          uni.showToast({
            title: "创建订单失败，请重试",
            icon: "none"
          });
        } finally {
          loading.value = false;
        }
      }
      function handleOrderStatusUpdate(status) {
        switch (status) {
          case 2:
            if (currentStep.value < 3 && skillInfo.value.type === "teach") {
              uni.showToast({
                title: "支付成功",
                icon: "success"
              });
              currentStep.value = 3;
            }
            break;
          case 3:
            uni.showToast({
              title: "订单已完成",
              icon: "success"
            });
            break;
          case 4:
            uni.showToast({
              title: "订单已取消",
              icon: "none"
            });
            break;
        }
      }
      function confirmPayment() {
        createBookingOrder(true);
      }
      function goToMessages() {
        uni.switchTab({
          url: "/pages/message/message"
        });
      }
      function goToHome() {
        uni.switchTab({
          url: "/pages/home/home"
        });
      }
      onUnload(() => {
        if (wsClient.value) {
          wsClient.value.resetCallbacks();
        }
      });
      const __returned__ = { pageTitle, pageSubtitle, currentStep, skillInfo, serviceFee, discount, couponCode, message, paymentMethod, totalAmount, selectedDate, selectedTime, availableDates, availableTimes, orderId, loading, wsClient, currentUserId, initWebSocket, selectPayment, applyCoupon, getTeacherBio, getSelectedDateTime, notifyMessagePage, nextStep, prevStep, goBack, createChatSession, createChatSessionWithId, createBookingOrder, handleOrderStatusUpdate, confirmPayment, goToMessages, goToHome, ref: vue.ref, computed: vue.computed, nextTick: vue.nextTick, get onLoad() {
        return onLoad;
      }, get onUnload() {
        return onUnload;
      }, get createOrder() {
        return createOrder;
      }, get createSessions() {
        return createSessions;
      }, get WebSocketClient() {
        return WebSocketClient;
      }, get config() {
        return config;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createCommentVNode(" 页面标题 "),
      vue.createElementVNode("view", { class: "page-title" }, [
        vue.createElementVNode(
          "text",
          { class: "title" },
          vue.toDisplayString($setup.pageTitle),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "text",
          { class: "subtitle" },
          vue.toDisplayString($setup.pageSubtitle),
          1
          /* TEXT */
        )
      ]),
      vue.createCommentVNode(" 预约卡片 "),
      vue.createElementVNode("view", { class: "booking-card" }, [
        vue.createCommentVNode(" 步骤指示器 "),
        $setup.skillInfo.type === "teach" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "steps-indicator"
        }, [
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass(["step", $setup.currentStep >= 1 ? "active" : "", $setup.currentStep > 1 ? "completed" : ""])
            },
            [
              vue.createElementVNode("view", { class: "step-number" }, "1"),
              vue.createElementVNode("view", { class: "step-name" }, "确认信息")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass(["step", $setup.currentStep >= 2 ? "active" : "", $setup.currentStep > 2 ? "completed" : ""])
            },
            [
              vue.createElementVNode("view", { class: "step-number" }, "2"),
              vue.createElementVNode("view", { class: "step-name" }, "支付订单")
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass(["step", $setup.currentStep >= 3 ? "active" : ""])
            },
            [
              vue.createElementVNode("view", { class: "step-number" }, "3"),
              vue.createElementVNode("view", { class: "step-name" }, "完成预约")
            ],
            2
            /* CLASS */
          )
        ])) : (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          { key: 1 },
          [
            vue.createCommentVNode(" 学习类型的步骤指示器 "),
            vue.createElementVNode("view", { class: "steps-indicator" }, [
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["step", $setup.currentStep >= 1 ? "active" : "", $setup.currentStep > 1 ? "completed" : ""])
                },
                [
                  vue.createElementVNode("view", { class: "step-number" }, "1"),
                  vue.createElementVNode("view", { class: "step-name" }, "确认信息")
                ],
                2
                /* CLASS */
              ),
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["step", $setup.currentStep >= 2 ? "active" : ""])
                },
                [
                  vue.createElementVNode("view", { class: "step-number" }, "2"),
                  vue.createElementVNode("view", { class: "step-name" }, "完成收益")
                ],
                2
                /* CLASS */
              )
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        vue.createCommentVNode(" 步骤1：确认信息 "),
        $setup.currentStep === 1 ? (vue.openBlock(), vue.createElementBlock("view", { key: 2 }, [
          vue.createElementVNode("view", { class: "form-section" }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "ℹ️"),
              vue.createElementVNode("text", null, "预约信息确认")
            ]),
            vue.createElementVNode("view", { class: "order-summary" }, [
              vue.createElementVNode("view", { class: "summary-item" }, [
                vue.createElementVNode("text", { class: "summary-label" }, "课程名称"),
                vue.createElementVNode(
                  "text",
                  { class: "summary-value" },
                  vue.toDisplayString($setup.skillInfo.title),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "summary-item" }, [
                vue.createElementVNode("text", { class: "summary-label" }, "课程类型"),
                vue.createElementVNode(
                  "text",
                  { class: "summary-value" },
                  vue.toDisplayString($setup.skillInfo.type === "teach" ? "教学课程" : "学习需求"),
                  1
                  /* TEXT */
                )
              ]),
              $setup.skillInfo.categoryName && $setup.skillInfo.categoryName !== "undefined" ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "summary-item"
              }, [
                vue.createElementVNode("text", { class: "summary-label" }, "课程分类"),
                vue.createElementVNode(
                  "text",
                  { class: "summary-value" },
                  vue.toDisplayString($setup.skillInfo.categoryName),
                  1
                  /* TEXT */
                )
              ])) : vue.createCommentVNode("v-if", true),
              vue.createElementVNode("view", { class: "summary-item" }, [
                vue.createElementVNode(
                  "text",
                  { class: "summary-label" },
                  vue.toDisplayString($setup.skillInfo.type === "teach" ? "授课老师" : "学习者"),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "summary-value" },
                  vue.toDisplayString($setup.skillInfo.userName),
                  1
                  /* TEXT */
                )
              ]),
              $setup.skillInfo.userId ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "summary-item user-id-item"
              }, [
                vue.createElementVNode("text", { class: "summary-label" }, "用户ID"),
                vue.createElementVNode(
                  "text",
                  { class: "summary-value id-value" },
                  vue.toDisplayString($setup.skillInfo.userId),
                  1
                  /* TEXT */
                )
              ])) : vue.createCommentVNode("v-if", true),
              vue.createElementVNode("view", { class: "summary-item" }, [
                vue.createElementVNode("text", { class: "summary-label" }, "上课时间"),
                vue.createElementVNode(
                  "text",
                  { class: "summary-value" },
                  vue.toDisplayString($setup.getSelectedDateTime()),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "summary-item" }, [
                vue.createElementVNode("text", { class: "summary-label" }, "课程时长"),
                vue.createElementVNode("text", { class: "summary-value" }, "1小时")
              ]),
              vue.createElementVNode("view", { class: "summary-item" }, [
                vue.createElementVNode("text", { class: "summary-label" }, "授课方式"),
                vue.createElementVNode("text", { class: "summary-value" }, "线上授课（视频会议）")
              ])
            ])
          ]),
          vue.createCommentVNode(" 老师信息 "),
          vue.createElementVNode("view", { class: "form-section" }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "👨‍🏫"),
              vue.createElementVNode(
                "text",
                null,
                vue.toDisplayString($setup.skillInfo.type === "teach" ? "老师" : "学习者") + "信息",
                1
                /* TEXT */
              )
            ]),
            vue.createElementVNode("view", { class: "teacher-card" }, [
              vue.createElementVNode("view", { class: "teacher-avatar" }, [
                vue.createElementVNode("image", {
                  src: $setup.skillInfo.userImage || "/static/profile/user.png",
                  mode: "aspectFill"
                }, null, 8, ["src"])
              ]),
              vue.createElementVNode("view", { class: "teacher-info" }, [
                vue.createElementVNode(
                  "view",
                  { class: "teacher-name" },
                  vue.toDisplayString($setup.skillInfo.userName),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "view",
                  { class: "teacher-bio" },
                  vue.toDisplayString($setup.getTeacherBio()),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "teacher-stats" }, [
                  $setup.skillInfo.teachCount !== void 0 ? (vue.openBlock(), vue.createElementBlock(
                    "text",
                    {
                      key: 0,
                      class: "teacher-stat"
                    },
                    "教授课程: " + vue.toDisplayString($setup.skillInfo.teachCount),
                    1
                    /* TEXT */
                  )) : vue.createCommentVNode("v-if", true),
                  $setup.skillInfo.learnCount !== void 0 ? (vue.openBlock(), vue.createElementBlock(
                    "text",
                    {
                      key: 1,
                      class: "teacher-stat"
                    },
                    "学习课程: " + vue.toDisplayString($setup.skillInfo.learnCount),
                    1
                    /* TEXT */
                  )) : vue.createCommentVNode("v-if", true)
                ]),
                $setup.skillInfo.userId ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 0,
                  class: "teacher-id"
                }, [
                  vue.createElementVNode(
                    "text",
                    null,
                    "用户ID: " + vue.toDisplayString($setup.skillInfo.userId),
                    1
                    /* TEXT */
                  )
                ])) : vue.createCommentVNode("v-if", true)
              ])
            ])
          ]),
          vue.createCommentVNode(" 留言 "),
          vue.createElementVNode("view", { class: "form-section" }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "💬"),
              vue.createElementVNode(
                "text",
                null,
                vue.toDisplayString($setup.skillInfo.type === "teach" ? "留言给老师" : "留言给学员") + "（选填）",
                1
                /* TEXT */
              )
            ]),
            vue.createElementVNode("view", { class: "form-group message-group" }, [
              vue.withDirectives(vue.createElementVNode("textarea", {
                class: "form-input message-input",
                placeholder: $setup.skillInfo.type === "teach" ? "有什么想提前告知老师的，可以在这里留言..." : "有什么想提前告知学员的，可以在这里留言...",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.message = $event),
                maxlength: "200"
              }, null, 8, ["placeholder"]), [
                [vue.vModelText, $setup.message]
              ]),
              vue.createElementVNode(
                "view",
                { class: "character-count" },
                vue.toDisplayString($setup.message.length) + "/200",
                1
                /* TEXT */
              )
            ])
          ]),
          vue.createCommentVNode(" 费用信息 "),
          vue.createElementVNode("view", { class: "form-section" }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "💰"),
              vue.createElementVNode(
                "text",
                null,
                vue.toDisplayString($setup.skillInfo.type === "teach" ? "费用信息" : "收益信息"),
                1
                /* TEXT */
              )
            ]),
            vue.createElementVNode(
              "view",
              {
                class: vue.normalizeClass(["payment-summary", { "earning-summary": $setup.skillInfo.type === "learn" }])
              },
              [
                vue.createElementVNode("view", { class: "payment-item" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "label" },
                    vue.toDisplayString($setup.skillInfo.type === "teach" ? "课程费用" : "课程收益"),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "text",
                    { class: "value" },
                    vue.toDisplayString($setup.skillInfo.price) + "币 × 1小时",
                    1
                    /* TEXT */
                  )
                ]),
                $setup.discount > 0 && $setup.skillInfo.type === "teach" ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 0,
                  class: "payment-item"
                }, [
                  vue.createElementVNode("text", { class: "label" }, "优惠券"),
                  vue.createElementVNode(
                    "text",
                    { class: "value" },
                    "-" + vue.toDisplayString($setup.discount) + "币",
                    1
                    /* TEXT */
                  )
                ])) : vue.createCommentVNode("v-if", true),
                vue.createElementVNode("view", { class: "payment-total" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "label" },
                    vue.toDisplayString($setup.skillInfo.type === "teach" ? "总计" : "总收益"),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "text",
                    {
                      class: vue.normalizeClass(["amount", { "earning-amount": $setup.skillInfo.type === "learn" }])
                    },
                    vue.toDisplayString($setup.totalAmount) + "币",
                    3
                    /* TEXT, CLASS */
                  )
                ])
              ],
              2
              /* CLASS */
            )
          ]),
          vue.createCommentVNode(" 使用优惠券 (仅限教学类型) "),
          $setup.skillInfo.type === "teach" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "form-section"
          }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "🎟️"),
              vue.createElementVNode("text", null, "使用优惠券")
            ]),
            vue.createElementVNode("view", { class: "coupon-selector" }, [
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  type: "text",
                  class: "form-input",
                  placeholder: "输入优惠券码",
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.couponCode = $event)
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.couponCode]
              ]),
              vue.createElementVNode("button", {
                class: "apply-button",
                onClick: $setup.applyCoupon
              }, "应用")
            ])
          ])) : vue.createCommentVNode("v-if", true),
          vue.createElementVNode("view", { class: "form-actions" }, [
            vue.createElementVNode("button", {
              class: "btn btn-outline",
              onClick: $setup.goBack
            }, "返回"),
            vue.createElementVNode(
              "button",
              {
                class: "btn btn-primary",
                onClick: $setup.nextStep
              },
              vue.toDisplayString($setup.skillInfo.type === "teach" ? "下一步" : "确认收益"),
              1
              /* TEXT */
            )
          ])
        ])) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 步骤2：支付订单 (仅对教学类型) "),
        $setup.currentStep === 2 && $setup.skillInfo.type === "teach" ? (vue.openBlock(), vue.createElementBlock("view", { key: 3 }, [
          vue.createElementVNode("view", { class: "form-section" }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "💳"),
              vue.createElementVNode("text", null, "选择支付方式")
            ]),
            vue.createElementVNode("view", { class: "payment-methods" }, [
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["payment-method", $setup.paymentMethod === "coins" ? "selected" : ""]),
                  onClick: _cache[2] || (_cache[2] = ($event) => $setup.selectPayment("coins"))
                },
                [
                  vue.createElementVNode("text", { class: "payment-icon" }, "💰"),
                  vue.createElementVNode("text", { class: "payment-method-name" }, "技能币支付")
                ],
                2
                /* CLASS */
              ),
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["payment-method", $setup.paymentMethod === "alipay" ? "selected" : ""]),
                  onClick: _cache[3] || (_cache[3] = ($event) => $setup.selectPayment("alipay"))
                },
                [
                  vue.createElementVNode("text", { class: "payment-icon" }, "📱"),
                  vue.createElementVNode("text", { class: "payment-method-name" }, "支付宝")
                ],
                2
                /* CLASS */
              ),
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["payment-method", $setup.paymentMethod === "wechat" ? "selected" : ""]),
                  onClick: _cache[4] || (_cache[4] = ($event) => $setup.selectPayment("wechat"))
                },
                [
                  vue.createElementVNode("text", { class: "payment-icon" }, "💬"),
                  vue.createElementVNode("text", { class: "payment-method-name" }, "微信支付")
                ],
                2
                /* CLASS */
              )
            ])
          ]),
          vue.createElementVNode("view", { class: "form-section" }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "🛡️"),
              vue.createElementVNode("text", null, "交易保障")
            ]),
            vue.createElementVNode("view", { class: "order-summary" }, [
              vue.createElementVNode("view", { class: "summary-item" }, [
                vue.createElementVNode("text", { class: "summary-label" }, "课程未开始"),
                vue.createElementVNode("text", { class: "summary-value" }, "可随时取消，全额退款")
              ]),
              vue.createElementVNode("view", { class: "summary-item" }, [
                vue.createElementVNode("text", { class: "summary-label" }, "课程体验"),
                vue.createElementVNode("text", { class: "summary-value" }, "如教学质量不佳，可申请退款")
              ]),
              vue.createElementVNode("view", { class: "summary-item" }, [
                vue.createElementVNode("text", { class: "summary-label" }, "资金保障"),
                vue.createElementVNode("text", { class: "summary-value" }, "平台担保交易，确认完成后再付款给老师")
              ])
            ])
          ]),
          vue.createElementVNode("view", { class: "form-section" }, [
            vue.createElementVNode("view", { class: "section-title" }, [
              vue.createElementVNode("text", { class: "uni-icon" }, "📝"),
              vue.createElementVNode("text", null, "订单摘要")
            ]),
            vue.createElementVNode("view", { class: "payment-summary" }, [
              vue.createElementVNode("view", { class: "payment-item" }, [
                vue.createElementVNode("text", { class: "label" }, "课程费用"),
                vue.createElementVNode(
                  "text",
                  { class: "value" },
                  vue.toDisplayString($setup.skillInfo.price) + "币 × 1小时",
                  1
                  /* TEXT */
                )
              ]),
              $setup.discount > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "payment-item"
              }, [
                vue.createElementVNode("text", { class: "label" }, "优惠券"),
                vue.createElementVNode(
                  "text",
                  { class: "value" },
                  "-" + vue.toDisplayString($setup.discount) + "币",
                  1
                  /* TEXT */
                )
              ])) : vue.createCommentVNode("v-if", true),
              vue.createElementVNode("view", { class: "payment-total" }, [
                vue.createElementVNode("text", { class: "label" }, "应付金额"),
                vue.createElementVNode(
                  "text",
                  { class: "amount" },
                  vue.toDisplayString($setup.totalAmount) + "币",
                  1
                  /* TEXT */
                )
              ])
            ])
          ]),
          vue.createElementVNode("view", { class: "form-actions" }, [
            vue.createElementVNode("button", {
              class: "btn btn-outline",
              onClick: $setup.prevStep
            }, "上一步"),
            vue.createElementVNode("button", {
              class: "btn btn-primary",
              onClick: $setup.confirmPayment
            }, "确认支付")
          ])
        ])) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 步骤2：完成收益 (仅对学习类型) "),
        $setup.currentStep === 2 && $setup.skillInfo.type === "learn" ? (vue.openBlock(), vue.createElementBlock("view", { key: 4 }, [
          vue.createElementVNode("view", { class: "confirmation-card" }, [
            vue.createElementVNode("view", { class: "confirmation-icon" }, "✅"),
            vue.createElementVNode("view", { class: "confirmation-title" }, "收益确认成功！"),
            vue.createElementVNode("view", { class: "confirmation-message" }, [
              vue.createElementVNode(
                "text",
                null,
                "你已确认接受 " + vue.toDisplayString($setup.skillInfo.title) + " 课程预约",
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "text",
                null,
                "将获得 " + vue.toDisplayString($setup.skillInfo.price) + " 技能币收益",
                1
                /* TEXT */
              ),
              $setup.skillInfo.userId ? (vue.openBlock(), vue.createElementBlock(
                "text",
                { key: 0 },
                "用户ID: " + vue.toDisplayString($setup.skillInfo.userId),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true),
              vue.createElementVNode("text", null, "您可以在消息中心与学员沟通具体上课时间")
            ]),
            vue.createElementVNode("view", { class: "form-actions center" }, [
              vue.createElementVNode("button", {
                class: "btn btn-outline",
                onClick: $setup.goToMessages
              }, "去消息中心"),
              vue.createElementVNode("button", {
                class: "btn btn-primary",
                onClick: $setup.goToHome
              }, "返回首页")
            ])
          ])
        ])) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 步骤3：完成预约 (仅对教学类型) "),
        $setup.currentStep === 3 && $setup.skillInfo.type === "teach" ? (vue.openBlock(), vue.createElementBlock("view", { key: 5 }, [
          vue.createElementVNode("view", { class: "confirmation-card" }, [
            vue.createElementVNode("view", { class: "confirmation-icon" }, "✅"),
            vue.createElementVNode("view", { class: "confirmation-title" }, "预约成功！"),
            vue.createElementVNode("view", { class: "confirmation-message" }, [
              vue.createElementVNode(
                "text",
                null,
                "你已成功预约 " + vue.toDisplayString($setup.skillInfo.title) + " 课程",
                1
                /* TEXT */
              ),
              $setup.skillInfo.type === "teach" ? (vue.openBlock(), vue.createElementBlock(
                "text",
                { key: 0 },
                "已向老师 " + vue.toDisplayString($setup.skillInfo.userName) + " 发送预约请求",
                1
                /* TEXT */
              )) : (vue.openBlock(), vue.createElementBlock(
                "text",
                { key: 1 },
                "已向学习者 " + vue.toDisplayString($setup.skillInfo.userName) + " 发送预约请求",
                1
                /* TEXT */
              )),
              $setup.skillInfo.userId ? (vue.openBlock(), vue.createElementBlock(
                "text",
                { key: 2 },
                "用户ID: " + vue.toDisplayString($setup.skillInfo.userId),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true),
              vue.createElementVNode("text", null, "您可以在消息中心与对方沟通具体上课时间")
            ]),
            vue.createElementVNode("view", { class: "form-actions center" }, [
              vue.createElementVNode("button", {
                class: "btn btn-outline",
                onClick: $setup.goToMessages
              }, "去消息中心"),
              vue.createElementVNode("button", {
                class: "btn btn-primary",
                onClick: $setup.goToHome
              }, "返回首页")
            ])
          ])
        ])) : vue.createCommentVNode("v-if", true)
      ])
    ]);
  }
  const PagesBookingTransactionBookingTransaction = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "D:/vue/skilio-uni-app/pages/booking_transaction/booking_transaction.vue"]]);
  __definePage("pages/launch/launch", PagesLaunchLaunch);
  __definePage("pages/register/register", PagesRegisterRegister);
  __definePage("pages/home/home", PagesHomeHome);
  __definePage("pages/message/message", PagesMessageMessage);
  __definePage("pages/chat/chat", PagesChatChat);
  __definePage("pages/matching/matching", PagesMatchingMatching);
  __definePage("pages/release/release", PagesReleaseRelease);
  __definePage("pages/ai/ai", PagesAiAi);
  __definePage("pages/leaderboard/leaderboard", PagesLeaderboardLeaderboard);
  __definePage("pages/item/item", PagesItemItem);
  __definePage("pages/profile/profile", PagesProfileProfile);
  __definePage("pages/settings/settings", PagesSettingsSettings);
  __definePage("pages/achievements/achievements", PagesAchievementsAchievements);
  __definePage("pages/wallet/wallet", PagesWalletWallet);
  __definePage("pages/search/search", PagesSearchSearch);
  __definePage("pages/booking_transaction/booking_transaction", PagesBookingTransactionBookingTransaction);
  const _sfc_main = {
    globalData: {
      baseUrl: config.baseUrl
    },
    onLaunch: function() {
      formatAppLog("log", "at App.vue:9", "App Launch");
      uni.removeStorageSync("token");
      uni.$on("refreshChatList", (data) => {
        formatAppLog("log", "at App.vue:16", "App.vue 接收并转发 refreshChatList 事件:", data);
        setTimeout(() => {
          uni.$emit("global:refreshChatList", data);
        }, 100);
      });
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:24", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:27", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "D:/vue/skilio-uni-app/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
