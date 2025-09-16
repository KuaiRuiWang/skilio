import request, { get, post, put, del } from '@/utils/request.js';
const baseUrl = '/order';

/**
 * 创建订单
 * @param {Object} orderData - 订单数据
 * @returns {Promise} 包含创建结果的Promise
 */
export function createOrder(orderData) {
  return post('/wxUser/orders', orderData);
}

/**
 * 获取订单详情
 * @param {number} orderId - 订单ID
 * @returns {Promise} 包含订单详情的Promise
 */
export function getOrderDetails(orderId) {
  return get(`/wxUser/orders/${orderId}`);
}

/**
 * 获取当前用户的所有订单
 * @returns {Promise} 包含订单列表的Promise
 */
export function getAllUserOrders() {
  return get('/wxUser/orders');
}

/**
 * 获取当前用户购买的订单
 * @returns {Promise} 包含订单列表的Promise
 */
export function getUserBuyOrders() {
  return get('/wxUser/orders/buy');
}

/**
 * 获取当前用户售出的订单
 * @returns {Promise} 包含订单列表的Promise
 */
export function getUserSellOrders() {
  return get('/wxUser/orders/sell');
} 