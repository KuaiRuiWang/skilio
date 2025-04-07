package com.hnuit.skilio.server.web.user.service.impl;



import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.user.pojo.vo.CourseWithUserVO;
import com.hnuit.skilio.server.web.user.service.SkillCourseDomainService;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.UserService;
import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service("webCourseDomainService")
public class SkillCourseDomainServiceImpl implements SkillCourseDomainService {

    @Resource
    private ISkillCoursesService skillCourseService;

    @Resource
    private UserService userService;

    /**
     * 查询skill_courses表，根据type是0,1返回对应的数据
     * @param type
     * @return
     */
    public List<CourseWithUserVO> getRecommendedCourses(Integer type) {
        // 1. 获取课程列表
        List<SkillCourses> courses = skillCourseService.lambdaQuery()
                .eq(SkillCourses::getType, type)
                .eq(SkillCourses::getStatus, 1)
                .orderByDesc(SkillCourses::getCreateTime)
                .last("LIMIT 10")
                .list();

// ... existing code ...
        // 使用 Java 标准库判断列表是否为空
        if (courses == null || courses.isEmpty()) {
            return new ArrayList<>();
        }
// ... existing code ...

        // 2. 获取所有用户ID
        Set<Long> userIds = courses.stream()
                .map(SkillCourses::getUserId)
                .collect(Collectors.toSet());

        // 3. 批量查询用户信息
        Map<Long, User> userMap = userService.listByIds(userIds).stream()
                .collect(Collectors.toMap(User::getId, user -> user));

        // 4. 组装VO
        return courses.stream().map(course -> {
            CourseWithUserVO vo = new CourseWithUserVO();
            BeanUtils.copyProperties(course, vo);

            User user = userMap.get(course.getUserId());
            if (user != null) {
                vo.setUserName(user.getUsername());
                vo.setUserAvatar(user.getAvatarUrl());
            }

            return vo;
        }).collect(Collectors.toList());
    }
}