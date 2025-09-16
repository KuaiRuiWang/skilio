// utils/release.js
import request from './request.js'
import config from '@/config/index.js'
import { COURSE_TYPES } from './constants.js'

/**
 * 获取技能分类列表
 * @returns {Promise} 返回分类列表的Promise对象
 */
export function getCategories() {
  return request.get('/categories')
}

/**
 * 发布课程
 * @param {Object} coursesDTO 课程信息
 * @returns {Promise} 返回Promise对象
 */
export function publishCourse(coursesDTO) {
  return request.post('/courses/publish', coursesDTO)
}

/**
 * 上传图片
 * @param {String} filePath 图片路径
 * @returns {Promise} 返回包含图片URL的Promise对象
 */
export function uploadImage(filePath) {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: `${config.baseUrl}/common/upload/image`,
      filePath: filePath,
      name: 'file',
      success: (uploadFileRes) => {
        try {
          // 解析返回的 JSON 字符串
          const response = JSON.parse(uploadFileRes.data)
          
          if (response.code === 1) {
            // 提取图片 URL
            const imageUrl = response.data
            resolve(imageUrl)
          } else {
            reject(new Error(response.msg || '上传失败'))
          }
        } catch (e) {
          reject(new Error('解析返回数据失败'))
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

/**
 * 保存课程为草稿
 * @param {Object} coursesDTO 课程信息
 * @returns {Promise} 返回Promise对象
 */
export function saveDraftCourse(coursesDTO) {
  return request.post('/courses/draft', coursesDTO)
}

/**
 * 获取我发布的课程列表
 * @param {Number} type 课程类型，0为教授课程，1为学习需求
 * @param {Number} page 页码
 * @param {Number} pageSize 每页数量
 * @returns {Promise} 返回Promise对象
 */
export function getMyCourses(type = COURSE_TYPES.TEACH, page = 1, pageSize = 10) {
  return request.get('/courses/my', {
    type,
    page,
    pageSize
  })
}

/**
 * 获取课程草稿
 * @param {Number} type 课程类型，0为教授课程，1为学习需求
 * @param {Number} page 页码
 * @param {Number} pageSize 每页数量
 * @returns {Promise} 返回Promise对象
 */
export function getMyDrafts(type = COURSE_TYPES.TEACH, page = 1, pageSize = 10) {
  return request.get('/courses/drafts', {
    type,
    page,
    pageSize
  })
}

/**
 * 获取课程详情
 * @param {String} courseId 课程ID
 * @returns {Promise} 返回Promise对象
 */
export function getCourseDetail(courseId) {
  return request.get(`/courses/detail/${courseId}`)
}

/**
 * 删除课程
 * @param {String} courseId 课程ID
 * @returns {Promise} 返回Promise对象
 */
export function deleteCourse(courseId) {
  return request.delete(`/courses/${courseId}`)
}

/**
 * 更新课程
 * @param {String} courseId 课程ID
 * @param {Object} coursesDTO 课程更新信息
 * @returns {Promise} 返回Promise对象
 */
export function updateCourse(courseId, coursesDTO) {
  return request.put(`/courses/${courseId}`, coursesDTO)
} 