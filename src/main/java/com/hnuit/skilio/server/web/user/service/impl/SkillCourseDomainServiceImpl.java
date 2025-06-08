package com.hnuit.skilio.server.web.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.toolkit.Assert;
import com.baomidou.mybatisplus.core.toolkit.CollectionUtils;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.server.infra.basic.entity.*;
import com.hnuit.skilio.server.infra.basic.mapper.SkillCoursesMapper;
import com.hnuit.skilio.server.infra.basic.service.*;
import com.hnuit.skilio.server.web.user.pojo.dto.LearnDTO;
import com.hnuit.skilio.server.web.user.pojo.dto.TeachDTO;
import com.hnuit.skilio.server.web.user.pojo.vo.*;
import com.hnuit.skilio.server.web.user.service.SkillCourseDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

@Slf4j
@Service("webSkillCourseDomainServiceImpl")
public class SkillCourseDomainServiceImpl implements SkillCourseDomainService {

    @Resource
    private ISkillCoursesService skillCourseService;

    @Resource
    private ISkillTeachService skillTeachService;

    @Resource
    private ISkillLearnService skillLearnService;

    @Resource
    private IUserService userService;



    @Resource
    private SkillCoursesMapper skillCoursesMapper; // 注入 SkillCoursesMapper

    public List<CourseWithUserVO> getRecommendedCourses(Integer type, Long categoryId, String searchKeyword) {

        // 1. 如果有搜索关键字，先查询匹配的用户ID
        Set<Long> matchedUserIds = null;
        if (searchKeyword != null && !searchKeyword.trim().isEmpty()) {
            // 查询用户名包含关键字的用户
            LambdaQueryWrapper<User> userQuery = new LambdaQueryWrapper<User>().like(User::getUsername,
                    searchKeyword.trim());
            matchedUserIds = userService.list(userQuery).stream().map(User::getId).collect(Collectors.toSet());
        }

        // 2. 构建课程查询条件
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<SkillCourses>()
                .eq(SkillCourses::getType, type).eq(SkillCourses::getStatus, 1) // 假设1是正常状态
                .eq(categoryId != null, SkillCourses::getCategoryId, categoryId); // 如果categoryId不为空，则添加分类条件

        // 3. 添加搜索条件：课程名称模糊匹配 OR 用户ID在匹配列表中
        // ... existing code ...
        if (searchKeyword != null && !searchKeyword.trim().isEmpty()) {
            // 将 matchedUserIds 赋值给一个 final 变量
            final Set<Long> finalMatchedUserIds = matchedUserIds;
            queryWrapper.and(wrapper -> {
                wrapper.like(SkillCourses::getCourseName, searchKeyword.trim());
                // 使用 final 变量
                if (finalMatchedUserIds != null && !finalMatchedUserIds.isEmpty()) {
                    wrapper.or().in(SkillCourses::getUserId, finalMatchedUserIds);
                }
            });
        }
        // ... existing code ...

        // 4. 添加排序和限制
        queryWrapper.orderByDesc(SkillCourses::getCreateTime).last("LIMIT 10"); // 限制返回10条

        // 5. 查询课程列表
        List<SkillCourses> courses = skillCourseService.list(queryWrapper);

        if (courses.isEmpty()) {
            return new ArrayList<>();
        }

        // 6. 获取所有用户ID
        Set<Long> userIds = courses.stream().map(SkillCourses::getUserId).collect(Collectors.toSet());

        // 7. 批量查询用户信息
        Map<Long, User> userMap = userService.listByIds(userIds).stream()
                .collect(Collectors.toMap(User::getId, user -> user));

        // 8. 组装VO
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

    /**
     * 根据课程id查询课程详细信息
     * 
     * @param courseId
     * @return
     */
    /**
     * 根据课程ID获取课程详情视图对象
     *
     * @param courseId 课程ID（对应URL中的201，如 localhost:5174/skill?201）
     * @return CourseDetailsVO
     * @throws IllegalArgumentException 课程不存在或用户不存在时抛出
     */
    public CourseDetailsVO getSkillDetail(Long courseId) {
        // 1. 查询课程基础信息
        SkillCourses course = skillCourseService.getById(courseId);
        Assert.notNull(course, "课程不存在");

        // 2. 查询关联用户信息
        User user = userService.getById(course.getUserId());
        Assert.notNull(user, "课程发布者不存在");

        // 3. 组装VO对象
        return CourseDetailsVO.builder().id(course.getId()).type(course.getType()).courseName(course.getCourseName())
                .imageUrl(course.getImageUrl()).skillcoinPrice(course.getSkillcoinPrice().intValue())
                .description(course.getDescription()).userId(user.getId().intValue()).username(user.getUsername())
                .avatarUrl(user.getAvatarUrl()).bio(user.getBio()).build();
    }

    /**
     * 根据课程类型获取推荐课程（带用户信息）
     * 
     * @param type     课程类型(0:想学, 1:想教)
     * @param pageSize 返回数量
     * @return 带用户信息的课程列表
     */
    public List<CourseWithUserVO> getRelatedByType(Integer type, Integer pageSize) {
        // 1. 参数校验
        if (type != 0 && type != 1) {
            throw new IllegalArgumentException("课程类型只能是0(想学)或1(想教)");
        }
        pageSize = Math.max(1, pageSize); // 至少返回1条

        // 2. 使用Service层方法查询课程
        List<SkillCourses> courses = skillCourseService.lambdaQuery()
                .eq(SkillCourses::getType, type) // 精确匹配类型
                .orderByDesc(SkillCourses::getCreateTime) // 按最新排序
                .last("LIMIT " + pageSize) // 限制数量
                .list();

        if (CollectionUtils.isEmpty(courses)) {
            return Collections.emptyList();
        }

        // 3. 批量查询关联用户
        Map<Long, User> userMap = userService.listByIds(
                courses.stream().map(SkillCourses::getUserId).collect(Collectors.toSet())).stream()
                .collect(Collectors.toMap(User::getId, Function.identity()));

        // 4. 组装VO对象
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

    /**
     * 发布"我能教"技能
     *
     * @param teachDTO 教授技能DTO对象
     */
    @Override
    public void publishTeachSkill(TeachDTO teachDTO) {
        // 获取当前登录用户ID
        Long userId = BaseContext.getCurrentId();

        // 1. 创建并保存skill_courses表的记录
        SkillCourses course = new SkillCourses();
        course.setUserId(userId);
        course.setType(1); // 1表示"我能教"类型
        course.setCourseName(teachDTO.getCourseName());
        course.setCategoryId(teachDTO.getCategoryId().longValue());
        course.setDescription(teachDTO.getDescription());
        course.setImageUrl(teachDTO.getImageUrl());
        course.setSkillcoinPrice(new BigDecimal(teachDTO.getSkillcoinPrice()));
        course.setStatus(1); // 默认状态为可见/有效
        course.setCreateTime(LocalDateTime.now());
        course.setUpdateTime(LocalDateTime.now());

        // 保存到数据库
        boolean success = skillCourseService.save(course);
        if (!success) {
            log.error("发布教授技能失败: {}", teachDTO);
            throw new RuntimeException("发布教授技能失败");
        }

        // 2. 创建并保存skill_teach表的记录
        SkillTeach skillTeach = new SkillTeach();
        skillTeach.setUserId(userId);
        skillTeach.setCategoryId(course.getCategoryId());
        skillTeach.setCourseName(teachDTO.getCourseName());
        skillTeach.setDescription(teachDTO.getDescription());
        skillTeach.setImageUrl(teachDTO.getImageUrl());
        skillTeach.setSkillcoinPrice(new BigDecimal(teachDTO.getSkillcoinPrice()));
        skillTeach.setStatus(1); // 默认状态为可见/有效
        skillTeach.setCreateTime(LocalDateTime.now());
        skillTeach.setUpdateTime(LocalDateTime.now());

        boolean teachSuccess = skillTeachService.save(skillTeach);
        if (!teachSuccess) {
            log.error("发布教授技能详情失败: {}", teachDTO);
            throw new RuntimeException("发布教授技能详情失败");
        }

        log.info("用户{}成功发布教授技能: {}，教授详情ID: {}", userId, course.getId(), skillTeach.getId());
    }

    /**
     * 发布"想学习"技能
     *
     * @param learnDTO 学习需求DTO对象
     */
    @Override
    public void publishLearnSkill(LearnDTO learnDTO) {
        // 获取当前登录用户ID
        Long userId = BaseContext.getCurrentId();

        // 1. 创建并保存skill_courses表的记录
        SkillCourses course = new SkillCourses();
        course.setUserId(userId);
        course.setType(0); // 0表示"想学习"类型
        course.setCourseName(learnDTO.getCourseName());
        course.setCategoryId(learnDTO.getCategoryId().longValue());
        course.setDescription(learnDTO.getDescription());
        course.setImageUrl(learnDTO.getImageUrl());
        course.setSkillcoinPrice(new BigDecimal(learnDTO.getSkillcoinPrice()));
        course.setStatus(1); // 默认状态为可见/有效
        course.setCreateTime(LocalDateTime.now());
        course.setUpdateTime(LocalDateTime.now());

        // 保存到数据库
        boolean success = skillCourseService.save(course);
        if (!success) {
            log.error("发布学习需求失败: {}", learnDTO);
            throw new RuntimeException("发布学习需求失败");
        }

        // 2. 创建并保存skill_learn表的记录
        SkillLearn skillLearn = new SkillLearn();
        skillLearn.setUserId(userId);
        skillLearn.setCategoryId(course.getCategoryId());
        skillLearn.setCourseName(learnDTO.getCourseName());
        skillLearn.setDescription(learnDTO.getDescription());
        skillLearn.setImageUrl(learnDTO.getImageUrl());
        skillLearn.setSkillcoinPrice(new BigDecimal(learnDTO.getSkillcoinPrice()));
        skillLearn.setStatus(1); // 默认状态为可见/有效
        skillLearn.setCreateTime(LocalDateTime.now());
        skillLearn.setUpdateTime(LocalDateTime.now());

        boolean learnSuccess = skillLearnService.save(skillLearn);
        if (!learnSuccess) {
            log.error("发布学习需求详情失败: {}", learnDTO);
            throw new RuntimeException("发布学习需求详情失败");
        }

        log.info("用户{}成功发布学习需求: {}，学习详情ID: {}", userId, course.getId(), skillLearn.getId());
    }

    /**
     * 获取用户发布的我能教技能教学信息
     *
     * @return 教学课程信息列表
     */
    @Override
    public List<TeachingCoursesVO> getTeachingCoursesById() {
        // 1. 获取当前登录用户ID
        Long userId = BaseContext.getCurrentId();
        // 2. 查询用户发布的技能教学信息
        List<SkillTeach> teachCourses = skillTeachService.lambdaQuery()
                .eq(SkillTeach::getUserId, userId)
                .eq(SkillTeach::getStatus, 1) // 假设1是正常状态
                .list();
        // 3. 转换为VO对象
        if (CollectionUtils.isEmpty(teachCourses)) {
            // 返回空列表而不是抛出异常
            log.info("用户{}没有发布的技能教学信息", userId);
            return Collections.emptyList();
        }
        // 使用 Stream API 遍历 teachCourses 并转换为 TeachingCoursesVO 列表
        return teachCourses.stream().map(teach -> {
            TeachingCoursesVO teachingCoursesVO = new TeachingCoursesVO();
            BeanUtils.copyProperties(teach, teachingCoursesVO);
            return teachingCoursesVO;
        }).collect(Collectors.toList());
    }

    /**
     * 获取用户发布的我想学技能教学信息
     *
     * @return 教学课程信息列表
     */
    @Override
    public List<LeaningCoursesVO> getLeaningCoursesByCategoryId() {
        // 1. 获取当前登录用户ID
        Long userId = BaseContext.getCurrentId();
        // 2. 查询用户发布的技能教学信息
        List<SkillLearn> learnCourses = skillLearnService.lambdaQuery()
                .eq(SkillLearn::getUserId, userId)
                .eq(SkillLearn::getStatus, 1) // 假设1是正常状态
                .list();
        // 3. 转换为VO对象
        if (CollectionUtils.isEmpty(learnCourses)) {
            // 返回空列表而不是抛出异常
            log.info("用户{}没有发布的想学技能信息", userId);
            return Collections.emptyList();
        }
        // 使用 Stream API 遍历 learnCourses 并转换为 LeaningCoursesVO 列表
        return learnCourses.stream().map(learn -> {
            LeaningCoursesVO leaningCoursesVO = new LeaningCoursesVO();
            BeanUtils.copyProperties(learn, leaningCoursesVO);
            return leaningCoursesVO;
        }).collect(Collectors.toList());
    }



}