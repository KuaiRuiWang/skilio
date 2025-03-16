"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_dateformat2 = common_vendor.resolveComponent("uni-dateformat");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_easycom_uni_icons2 + _easycom_uni_dateformat2 + _easycom_uni_popup2)();
}
const _easycom_uni_icons = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-icons/uni-icons.js";
const _easycom_uni_dateformat = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-dateformat/uni-dateformat.js";
const _easycom_uni_popup = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-popup/uni-popup.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_uni_dateformat + _easycom_uni_popup)();
}
const _sfc_main = {
  __name: "my",
  setup(__props) {
    const token = common_vendor.index.getStorageSync("token");
    common_vendor.onLoad(() => {
      if (!token) {
        common_vendor.index.redirectTo({ url: "pages/launch/launch" });
        return;
      }
      getUserInfo();
    });
    const getUserInfo = () => {
      utils_request.request({
        url: "/user/getUserInfo",
        // 接口路径
        method: "GET"
      }).then((res) => {
        userInfo.value = res.data;
        common_vendor.index.__f__("log", "at pages/my/my.vue:142", res.data);
      }).catch((err) => {
        common_vendor.index.__f__("error", "at pages/my/my.vue:145", "请求失败,请检查网络环境", err);
      });
    };
    const userInfo = common_vendor.ref({
      id: null,
      // 数字类型用null，字符串类型可用''
      name: "",
      sex: "",
      phone: "",
      email: "",
      id_number: "",
      avatar: "http://8.134.185.186:9000/skilio/image/2025-03-15/bd8efb41-9572-48f7-ba56-7a5d2e81774e.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minio_twTcAx%2F20250315%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250315T094357Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=b966b6795e0caec9d47b2a7c499cc37d9b9a85d20399d70a11782fc33e5db64c",
      create_time: ""
    });
    const skilioCoins = common_vendor.ref(0);
    const idType = common_vendor.computed(() => userInfo.id_number ? "已实名" : "未实名");
    const idNumberMasked = common_vendor.computed(() => {
      if (!userInfo.id_number)
        return "";
      const str = userInfo.id_number;
      return `${str.substr(0, 3)}************${str.substr(-4)}`;
    });
    const changeAvatar = () => {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["original", "compressed"],
        sourceType: ["album"],
        success: function(res) {
          const tempFilePaths = res.tempFilePaths;
          common_vendor.index.uploadFile({
            url: "http://localhost:8080/common/upload/image",
            filePath: tempFilePaths[0],
            name: "file",
            success: (uploadFileRes) => {
              try {
                const response = JSON.parse(uploadFileRes.data);
                if (response.code === 1) {
                  const imageUrl = response.data;
                  common_vendor.index.__f__("log", "at pages/my/my.vue:200", imageUrl);
                  userInfo.value.avatar = imageUrl;
                  updataUserInfo();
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
                common_vendor.index.__f__("error", "at pages/my/my.vue:218", "解析响应数据失败:", error);
                common_vendor.index.showToast({
                  title: "数据解析失败",
                  icon: "none"
                });
              }
            },
            fail: (error) => {
              common_vendor.index.__f__("error", "at pages/my/my.vue:227", "上传失败:", error);
              common_vendor.index.showToast({
                title: "上传失败，请重试",
                icon: "none"
              });
            }
          });
        },
        fail: (error) => {
          common_vendor.index.__f__("error", "at pages/my/my.vue:237", "选择图片失败:", error);
          common_vendor.index.showToast({
            title: "选择图片失败",
            icon: "none"
          });
        }
      });
    };
    const editPopup = common_vendor.ref(null);
    const editField = common_vendor.ref("");
    const editValue = common_vendor.ref("");
    const title = common_vendor.ref("");
    const openEditPopup = (field) => {
      if (field === "phone") {
        title.value = "手机号码";
      } else if (field === "email") {
        title.value = "电子邮箱";
      } else if (field === "name") {
        title.value = "名字";
      }
      editField.value = field;
      editValue.value = userInfo.value[field] || "";
      editPopup.value.open();
    };
    const closeEditPopup = () => {
      editPopup.value.close();
    };
    const saveEdit = () => {
      userInfo.value[editField.value] = editValue.value;
      closeEditPopup();
      updataUserInfo();
    };
    const updataUserInfo = () => {
      utils_request.request({
        url: "/user/updateUserInfo",
        method: "PUT",
        data: userInfo.value
      }).then((res) => {
        common_vendor.index.__f__("log", "at pages/my/my.vue:281", res);
        getUserInfo();
      });
    };
    const location = common_vendor.ref("");
    const x = common_vendor.ref(0);
    const y = common_vendor.ref(0);
    const getLocation = () => {
      const that = common_vendor.ref(null);
      try {
        const res = common_vendor.index.getSetting({
          success: (res2) => {
            common_vendor.index.__f__("log", "at pages/my/my.vue:296", res2);
            if (!res2.authSetting["scope.userLocation"]) {
              common_vendor.index.authorize({
                scope: "scope.userLocation",
                success: () => {
                  common_vendor.index.getLocation({
                    type: "wgs84",
                    success: (res3) => {
                      that.value = res3.longitude;
                      y.value = res3.latitude;
                      common_vendor.index.__f__("log", "at pages/my/my.vue:309", "当前位置的经度：", res3.longitude);
                      common_vendor.index.__f__("log", "at pages/my/my.vue:310", "当前位置的纬度：", res3.latitude);
                      common_vendor.index.showToast({
                        title: `当前位置的经纬度：${res3.longitude},${res3.latitude}`,
                        icon: "success",
                        mask: true
                      });
                    },
                    fail: (error) => {
                      common_vendor.index.__f__("error", "at pages/my/my.vue:318", "定位失败", error);
                    }
                  });
                },
                fail: (error) => {
                  common_vendor.index.__f__("error", "at pages/my/my.vue:323", "授权失败", error);
                  common_vendor.index.showModal({
                    title: "提示",
                    content: "若点击不授权，将无法使用位置功能",
                    cancelText: "不授权",
                    confirmText: "授权",
                    success: (res3) => {
                      if (res3.confirm) {
                        common_vendor.index.openSetting();
                      }
                    }
                  });
                }
              });
            } else {
              common_vendor.index.getLocation({
                type: "wgs84",
                success: (res3) => {
                  x.value = res3.longitude;
                  y.value = res3.latitude;
                  getLocationByXY(x.value, y.value);
                  common_vendor.index.showToast({
                    title: `当前位置的经纬度：${res3.longitude},${res3.latitude}`,
                    icon: "success",
                    mask: true
                  });
                },
                fail: (error) => {
                  common_vendor.index.showToast({
                    title: "请勿频繁调用！",
                    icon: "none"
                  });
                }
              });
            }
          }
        });
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/my.vue:362", "获取设置失败", error);
      }
    };
    const getLocationByXY = (x2, y2) => {
      common_vendor.index.__f__("log", "at pages/my/my.vue:366", "当前位置的经度:", x2, "当前位置的纬度:", y2);
    };
    return (_ctx, _cache) => {
      return {
        a: userInfo.value.avatar || "/static/avatar-default.png",
        b: common_vendor.p({
          type: "camera-filled",
          size: "24",
          color: "#fff"
        }),
        c: common_vendor.o(changeAvatar),
        d: common_vendor.t(userInfo.value.name || "未设置姓名"),
        e: common_vendor.o(($event) => openEditPopup("name")),
        f: common_vendor.t(userInfo.value.id),
        g: common_vendor.p({
          type: "wallet",
          size: "24",
          color: "#2196F3"
        }),
        h: common_vendor.t(skilioCoins.value),
        i: common_vendor.p({
          type: "videocam",
          size: "24",
          color: "#2196F3"
        }),
        j: common_vendor.t(skilioCoins.value),
        k: common_vendor.p({
          type: "forward",
          size: "20",
          color: "#BDBDBD"
        }),
        l: common_vendor.p({
          type: "location",
          size: "24",
          color: "#2196F3"
        }),
        m: common_vendor.t(location.value || "未获到地址"),
        n: common_vendor.o(getLocation),
        o: common_vendor.p({
          type: "phone-filled",
          size: "24",
          color: "#2196F3"
        }),
        p: common_vendor.t(userInfo.value.phone || "点击绑定"),
        q: common_vendor.p({
          type: "forward",
          size: "20",
          color: "#BDBDBD"
        }),
        r: common_vendor.o(($event) => openEditPopup("phone")),
        s: common_vendor.p({
          type: "email-filled",
          size: "24",
          color: "#FF5722"
        }),
        t: common_vendor.t(userInfo.value.email || "点击绑定"),
        v: common_vendor.p({
          type: "forward",
          size: "20",
          color: "#BDBDBD"
        }),
        w: common_vendor.o(($event) => openEditPopup("email")),
        x: common_vendor.p({
          type: "person-filled",
          size: "24",
          color: "#4CAF50"
        }),
        y: common_vendor.t(userInfo.value.sex),
        z: common_vendor.t(idType.value),
        A: common_vendor.p({
          type: "lock-filled",
          size: "24",
          color: "#9C27B0"
        }),
        B: common_vendor.t(idNumberMasked.value || "未认证"),
        C: common_vendor.t(idNumberMasked.value ? "已认证" : "去认证"),
        D: idNumberMasked.value ? 1 : "",
        E: common_vendor.p({
          type: "calendar-filled",
          size: "24",
          color: "#009688"
        }),
        F: common_vendor.p({
          date: userInfo.value.createTime
        }),
        G: common_vendor.t(title.value),
        H: common_vendor.o(closeEditPopup),
        I: common_vendor.p({
          type: "close",
          size: "24",
          color: "#999"
        }),
        J: `请输入${title.value}`,
        K: editValue.value,
        L: common_vendor.o(($event) => editValue.value = $event.detail.value),
        M: common_vendor.o(saveEdit),
        N: common_vendor.sr(editPopup, "2f1ef635-13", {
          "k": "editPopup"
        }),
        O: common_vendor.p({
          type: "bottom"
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-2f1ef635"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/my.js.map
