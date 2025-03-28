"use strict";
const env = {
  dev: {
    baseUrl: "http://10.175.42.223:8080/wxUser"
  },
  prod: {
    baseUrl: "https://117.68.10.96:38350/wxUser"
  }
};
const currentEnv = "dev";
const config = {
  baseUrl: env[currentEnv].baseUrl
};
exports.config = config;
//# sourceMappingURL=../../.sourcemap/mp-weixin/config/index.js.map
