package com.hnuit.skilio.server.web.wxUser.controller;

import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.CoursesDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.CourseMatchQueryDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseUserVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseMatchVO;
import com.hnuit.skilio.server.web.wxUser.service.CourseDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * <p>
 * 课程控制器
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@RestController
@RequestMapping("/wxUser/courses")
@RequiredArgsConstructor
@Tag(name = "课程管理", description = "课程相关接口")
@Slf4j
public class CourseController {

    private final CourseDomainService courseDomainService;

    /**
     * 获取当前用户可以教授的课程
     * @return 可教授课程列表
     */
    @GetMapping("/teachable")
    @Operation(summary = "获取当前用户可教授的课程", description = "返回当前登录用户可以教授的课程列表")
    public Result<List<CourseVO>> getTeachableCourses() {
        List<CourseVO> courses = courseDomainService.getCurrentUserTeachableCourses();
        return Result.success(courses);
    }

    /**
     * 获取当前用户想学习的课程
     * @return 想学习课程列表
     */
    @GetMapping("/learning")
    @Operation(summary = "获取当前用户想学习的课程", description = "返回当前登录用户想要学习的课程列表")
    public Result<List<CourseVO>> getLearningCourses() {
        List<CourseVO> courses = courseDomainService.getCurrentUserLearningCourses();
        return Result.success(courses);
    }
    
    /**
     * 根据用户ID获取可以教授的课程
     * @param userId 用户ID
     * @return 可教授课程列表
     */
    @GetMapping("/user/{userId}/teachable")
    @Operation(summary = "获取指定用户可教授的课程", description = "根据用户ID获取该用户可以教授的课程列表")
    public Result<List<CourseVO>> getTeachableCoursesByUserId(@PathVariable("userId") Long userId) {
        List<CourseVO> courses = courseDomainService.getTeachableCoursesByUserId(userId);
        return Result.success(courses);
    }

    /**
     * 根据用户ID获取想学习的课程
     * @param userId 用户ID
     * @return 想学习课程列表
     */
    @GetMapping("/user/{userId}/learning")
    @Operation(summary = "获取指定用户想学习的课程", description = "根据用户ID获取该用户想要学习的课程列表")
    public Result<List<CourseVO>> getLearningCoursesByUserId(@PathVariable("userId") Long userId) {
        List<CourseVO> courses = courseDomainService.getLearningCoursesByUserId(userId);
        return Result.success(courses);
    }
    
    /**
     * 根据课程ID查询用户信息
     * @param courseId 课程ID
     * @return 用户信息
     */
    @GetMapping("/{courseId}/user")
    @Operation(summary = "获取课程相关用户信息", description = "根据课程ID获取与该课程相关联的用户信息")
    public Result<CourseUserVO> getUserByCourseId(@PathVariable("courseId") Long courseId) {
        log.info("getUserByCourseId: courseId={}",courseId);
        CourseUserVO userVO = courseDomainService.getUserByCourseId(courseId);
        return Result.success(userVO);
    }
    
    /**
     * 获取所有课程列表
     * @return 课程列表
     */
    @GetMapping("/all")
    @Operation(summary = "获取所有课程", description = "返回系统中的所有课程列表")
    public Result<List<CourseVO>> getAllCourses() {
        List<CourseVO> courses = courseDomainService.getAllCourses();
        return Result.success(courses);
    }
    
    /**
     * 根据课程类型获取课程列表
     * @param type 课程类型：0-想学习, 1-能教
     * @return 课程列表
     */
    @GetMapping
    @Operation(summary = "根据类型获取课程", description = "根据课程类型获取相应课程列表，类型未指定时返回所有课程")
    public Result<List<CourseVO>> getCoursesByType(@RequestParam(value = "type", required = false) Integer type) {
        List<CourseVO> courses;
        if (type != null) {
            courses = courseDomainService.getCoursesByType(type);
        } else {
            courses = courseDomainService.getAllCourses();
        }
        return Result.success(courses);
    }
    
