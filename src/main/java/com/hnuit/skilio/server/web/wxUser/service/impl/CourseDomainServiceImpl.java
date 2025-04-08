package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.server.infra.basic.entity.Leaderboard;
import com.hnuit.skilio.server.infra.basic.entity.SkillCategories;
import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.ILeaderboardService;
import com.hnuit.skilio.server.infra.basic.service.ISkillCategoriesService;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseUserVO;
import com.hnuit.skilio.server.web.wxUser.service.CourseDomainService;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * <p>
 * 课程领域服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Service
@RequiredArgsConstructor
public class CourseDomainServiceImpl implements CourseDomainService {

    private final ISkillCoursesService skillCoursesService;
    private final ISkillCategoriesService skillCategoriesService;
    private final IUserService userService;
    private final ILeaderboardService leaderboardService;

    @Override
    public List<CourseVO> getCurrentUserTeachableCourses() {
        // 获取当前用户ID
        Long userId = BaseContext.getCurrentId();
        
        return getTeachableCoursesByUserId(userId);
    }

    @Override
    public List<CourseVO> getCurrentUserLearningCourses() {
        // 获取当前用户ID
        Long userId = BaseContext.getCurrentId();
        
        return getLearningCoursesByUserId(userId);
    }
    
    @Override
    public List<CourseVO> getTeachableCoursesByUserId(Long userId) {
        // 查询指定用户可教授的课程(type=1表示能教的课程)
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(SkillCourses::getUserId, userId)
                   .eq(SkillCourses::getType, 1);
        List<SkillCourses> courses = skillCoursesService.list(queryWrapper);
        
        return convertToVOList(courses);
    }

    @Override
    public List<CourseVO> getLearningCoursesByUserId(Long userId) {
        // 查询指定用户想学习的课程(type=0表示想学习的课程)
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(SkillCourses::getUserId, userId)
                   .eq(SkillCourses::getType, 0);
        List<SkillCourses> courses = skillCoursesService.list(queryWrapper);
        
        return convertToVOList(courses);
    }
    
    @Override
    public CourseUserVO getUserByCourseId(Long courseId) {
        // 根据课程ID查询课程信息
        SkillCourses course = skillCoursesService.getById(courseId);
        if (course == null) {
            return null;
        }
        
        // 查询用户信息
        User user = userService.getById(course.getUserId());
        if (user == null) {
            return null;
        }
        
        // 查询用户排行榜信息（含教授课程和学习课程数量）
        Leaderboard leaderboard = getLeaderboardByUserId(course.getUserId());
        
        CourseUserVO userVO = new CourseUserVO();
        userVO.setUserId(user.getId());
        userVO.setUserName(user.getName());
        userVO.setAvatarUrl(user.getAvatarUrl());
        userVO.setCourseType(course.getType());
        
        // 设置教授课程数量和学习课程数量
        if (leaderboard != null) {
            userVO.setTeachCount(leaderboard.getTeachCount());
            userVO.setLearnCount(leaderboard.getLearnCount());
        } else {
            // 如果没有排行榜数据，默认为0
            userVO.setTeachCount(0);
            userVO.setLearnCount(0);
        }
        
        return userVO;
    }
    
    @Override
    public List<CourseVO> getAllCourses() {
        // 查询所有课程
        List<SkillCourses> courses = skillCoursesService.list();
        return convertToVOList(courses);
    }
    
    @Override
    public List<CourseVO> getCoursesByType(Integer type) {
        // 根据类型查询课程
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(SkillCourses::getType, type);
        List<SkillCourses> courses = skillCoursesService.list(queryWrapper);
        
        return convertToVOList(courses);
    }
    
