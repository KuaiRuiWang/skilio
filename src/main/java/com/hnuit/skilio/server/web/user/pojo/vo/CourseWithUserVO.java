package com.hnuit.skilio.server.web.user.pojo.vo;

import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import lombok.Data;

@Data
public class CourseWithUserVO extends SkillCourses {

    /**
     * 用户名
     */
    private String userName;

    /**
     * 用户头像
     */
    private String userAvatar;
}