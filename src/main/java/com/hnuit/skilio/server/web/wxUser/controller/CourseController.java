package com.hnuit.skilio.server.web.wxUser.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseUserVO;
import com.hnuit.skilio.server.web.wxUser.service.CourseDomainService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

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
public class CourseController {

    private final CourseDomainService courseDomainService;

    /**
     * 获取当前用户可以教授的课程
     * @return 可教授课程列表
     */
    @GetMapping("/teachable")
    public Result<List<CourseVO>> getTeachableCourses() {
        List<CourseVO> courses = courseDomainService.getCurrentUserTeachableCourses();
        return Result.success(courses);
    }

    /**
     * 获取当前用户想学习的课程
     * @return 想学习课程列表
     */
    @GetMapping("/learning")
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
    public Result<CourseUserVO> getUserByCourseId(@PathVariable("courseId") Long courseId) {
        CourseUserVO userVO = courseDomainService.getUserByCourseId(courseId);
        return Result.success(userVO);
    }
    
    /**
     * 获取所有课程列表
     * @return 课程列表
     */
    @GetMapping("/all")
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
    public Result<List<CourseVO>> searchCourses(
            @RequestParam("keyword") String keyword,
            @RequestParam(value = "type", required = false) Integer type) {
        List<CourseVO> courses = courseDomainService.searchCoursesByNameAndType(keyword, type);
        return Result.success(courses);
    }
} 