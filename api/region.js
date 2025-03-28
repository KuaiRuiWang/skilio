import config from '@/config/index.js'
import { commonGet } from '@/utils/request.js'

/**
 * 获取所有省份
 */
export function getAllProvinces() {
  return commonGet('/region/provinces');
}

/**
 * 根据省份ID获取城市列表
 * @param {number} provinceId - 省份ID
 */
export function getCitiesByProvinceId(provinceId) {
  return commonGet(`/region/cities/${provinceId}`);
}

/**
 * 根据城市ID获取区域列表
 * @param {number} cityId - 城市ID
 */
export function getAreasByCityId(cityId) {
  return commonGet(`/region/areas/${cityId}`);
}

/**
 * 根据区域ID获取街道列表
 * @param {number} areaId - 区域ID
 */
export function getStreetsByAreaId(areaId) {
  return commonGet(`/region/streets/${areaId}`);
}

/**
 * 获取完整的省市区街道级联数据
 */
export function getCascadeRegions() {
  return commonGet('/region/cascade');
}