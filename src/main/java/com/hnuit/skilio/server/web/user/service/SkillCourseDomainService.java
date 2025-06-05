package com.hnuit.skilio.server.web.user.service;

import com.hnuit.skilio.server.web.user.pojo.dto.LearnDTO;
import com.hnuit.skilio.server.web.user.pojo.dto.TeachDTO;
import com.hnuit.skilio.server.web.user.pojo.vo.*;

import java.util.List;

public interface SkillCourseDomainService {

    /**
     * 查询skill_courses表，根据条件返回对应的数据
     *
     * @param type          课程类型，0表示想学，1表示想教
     * @param categoryId    分类ID，可选参数
     * @param searchKeyword 搜索关键字，用于模糊匹配课程名和用户名，可选参数
     * @return 带用户信息的课程列表
     */
    List<CourseWithUserVO> getRecommendedCourses(Integer type, Long categoryId, String searchKeyword);

    /**
     * 根据课程id查询课程详细信息
     *
     * @param courseId
     * @return
     */
    CourseDetailsVO getSkillDetail(Long courseId);

    List<CourseWithUserVO> getRelatedByType(Integer type, Integer pageSize);

    /**
     * 发布"我能教"技能
     *
     * @param teachDTO 教授技能DTO对象
     */
    void publishTeachSkill(TeachDTO teachDTO);

    /**
     * 发布"想学习"技能
     *
     * @param learnDTO 学习需求DTO对象
     */
    void publishLearnSkill(LearnDTO learnDTO);

    /**
     *根据用户id查询想教的课程
     * @return
     */
    List<TeachingCoursesVO> getTeachingCoursesById();

    /**
     *  根据用户id查询想学的课程
     * @return
     */
    List<LeaningCoursesVO> getLeaningCoursesByCategoryId();



}
