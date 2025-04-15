package com.hnuit.skilio.server.web.wxUser.service;

import java.util.List;
import java.util.Set;

/**
 * <p>
 * 用户交互服务接口
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
public interface UserInteractionService {
    
    /**
     * 获取用户已交互的课程ID集合
     * 包括已浏览、已收藏、已联系等
     * @param userId 用户ID
     * @return 课程ID集合
     */
    Set<Long> getUserInteractedCourseIds(Long userId);
    
    /**
     * 获取用户浏览过的课程分类ID集合
     * @param userId 用户ID
     * @return 分类ID集合
     */
    Set<Long> getUserViewedCategoryIds(Long userId);
    
    /**
     * 获取与指定用户相似的用户ID列表
     * 基于共同兴趣、技能相似度等
     * @param userId 用户ID
     * @return 相似用户ID列表
     */
    List<Long> getSimilarUserIds(Long userId);
    
    /**
     * 记录用户查看课程的行为
     * @param userId 用户ID
     * @param courseId 课程ID
     */
    void recordCourseView(Long userId, Long courseId);
    
    /**
     * 记录用户收藏课程的行为
     * @param userId 用户ID
     * @param courseId 课程ID
     * @param isFavorite 是否收藏
     */
    void recordCourseFavorite(Long userId, Long courseId, boolean isFavorite);
    
    /**
     * 记录用户联系课程发布者的行为
     * @param userId 用户ID
     * @param courseId 课程ID
     */
    void recordCourseContact(Long userId, Long courseId);
} 