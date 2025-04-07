package com.hnuit.skilio.server.web.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.UserService;
import com.hnuit.skilio.server.web.user.pojo.vo.CourseWithUserVO;
import com.hnuit.skilio.server.web.user.service.SkillCourseDomainService;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class SkillCourseDomainServiceImpl implements SkillCourseDomainService {

    @Resource
    private ISkillCoursesService skillCourseService;

    @Resource
    private UserService userService;

    @Override
    public List<CourseWithUserVO> getRecommendedCourses(Integer type, Integer categoryId) {
        // 1. 构建查询条件
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<SkillCourses>()
                .eq(SkillCourses::getType, type)
                .eq(SkillCourses::getStatus, 1) // 假设1是正常状态
                .eq(categoryId != null, SkillCourses::getCategoryId, categoryId) // 如果categoryId不为空，则添加分类条件
                .orderByDesc(SkillCourses::getCreateTime)
                .last("LIMIT 10"); // 限制返回10条

        // 2. 查询课程列表
        List<SkillCourses> courses = skillCourseService.list(queryWrapper);

        if (courses.isEmpty()) {
            return new ArrayList<>();
        }

        // 3. 获取所有用户ID
        Set<Long> userIds = courses.stream()
                .map(SkillCourses::getUserId)
                .collect(Collectors.toSet());

        // 4. 批量查询用户信息
        Map<Long, User> userMap = userService.listByIds(userIds)
                .stream()
                .collect(Collectors.toMap(User::getId, user -> user));

        // 5. 组装VO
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