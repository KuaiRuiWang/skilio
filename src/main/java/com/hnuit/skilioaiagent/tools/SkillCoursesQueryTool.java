package com.hnuit.YOUR_JWT_SECRETaiagent.tools;

import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.SkillCourses;
import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.SkillCategories;
import com.hnuit.YOUR_JWT_SECRETaiagent.entity.vo.SkillCoursesVO;
import com.hnuit.YOUR_JWT_SECRETaiagent.entity.vo.SkillCategoriesVO;
import com.hnuit.YOUR_JWT_SECRETaiagent.service.ISkillCoursesService;
import com.hnuit.YOUR_JWT_SECRETaiagent.service.ISkillCategoriesService;
import jakarta.annotation.Resource;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Skill Courses Query Tool - Provides comprehensive course search and category management functionality
 */
@Component
public class SkillCoursesQueryTool {

    @Resource
    private ISkillCoursesService skillCoursesService;

    @Resource
    private ISkillCategoriesService skillCategoriesService;

    @Tool(description = "Search for courses by name using fuzzy matching. Returns a list of courses that contain the specified keyword in their names.")
    public List<SkillCoursesVO> searchCoursesByName(@ToolParam(description = "Course name keyword for fuzzy search") String keyword) {
        List<SkillCourses> courses = skillCoursesService.lambdaQuery()
                .like(SkillCourses::getCourseName, keyword)
                .list();
        return convertToCoursesVO(courses);
    }

    @Tool(description = "Retrieve courses by category ID and learning type. Filters courses based on specific category and whether users want to learn or teach.")
    public List<SkillCoursesVO> searchCoursesByCategoryId(
            @ToolParam(description = "Category ID to filter courses") Long categoryId,
            @ToolParam(description = "Course type: 0 for courses user wants to learn, 1 for courses user wants to teach") Long type) {
        List<SkillCourses> courses = skillCoursesService.lambdaQuery()
                .eq(SkillCourses::getCategoryId, categoryId)
                .eq(SkillCourses::getType, type)
                .list();
        return convertToCoursesVO(courses);
    }

    @Tool(description = "Find category information by name using fuzzy matching. Returns categories that match the provided name keyword.")
    public List<SkillCategoriesVO> searchCategoryByName(@ToolParam(description = "Category name keyword for fuzzy search") String categoryName) {
        List<SkillCategories> categories = skillCategoriesService.lambdaQuery()
                .like(SkillCategories::getCategoryName, categoryName)
                .list();
        return categories.stream()
                .map(this::convertToCategoryVO)
                .collect(Collectors.toList());
    }

    /**
     * 将课程实体列表转换为VO列表，并填充分类名称
     */
    private List<SkillCoursesVO> convertToCoursesVO(List<SkillCourses> courses) {
        if (courses.isEmpty()) {
            return List.of();
        }

        // 获取所有分类ID
        List<Long> categoryIds = courses.stream()
                .map(SkillCourses::getCategoryId)
                .distinct()
                .collect(Collectors.toList());

        // 批量查询分类信息
        Map<Long, String> categoryMap = skillCategoriesService.lambdaQuery()
                .in(SkillCategories::getId, categoryIds)
                .list()
                .stream()
                .collect(Collectors.toMap(SkillCategories::getId, SkillCategories::getCategoryName));

        // 转换为VO并填充分类名称
        return courses.stream()
                .map(course -> {
                    SkillCoursesVO vo = new SkillCoursesVO();
                    BeanUtils.copyProperties(course, vo);
                    vo.setCategoryName(categoryMap.get(course.getCategoryId()));
                    return vo;
                })
                .collect(Collectors.toList());
    }

    /**
     * 将分类实体转换为VO
     */
    private SkillCategoriesVO convertToCategoryVO(SkillCategories category) {
        SkillCategoriesVO vo = new SkillCategoriesVO();
        BeanUtils.copyProperties(category, vo);
        return vo;
    }
} 