package com.hnuit.skilio.server.web.user.service;

import com.hnuit.skilio.server.web.user.pojo.vo.CourseWithUserVO;

import java.util.List;

public interface SkillCourseDomainService {

    /**
     * 查询skill_courses表，根据type是0,1返回对应的数据
     * @param type
     * @return
     */
    List<CourseWithUserVO> getRecommendedCourses(Integer type,Integer categoryId);
}
