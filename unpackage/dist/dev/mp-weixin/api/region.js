"use strict";
const common_vendor = require("../common/vendor.js");
const config_index = require("../config/index.js");
const BASE_URL = config_index.config.baseUrl.replace("/wxUser", "");
function getAllProvinces() {
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: `${BASE_URL}/region/provinces`,
      method: "GET",
      success: (res) => {
        resolve(res.data);
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}
function getCitiesByProvinceId(provinceId) {
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: `${BASE_URL}/region/cities/${provinceId}`,
      method: "GET",
      success: (res) => {
        resolve(res.data);
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}
function getAreasByCityId(cityId) {
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: `${BASE_URL}/region/areas/${cityId}`,
      method: "GET",
      success: (res) => {
        resolve(res.data);
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}
function getStreetsByAreaId(areaId) {
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: `${BASE_URL}/region/streets/${areaId}`,
      method: "GET",
      success: (res) => {
        resolve(res.data);
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}
function getCascadeRegions() {
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: `${BASE_URL}/region/cascade`,
      method: "GET",
      success: (res) => {
        resolve(res.data);
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}
exports.getAllProvinces = getAllProvinces;
exports.getAreasByCityId = getAreasByCityId;
exports.getCascadeRegions = getCascadeRegions;
exports.getCitiesByProvinceId = getCitiesByProvinceId;
exports.getStreetsByAreaId = getStreetsByAreaId;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/region.js.map
