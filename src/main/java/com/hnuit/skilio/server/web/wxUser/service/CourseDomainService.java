package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.CoursesDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.CourseMatchQueryDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseUserVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseMatchVO;
import java.util.List;

/**
 * <p>
 * 课程领域服务接口
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
public interface CourseDomainService {

    /**
     * 获取当前用户可以教授的课程
     * @return 课程列表
     */
    List<CourseVO> getCurrentUserTeachableCourses();

    /**
     * 获取当前用户想学习的课程
     * @return 课程列表
     */
    List<CourseVO> getCurrentUserLearningCourses();

    /**
     * 根据用户ID获取可以教授的课程
     * @param userId 用户ID
     * @return 课程列表
     */
    List<CourseVO> getTeachableCoursesByUserId(Long userId);

    /**
     * 根据用户ID获取想学习的课程
     * @param userId 用户ID
     * @return 课程列表
     */
    List<CourseVO> getLearningCoursesByUserId(Long userId);

    /**
     * 根据课程ID查询用户信息
     * @param courseId 课程ID
     * @return 用户信息
     */
    CourseUserVO getUserByCourseId(Long courseId);

    /**
     * 获取所有课程列表
     * @return 课程列表
     */
    List<CourseVO> getAllCourses();

    /**
     * 根据课程类型获取课程列表
     * @param type 课程类型：0-想学习, 1-能教
     * @return 课程列表
     */
    List<CourseVO> getCoursesByType(Integer type);

    /**
     * 根据关键词搜索课程（模糊匹配课程名称或用户名称）
     * @param keyword 关键词
     * @param type 课程类型：0-想学习, 1-能教, null-所有类型
     * @return 课程列表
     */
    List<CourseVO> searchCoursesByNameAndType(String keyword, Integer type);

    /**
     * 使用Elasticsearch搜索课程
     * 优先使用ES查询，当ES不可用时使用数据库查询
     * @param keyword 关键词
     * @param type 课程类型：0-想学习, 1-能教, null-所有类型
     * @return 课程列表
     */
    List<CourseVO> searchCoursesByES(String keyword, Integer type);

    /**
     * 发布课程
     * @param coursesDTO 课程信息
     */
    void publishCourse(CoursesDTO coursesDTO);
    
    /**
     * 为当前用户推荐课程
     * 根据用户兴趣、历史行为和技能偏好推荐课程
     * @param limit 限制返回数量
     * @return 推荐课程列表
     */
    List<CourseVO> getRecommendedCoursesForCurrentUser(Integer limit);
    
    /**
     * 获取热门想学课程
     * 根据热度（如查看次数、关注数）排序
     * @param limit 限制返回数量
     * @return 热门想学课程列表
     */
    List<CourseVO> getPopularLearningCourses(Integer limit);
    
    /**
     * 根据查询条件匹配课程
     * 支持分页、排序和筛选
     * @param queryDTO 查询条件
     * @return 分页结果
     */
    PageResult<CourseMatchVO> matchCourses(CourseMatchQueryDTO queryDTO);

    /**
     * 根据分类ID获取课程列表
     * @param categoryId 分类ID
     * @return 课程列表
     */
    List<CourseVO> getCoursesByCategoryId(Long categoryId);

    CourseVO getCourseById(Long courseId);
}