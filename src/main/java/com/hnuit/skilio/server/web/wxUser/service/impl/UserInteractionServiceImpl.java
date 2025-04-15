package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.UserBehaviorLog;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.IUserBehaviorLogService;
import com.hnuit.skilio.server.web.wxUser.service.UserInteractionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

/**
 * <p>
 * 用户交互服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserInteractionServiceImpl implements UserInteractionService {

    private final IUserBehaviorLogService userBehaviorLogService;
    private final ISkillCoursesService skillCoursesService;

    /**
     * 获取用户已交互的课程ID集合
     * 包括已浏览、已收藏、已联系等
     * @param userId 用户ID
     * @return 课程ID集合
     */
    @Override
    public Set<Long> getUserInteractedCourseIds(Long userId) {
        // 查询用户交互记录
        LambdaQueryWrapper<UserBehaviorLog> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(UserBehaviorLog::getUserId, userId)
                   .select(UserBehaviorLog::getTargetId);
        
        // 如果生产环境中数据量大，这里可能需要分页查询或使用其他优化方式
        List<UserBehaviorLog> interactions = userBehaviorLogService.list(queryWrapper);
        
        // 提取课程ID并返回
        return interactions.stream()
                .map(UserBehaviorLog::getTargetId)
                .collect(Collectors.toSet());
    }

    /**
     * 获取用户浏览过的课程分类ID集合
     * @param userId 用户ID
     * @return 分类ID集合
     */
    @Override
    public Set<Long> getUserViewedCategoryIds(Long userId) {
        // 1. 查询用户浏览过的课程ID
        LambdaQueryWrapper<UserBehaviorLog> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(UserBehaviorLog::getUserId, userId)
                   .eq(UserBehaviorLog::getBehaviorType, "view")
                   .select(UserBehaviorLog::getTargetId);
        
        List<UserBehaviorLog> interactions = userBehaviorLogService.list(queryWrapper);
        
        Set<Long> viewedCourseIds = interactions.stream()
                .map(UserBehaviorLog::getTargetId)
                .collect(Collectors.toSet());
        
        if (viewedCourseIds.isEmpty()) {
            return Collections.emptySet();
        }
        
        // 2. 查询这些课程所属的分类ID
        LambdaQueryWrapper<SkillCourses> courseQueryWrapper = new LambdaQueryWrapper<>();
        courseQueryWrapper.in(SkillCourses::getId, viewedCourseIds)
                         .select(SkillCourses::getCategoryId);
        
        List<SkillCourses> courses = skillCoursesService.list(courseQueryWrapper);
        
        // 提取分类ID并返回
        return courses.stream()
                .map(SkillCourses::getCategoryId)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());
    }

    /**
     * 获取与指定用户相似的用户ID列表
     * 基于共同兴趣、技能相似度等
     * @param userId 用户ID
     * @return 相似用户ID列表
     */
    @Override
    public List<Long> getSimilarUserIds(Long userId) {
        // 简化实现：查询与当前用户浏览过相同课程的其他用户
        // 在实际项目中，应该基于用户行为、兴趣相似度等进行更复杂的计算
        
        // 获取当前用户浏览过的课程ID
        Set<Long> viewedCourseIds = getUserViewedCourseIds(userId);
        
        if (viewedCourseIds.isEmpty()) {
            return Collections.emptyList();
        }
        
        // 查询浏览过这些课程的其他用户
        LambdaQueryWrapper<UserBehaviorLog> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.in(UserBehaviorLog::getTargetId, viewedCourseIds)
                   .ne(UserBehaviorLog::getUserId, userId)
                   .eq(UserBehaviorLog::getBehaviorType, "view")
                   .select(UserBehaviorLog::getUserId);
        
        List<UserBehaviorLog> interactions = userBehaviorLogService.list(queryWrapper);
        
        // 统计每个用户与当前用户共同浏览的课程数量
        Map<Long, Long> userCommonViewsCount = interactions.stream()
                .map(UserBehaviorLog::getUserId)
                .collect(Collectors.groupingBy(id -> id, Collectors.counting()));
        
        // 按共同浏览课程数量排序，取前10个
        return userCommonViewsCount.entrySet().stream()
                .sorted(Map.Entry.<Long, Long>comparingByValue().reversed())
                .limit(10)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
    }

    /**
     * 获取用户浏览过的课程ID集合
     * @param userId 用户ID
     * @return 课程ID集合
     */
    private Set<Long> getUserViewedCourseIds(Long userId) {
        LambdaQueryWrapper<UserBehaviorLog> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(UserBehaviorLog::getUserId, userId)
                   .eq(UserBehaviorLog::getBehaviorType, "view")
                   .select(UserBehaviorLog::getTargetId);
        
        List<UserBehaviorLog> interactions = userBehaviorLogService.list(queryWrapper);
        
        return interactions.stream()
                .map(UserBehaviorLog::getTargetId)
                .collect(Collectors.toSet());
    }

    /**
     * 记录用户查看课程的行为
     * @param userId 用户ID
     * @param courseId 课程ID
     */
    @Override
    public void recordCourseView(Long userId, Long courseId) {
        // 检查是否已有记录
        LambdaQueryWrapper<UserBehaviorLog> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(UserBehaviorLog::getUserId, userId)
                   .eq(UserBehaviorLog::getTargetId, courseId)
                   .eq(UserBehaviorLog::getBehaviorType, "view");
        
        UserBehaviorLog interaction = userBehaviorLogService.getOne(queryWrapper);
        
        LocalDateTime now = LocalDateTime.now();
        
        if (interaction != null) {
            // 更新已有记录
            interaction.setCreateTime(now);
            interaction.setCount(interaction.getCount() + 1);
            userBehaviorLogService.updateById(interaction);
        } else {
            // 创建新记录
            interaction = new UserBehaviorLog();
            interaction.setUserId(userId);
            interaction.setTargetId(courseId);
            interaction.setTargetType("course");
            interaction.setBehaviorType("view");
            interaction.setCreateTime(now);
            interaction.setCount(1);
            userBehaviorLogService.save(interaction);
        }
        
        // 更新课程的浏览次数
        SkillCourses course = skillCoursesService.getById(courseId);
        if (course != null) {
            course.setViewCount(course.getViewCount() + 1);
            skillCoursesService.updateById(course);
        }
    }

    /**
     * 记录用户收藏课程的行为
     * @param userId 用户ID
     * @param courseId 课程ID
     * @param isFavorite 是否收藏
     */
    @Override
    public void recordCourseFavorite(Long userId, Long courseId, boolean isFavorite) {
        LambdaQueryWrapper<UserBehaviorLog> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(UserBehaviorLog::getUserId, userId)
                   .eq(UserBehaviorLog::getTargetId, courseId)
                   .eq(UserBehaviorLog::getBehaviorType, "favorite");
        
        UserBehaviorLog interaction = userBehaviorLogService.getOne(queryWrapper);
        
        LocalDateTime now = LocalDateTime.now();
        
        if (isFavorite) {
            if (interaction == null) {
                // 创建收藏记录
                interaction = new UserBehaviorLog();
                interaction.setUserId(userId);
                interaction.setTargetId(courseId);
                interaction.setTargetType("course");
                interaction.setBehaviorType("favorite");
                interaction.setCreateTime(now);
                interaction.setCount(1);
                userBehaviorLogService.save(interaction);
            }
        } else {
            if (interaction != null) {
                // 删除收藏记录
                userBehaviorLogService.removeById(interaction.getId());
            }
        }
    }

    /**
     * 记录用户联系课程发布者的行为
     * @param userId 用户ID
     * @param courseId 课程ID
     */
    @Override
    public void recordCourseContact(Long userId, Long courseId) {
        LambdaQueryWrapper<UserBehaviorLog> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(UserBehaviorLog::getUserId, userId)
                   .eq(UserBehaviorLog::getTargetId, courseId)
                   .eq(UserBehaviorLog::getBehaviorType, "contact");
        
        UserBehaviorLog interaction = userBehaviorLogService.getOne(queryWrapper);
        
        LocalDateTime now = LocalDateTime.now();
        
        if (interaction != null) {
            // 更新已有记录
            interaction.setCreateTime(now);
            interaction.setCount(interaction.getCount() + 1);
            userBehaviorLogService.updateById(interaction);
        } else {
            // 创建新记录
            interaction = new UserBehaviorLog();
            interaction.setUserId(userId);
            interaction.setTargetId(courseId);
            interaction.setTargetType("course");
            interaction.setBehaviorType("contact");
            interaction.setCreateTime(now);
            interaction.setCount(1);
            userBehaviorLogService.save(interaction);
        }
    }
} 