    /**
     * 根据关键词搜索课程（模糊匹配课程名称或用户名称）
     * @param keyword 关键词
     * @param type 课程类型：0-想学习, 1-能教
     * @return 课程列表
     */
    @GetMapping("/search")
    @Operation(summary = "搜索课程", description = "根据关键词搜索课程，支持按类型筛选，模糊匹配课程名称或用户名称")
    public Result<List<CourseVO>> searchCourses(
            @RequestParam("keyword") String keyword,
            @RequestParam(value = "type", required = false) Integer type) {
        // 优先使用Elasticsearch搜索，当ES不可用时自动降级到数据库查询
        List<CourseVO> courses = courseDomainService.searchCoursesByES(keyword, type);
        return Result.success(courses);
    }

    // 发布课程
    @PostMapping("/publish")
    @Operation(summary = "发布课程", description = "创建一个新的课程")
    public Result<String> publishCourse(@RequestBody CoursesDTO coursesDTO) {
        // 简单校验
        if (coursesDTO.getCourseName() == null || coursesDTO.getCourseName().isEmpty()) {
            return Result.error("课程名称不能为空");
        }
        if (coursesDTO.getCategoryId() == null) {
            return Result.error("课程分类不能为空");
        }
        
        courseDomainService.publishCourse(coursesDTO);
        return Result.success("发布课程成功");
    }

    /**
     * 为当前用户推荐课程
     * @param limit 限制返回数量，默认为10
     * @return 推荐课程列表
     */
    @GetMapping("/recommended")
    @Operation(summary = "获取推荐课程", description = "根据用户兴趣、历史行为和技能偏好为当前用户推荐课程")
    public Result<List<CourseVO>> getRecommendedCourses(
            @RequestParam(value = "limit", defaultValue = "10") Integer limit) {
        List<CourseVO> courses = courseDomainService.getRecommendedCoursesForCurrentUser(limit);
        return Result.success(courses);
    }
    
    /**
     * 获取热门想学课程
     * @param limit 限制返回数量，默认为10
     * @return 热门想学课程列表
     */
    @GetMapping("/popular")
    @Operation(summary = "获取热门想学课程", description = "返回系统中热门的想学习课程")
    public Result<List<CourseVO>> getPopularLearningCourses(
            @RequestParam(value = "limit", defaultValue = "10") Integer limit) {
        List<CourseVO> courses = courseDomainService.getPopularLearningCourses(limit);
        return Result.success(courses);
    }
    
    /**
     * 匹配课程
     * @param queryDTO 查询条件
     * @return 匹配的课程列表（分页）
     */
    @PostMapping("/match")
    @Operation(summary = "匹配课程", description = "根据查询条件匹配课程，支持分页、排序和筛选")
    public Result<PageResult<CourseMatchVO>> matchCourses(@RequestBody CourseMatchQueryDTO queryDTO) {
        PageResult<CourseMatchVO> result = courseDomainService.matchCourses(queryDTO);
        return Result.success(result);
    }

    /**
     * 根据分类ID获取课程列表
     * @param categoryId 分类ID
     * @return 课程列表
     */
    @GetMapping("/category/{categoryId}")
    @Operation(summary = "根据分类获取课程", description = "根据指定的分类ID获取课程列表")
    public Result<List<CourseVO>> getCoursesByCategoryId(@PathVariable("categoryId") Long categoryId) {
        List<CourseVO> courses = courseDomainService.getCoursesByCategoryId(categoryId);
        return Result.success(courses);
    }

    /**
     * 根据课程ID获取课程详情
     * @param courseId 课程ID
     * @return 课程详情
     */
    @GetMapping("/{courseId}")
    @Operation(summary = "获取课程详情", description = "根据课程ID获取课程详情")
    public Result<CourseVO> getCourseById(@PathVariable("courseId") Long courseId) {
        CourseVO course = courseDomainService.getCourseById(courseId);
        return Result.success(course);
    }

} 