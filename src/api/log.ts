import request from '@/utils/request';

/**
 * 日志查询参数接口
 */
export interface LogQueryParams {
  page?: number;
  pageSize?: number;
  searchQuery?: string;
  operationType?: string;
  module?: string;
  operator?: string;
  startDate?: string;
  endDate?: string;
  ipAddress?: string;
}

/**
 * 分页查询日志列表
 * @param data 查询参数
 * @returns {Promise}
 */
export function getLogsList(data: LogQueryParams) {
  return request({
    url: '/admin/logs/list',
    method: 'post',
    data
  });
}

/**
 * 获取日志统计数据
 * @returns {Promise}
 */
export function getLogsStatistics() {
  return request({
    url: '/admin/logs/statistics',
    method: 'get'
  });
}

/**
 * 获取日志详情
 * @param {number} id 日志ID
 * @returns {Promise}
 */
export function getLogDetail(id: number) {
  return request({
    url: `/admin/logs/${id}`,
    method: 'get'
  });
}

/**
 * 导出日志
 * @param {LogQueryParams} data 查询参数
 * @returns {Promise}
 */
export function exportLogs(data: LogQueryParams) {
  return request({
    url: '/admin/logs/export',
    method: 'post',
    data,
    responseType: 'blob'
  });
}

/**
 * 清除旧日志
 * @returns {Promise}
 */
export function clearOldLogs() {
  return request({
    url: '/admin/logs/clear',
    method: 'post'
  });
}

/**
 * 清除今日之前的日志
 * @param {number} days 天数，默认为1表示今日之前
 * @returns {Promise}
 */
export function clearBeforeTodayLogs(days: number = 1) {
  return request({
    url: '/admin/logs/clearBefore',
    method: 'post',
    data: { days }
  });
} 