    @Override
    public List<CourseVO> searchCoursesByNameAndType(String keyword, Integer type) {
        if (StringUtils.isBlank(keyword)) {
            // 如果关键词为空，根据类型返回所有课程
            return type == null ? getAllCourses() : getCoursesByType(type);
        }
        
        // 1. 根据课程名称模糊查询
        LambdaQueryWrapper<SkillCourses> courseNameQuery = new LambdaQueryWrapper<>();
        courseNameQuery.like(SkillCourses::getCourseName, keyword);
        // 如果指定了类型，添加类型条件
        if (type != null) {
            courseNameQuery.eq(SkillCourses::getType, type);
        }
        List<SkillCourses> coursesByName = skillCoursesService.list(courseNameQuery);
        
        // 2. 根据用户名称模糊查询用户
        LambdaQueryWrapper<User> userNameQuery = new LambdaQueryWrapper<>();
        userNameQuery.like(User::getName, keyword);
        List<User> users = userService.list(userNameQuery);
        
        // 如果没有匹配的用户，直接返回课程名称匹配的结果
        if (users.isEmpty()) {
            return convertToVOList(coursesByName);
        }
        
        // 获取匹配的用户ID列表
        List<Long> userIds = users.stream()
                .map(User::getId)
                .collect(Collectors.toList());
        
        // 3. 查询这些用户的课程
        LambdaQueryWrapper<SkillCourses> userCoursesQuery = new LambdaQueryWrapper<>();
        userCoursesQuery.in(SkillCourses::getUserId, userIds);
        // 如果指定了类型，添加类型条件
        if (type != null) {
            userCoursesQuery.eq(SkillCourses::getType, type);
        }
        List<SkillCourses> coursesByUser = skillCoursesService.list(userCoursesQuery);
        
        // 4. 合并两个查询结果，去重
        List<SkillCourses> allCourses = new ArrayList<>();
        allCourses.addAll(coursesByName);
        allCourses.addAll(coursesByUser);
        
        // 使用课程ID去重
        List<SkillCourses> distinctCourses = allCourses.stream()
                .collect(Collectors.toMap(
                    SkillCourses::getId,
                    course -> course,
                    (existing, replacement) -> existing
                ))
                .values()
                .stream()
                .collect(Collectors.toList());
        
        return convertToVOList(distinctCourses);
    }
    
    /**
     * 获取用户排行榜信息
     * @param userId 用户ID
     * @return 排行榜信息
     */
    private Leaderboard getLeaderboardByUserId(Long userId) {
        LambdaQueryWrapper<Leaderboard> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(Leaderboard::getUserId, userId);
        return leaderboardService.getOne(queryWrapper);
    }
    
    /**
     * 将实体列表转换为VO列表
     * @param courses 课程实体列表
     * @return VO列表
     */
    private List<CourseVO> convertToVOList(List<SkillCourses> courses) {
        if (courses == null || courses.isEmpty()) {
            return new ArrayList<>();
        }
        
        // 获取所有课程涉及的分类ID
        List<Long> categoryIds = courses.stream()
                .map(SkillCourses::getCategoryId)
                .distinct()
                .collect(Collectors.toList());
                
        // 查询分类信息
        List<SkillCategories> categories = new ArrayList<>();
        if (!categoryIds.isEmpty()) {
            LambdaQueryWrapper<SkillCategories> categoryQuery = new LambdaQueryWrapper<>();
            categoryQuery.in(SkillCategories::getId, categoryIds);
            categories = skillCategoriesService.list(categoryQuery);
        }
        
        // 转换为Map便于查找
        Map<Long, String> categoryMap = categories.stream()
                .collect(Collectors.toMap(
                    SkillCategories::getId, 
                    SkillCategories::getCategoryName, 
                    (oldValue, newValue) -> oldValue));
        
        // 获取所有课程涉及的用户ID
        List<Long> userIds = courses.stream()
                .map(SkillCourses::getUserId)
                .distinct()
                .collect(Collectors.toList());
                
        // 查询用户信息
        List<User> users = new ArrayList<>();
        if (!userIds.isEmpty()) {
            LambdaQueryWrapper<User> userQuery = new LambdaQueryWrapper<>();
            userQuery.in(User::getId, userIds);
            users = userService.list(userQuery);
        }
        
        // 转换为Map便于查找
        Map<Long, User> userMap = users.stream()
                .collect(Collectors.toMap(
                    User::getId, 
                    user -> user, 
                    (oldValue, newValue) -> oldValue));
        
        // 转换为VO列表
        return courses.stream().map(course -> {
            CourseVO vo = new CourseVO();
            BeanUtils.copyProperties(course, vo);
            vo.setCategoryName(categoryMap.getOrDefault(course.getCategoryId(), ""));
            
            // 设置用户信息
            User user = userMap.get(course.getUserId());
            if (user != null) {
                vo.setUserId(user.getId());
                vo.setUserName(user.getName());
                vo.setAvatarUrl(user.getAvatarUrl());
            }
            
            return vo;
        }).collect(Collectors.toList());
    }
} 