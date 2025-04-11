package com.hnuit.skilio.server.web.wxUser.converter;

import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.wxUser.pojo.entity.UserCourseInteraction;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseMatchVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseUserVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseVO;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * <p>
 * 课程转换器
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Component
public class CourseConverter {

    /**
     * 将课程实体转换为VO
     * @param course 课程实体
     * @return 课程VO
     */
    public CourseVO convertToCourseVO(SkillCourses course) {
        if (course == null) {
            return null;
        }
        CourseVO vo = new CourseVO();
        BeanUtils.copyProperties(course, vo);
        return vo;
    }

    /**
     * 将课程实体列表转换为VO列表
     * @param courses 课程实体列表
     * @return 课程VO列表
     */
    public List<CourseVO> convertToCourseVOList(List<SkillCourses> courses) {
        if (courses == null || courses.isEmpty()) {
            return new ArrayList<>();
        }
        return courses.stream()
                .map(this::convertToCourseVO)
                .collect(Collectors.toList());
    }

    /**
     * 将用户实体转换为用户VO
     * @param user 用户实体
     * @return 用户VO
     */
    public CourseUserVO convertToUserVO(User user) {
        if (user == null) {
            return null;
        }
        CourseUserVO vo = new CourseUserVO();
        BeanUtils.copyProperties(user, vo);
        return vo;
    }

    /**
     * 将课程实体转换为匹配VO
     * @param course 课程实体
     * @return 匹配VO
     */
    public CourseMatchVO convertToCourseMatchVO(SkillCourses course) {
        if (course == null) {
            return null;
        }
        CourseMatchVO vo = new CourseMatchVO();
        BeanUtils.copyProperties(course, vo);
        return vo;
    }

    /**
     * 将课程实体列表转换为匹配VO列表
     * @param courses 课程实体列表
     * @return 匹配VO列表
     */
    public List<CourseMatchVO> convertToCourseMatchVOList(List<SkillCourses> courses) {
        if (courses == null || courses.isEmpty()) {
            return new ArrayList<>();
        }
        return courses.stream()
                .map(this::convertToCourseMatchVO)
                .collect(Collectors.toList());
    }
} 