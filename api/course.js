import request, { get, post, put, del } from '@/utils/request.js';
const baseUrl = '/courses';

/**
 * 获取当前用户可以教授的课程
 * @returns {Promise} 包含可教授课程列表的Promise
 */
export const getTeachableCourses = () => {
  return get(baseUrl + '/teachable');
};

/**
 * 获取当前用户想学习的课程
 * @returns {Promise} 包含想学习课程列表的Promise
 */
export const getLearningCourses = () => {
  return get(baseUrl + '/learning');
};

/**
 * 获取所有课程列表
 * @returns {Promise} 包含所有课程列表的Promise
 */
export const getAllCourses = () => {
  return get(baseUrl + '/all');
};

/**
 * 根据课程ID获取用户信息
 * @param {Number} courseId 课程ID
 * @returns {Promise} 包含用户信息的Promise
 */
export const getUserByCourseId = (courseId) => {
  if (!courseId || courseId.trim() === '') {
    console.log('无效的课程ID，无法获取用户信息');
    return;
  }
  return get(baseUrl + `/${String(courseId)}/user`);
};

/**
 * 获取当前用户的所有课程（包括可教授和想学习）
 * @returns {Promise} 包含所有课程列表的Promise，按类型区分
 */
export const getAllUserCourses = async () => {
  try {
    const [teachable, learning] = await Promise.all([
      getTeachableCourses(),
      getLearningCourses()
    ]);
    
    return {
      code: 1,
      msg: null,
      data: {
        teachable: teachable.data || [],
        learning: learning.data || []
      }
    };
  } catch (error) {
    console.error('获取所有课程失败', error);
    return {
      code: 0,
      msg: '获取课程数据失败',
      data: {
        teachable: [],
        learning: []
      }
    };
  }
};

/**
 * 根据关键词搜索课程（模糊匹配课程名称或用户名称）
 * @param {String} keyword 关键词
 * @param {Number} type 课程类型：0-想学习, 1-能教（可选）
 * @returns {Promise} 包含课程列表的Promise
 */
export const searchCourses = (keyword, type) => {
  if (!keyword) {
    return Promise.reject(new Error('搜索关键词不能为空'));
  }
  
  let url = baseUrl + '/search?keyword=' + encodeURIComponent(keyword);
  if (type !== undefined && type !== null) {
    url += '&type=' + type;
  }
  
  return get('/wxUser/courses/search', { keyword, type });
};

/**
 * 获取推荐课程列表
 * @param {Number} type 课程类型：0-想学习, 1-能教
 * @param {Number} categoryId 分类ID（可选）
 * @param {String} searchKeyword 搜索关键字（可选）
 * @returns {Promise} 包含推荐课程列表的Promise
 */
export const getRecommendedCourses = (type, categoryId, searchKeyword) => {
  const params = { type };
  
  if (categoryId !== undefined && categoryId !== null) {
    params.categoryId = categoryId;
  }
  
  if (searchKeyword && searchKeyword.trim()) {
    params.searchKeyword = searchKeyword.trim();
  }
  
  return get(baseUrl + '/recommended', params);
};

/**
 * 获取课程详情
 * @param {number} courseId - 课程ID
 * @returns {Promise} 包含课程详情的Promise
 */
export function getCourseById(courseId) {
  return get(`/wxUser/courses/${courseId}`);
}

/**
 * 获取课程分类下的课程列表
 * @param {number} categoryId - 分类ID
 * @returns {Promise} 包含课程列表的Promise
 */
export const getCoursesByCategoryId = (categoryId) => {
  return get(`/wxUser/courses/category/${categoryId}`);
};

/**
 * 删除课程
 * @param {number} courseId - 课程ID
 * @returns {Promise} 包含删除结果的Promise
 */
export const deleteCourse = (courseId) => {
  return del(`/wxUser/courses/${courseId}`);
};


