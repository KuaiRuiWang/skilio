import config from '@/config/index.js'

const BASE_URL = config.baseUrl.replace('/wxUser', '')

/**
 * 获取所有省份
 */
export function getAllProvinces() {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}/region/provinces`,
      method: 'GET',
      success: (res) => {
        resolve(res.data)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

/**
 * 根据省份ID获取城市列表
 * @param {number} provinceId - 省份ID
 */
export function getCitiesByProvinceId(provinceId) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}/region/cities/${provinceId}`,
      method: 'GET',
      success: (res) => {
        resolve(res.data)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

/**
 * 根据城市ID获取区域列表
 * @param {number} cityId - 城市ID
 */
export function getAreasByCityId(cityId) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}/region/areas/${cityId}`,
      method: 'GET',
      success: (res) => {
        resolve(res.data)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

/**
 * 根据区域ID获取街道列表
 * @param {number} areaId - 区域ID
 */
export function getStreetsByAreaId(areaId) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}/region/streets/${areaId}`,
      method: 'GET',
      success: (res) => {
        resolve(res.data)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

/**
 * 获取完整的省市区街道级联数据
 */
export function getCascadeRegions() {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}/region/cascade`,
      method: 'GET',
      success: (res) => {
        resolve(res.data)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}