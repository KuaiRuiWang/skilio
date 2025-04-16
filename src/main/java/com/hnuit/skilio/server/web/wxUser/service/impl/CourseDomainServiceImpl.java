package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.common.utils.BeanCopyUtils;
import com.hnuit.skilio.server.infra.basic.entity.Leaderboard;
import com.hnuit.skilio.server.infra.basic.entity.SkillCategories;
import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.ILeaderboardService;
import com.hnuit.skilio.server.infra.basic.service.ISkillCategoriesService;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.infra.es.entity.SkillCoursesEs;
import com.hnuit.skilio.server.infra.es.mapper.SkillCoursesEsMapper;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.CoursesDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.CourseMatchQueryDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseMatchVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseUserVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.CourseVO;
import com.hnuit.skilio.server.web.wxUser.service.CourseDomainService;
import com.hnuit.skilio.server.web.wxUser.service.UserInteractionService;
import org.dromara.easyes.core.conditions.select.LambdaEsQueryWrapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

/**
 * <p>
 * 课程领域服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CourseDomainServiceImpl implements CourseDomainService {

    private final ISkillCoursesService skillCoursesService;
    private final ISkillCategoriesService skillCategoriesService;
    private final IUserService userService;
    private final ILeaderboardService leaderboardService;
    private final SkillCoursesEsMapper skillCoursesEsMapper;
    private final com.hnuit.skilio.server.infra.es.service.CourseEsSyncService courseEsSyncService;
    private final UserInteractionService userInteractionService;

    @Override
    public List<CourseVO> getCurrentUserTeachableCourses() {
        Long userId = BaseContext.getCurrentId();
        return getTeachableCoursesByUserId(userId);
    }

    @Override
    public List<CourseVO> getCurrentUserLearningCourses() {
        Long userId = BaseContext.getCurrentId();
        return getLearningCoursesByUserId(userId);
    }
    
    @Override
    public List<CourseVO> getTeachableCoursesByUserId(Long userId) {
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(SkillCourses::getUserId, userId)
                   .eq(SkillCourses::getType, 1)
                   .orderByDesc(SkillCourses::getCreateTime);
        
        List<SkillCourses> courses = skillCoursesService.list(queryWrapper);
        return convertToVOList(courses);
    }

    @Override
    public List<CourseVO> getLearningCoursesByUserId(Long userId) {
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(SkillCourses::getUserId, userId)
                   .eq(SkillCourses::getType, 0)
                   .orderByDesc(SkillCourses::getCreateTime);
        
        List<SkillCourses> courses = skillCoursesService.list(queryWrapper);
        return convertToVOList(courses);
    }
    
    @Override
    public CourseUserVO getUserByCourseId(Long courseId) {
        SkillCourses course = skillCoursesService.getById(courseId);
        if (course == null) {
            return null;
        }
        
        User user = userService.getById(course.getUserId());
        if (user == null) {
            return null;
        }
        
        Leaderboard leaderboard = getLeaderboardByUserId(course.getUserId());
        
        CourseUserVO userVO = new CourseUserVO();
        userVO.setUserId(user.getId());
        userVO.setUserName(user.getName());
        userVO.setAvatarUrl(user.getAvatarUrl());
        userVO.setCourseType(course.getType());
        
        if (leaderboard != null) {
            userVO.setTeachCount(leaderboard.getTeachCount());
            userVO.setLearnCount(leaderboard.getLearnCount());
        } else {
            userVO.setTeachCount(0);
            userVO.setLearnCount(0);
        }
        
        return userVO;
    }
    
    @Override
    public List<CourseVO> getAllCourses() {
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.orderByDesc(SkillCourses::getCreateTime);
        
        List<SkillCourses> courses = skillCoursesService.list(queryWrapper);
        return convertToVOList(courses);
    }
    
    @Override
    public List<CourseVO> getCoursesByType(Integer type) {
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(SkillCourses::getType, type)
                   .orderByDesc(SkillCourses::getCreateTime);
        
        List<SkillCourses> courses = skillCoursesService.list(queryWrapper);
        return convertToVOList(courses);
    }
    
    @Override
    public List<CourseVO> searchCoursesByNameAndType(String keyword, Integer type) {
        if (StringUtils.isBlank(keyword)) {
            if (type == null) {
                return getAllCourses();
            } else {
                return getCoursesByType(type);
            }
        }
        
        LambdaQueryWrapper<SkillCourses> courseNameQuery = new LambdaQueryWrapper<>();
        courseNameQuery.like(SkillCourses::getCourseName, keyword);
        if (type != null) {
            courseNameQuery.eq(SkillCourses::getType, type);
        }
        List<SkillCourses> coursesByName = skillCoursesService.list(courseNameQuery);
        
        LambdaQueryWrapper<User> userNameQuery = new LambdaQueryWrapper<>();
        userNameQuery.like(User::getName, keyword);
        List<User> users = userService.list(userNameQuery);
        
        if (users.isEmpty()) {
            return convertToVOList(coursesByName);
        }
        
        List<Long> userIds = users.stream()
                .map(User::getId)
                .collect(Collectors.toList());
        
        LambdaQueryWrapper<SkillCourses> userCoursesQuery = new LambdaQueryWrapper<>();
        userCoursesQuery.in(SkillCourses::getUserId, userIds);
        if (type != null) {
            userCoursesQuery.eq(SkillCourses::getType, type);
        }
        List<SkillCourses> coursesByUser = skillCoursesService.list(userCoursesQuery);
        
        List<SkillCourses> allCourses = new ArrayList<>();
        allCourses.addAll(coursesByName);
        allCourses.addAll(coursesByUser);
        
        List<SkillCourses> distinctCourses = allCourses.stream()
                .collect(Collectors.toMap(
                    SkillCourses::getId,
                    course -> course,
                    (existing, replacement) -> existing
                ))
                .values()
                .stream()
                .collect(Collectors.toList());
        
        return convertToVOList(distinctCourses);
    }

    @Override
    public List<CourseVO> searchCoursesByES(String keyword, Integer type) {
        try {
            if (!courseEsSyncService.isEsAvailable()) {
                log.info("ES不可用，直接使用数据库搜索");
                return searchByDatabase(keyword, type);
            }
            
            log.info("开始ES搜索，关键词: {}, 类型: {}", keyword, type);
            
            LambdaEsQueryWrapper<SkillCoursesEs> wrapper = new LambdaEsQueryWrapper<>();
            
            wrapper.match(SkillCoursesEs::getCourseName, keyword)
                    .or()
                    .match(SkillCoursesEs::getCourseDesc, keyword)
                    .or()
                    .match(SkillCoursesEs::getUserName, keyword);
            
            if (type != null) {
                wrapper.eq(SkillCoursesEs::getType, type);
            }
            
            wrapper.eq(SkillCoursesEs::getStatus, 1);
            
            try {
                List<SkillCoursesEs> esResult = skillCoursesEsMapper.selectList(wrapper);
                
                if (esResult != null && !esResult.isEmpty()) {
                    List<CourseVO> result = esResult.stream()
                            .map(this::convertToVO)
                            .collect(Collectors.toList());
                    log.info("ES搜索成功，结果数量: {}", result.size());
                    return result;
                } else {
                    log.info("ES搜索无结果，降级到数据库查询");
                }
            } catch (NoClassDefFoundError e) {
                log.error("ES依赖问题: {}, 降级到数据库查询", e.getMessage());
                return searchByDatabase(keyword, type); 
            } catch (Exception e) {
                log.error("ES搜索出错: {}", e.getMessage(), e);
                log.info("ES搜索出错，降级到数据库查询");
            }
        } catch (NoClassDefFoundError e) {
            log.error("ES依赖问题: {}, 降级到数据库查询", e.getMessage());
            return searchByDatabase(keyword, type);
        } catch (Exception e) {
            log.error("使用ES搜索时发生异常: {}", e.getMessage(), e);
        }
        
        return searchByDatabase(keyword, type);
    }
    
    private CourseVO convertToVO(SkillCoursesEs esCourse) {
        CourseVO vo = new CourseVO();
        vo.setId(esCourse.getId());
        vo.setUserId(esCourse.getUserId());
        vo.setCategoryId(esCourse.getCategoryId());
        vo.setCourseName(esCourse.getCourseName());
        vo.setImageUrl(esCourse.getImageUrl());
        vo.setDescription(esCourse.getCourseDesc());
        vo.setSkillcoinPrice(esCourse.getSkillcoinPrice());
        vo.setType(esCourse.getType());

        vo.setCategoryName(esCourse.getCategoryName());
        
        vo.setUserName(esCourse.getUserName());
        
        return vo;
    }
    
    private List<CourseVO> searchByDatabase(String keyword, Integer type) {
        log.info("使用数据库进行搜索，关键词: {}, 类型: {}", keyword, type);
        
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.like(SkillCourses::getCourseName, keyword)
                .or()
                .like(SkillCourses::getDescription, keyword);
        
        if (type != null) {
            queryWrapper.eq(SkillCourses::getType, type);
        }
        
        queryWrapper.eq(SkillCourses::getStatus, 1);
        
        List<SkillCourses> coursesList = skillCoursesService.list(queryWrapper);
        if (coursesList.isEmpty()) {
            return new ArrayList<>();
        }
        
        Set<Long> userIds = coursesList.stream()
                .map(SkillCourses::getUserId)
                .collect(Collectors.toSet());
        
        Set<Long> categoryIds = coursesList.stream()
                .map(SkillCourses::getCategoryId)
                .collect(Collectors.toSet());
        
        Map<Long, User> userMap = new HashMap<>();
        if (!userIds.isEmpty()) {
            List<User> users = userService.listByIds(userIds);
            userMap = users.stream()
                    .collect(Collectors.toMap(User::getId, user -> user));
        }
        
        Map<Long, SkillCategories> categoryMap = new HashMap<>();
        if (!categoryIds.isEmpty()) {
            List<SkillCategories> categories = skillCategoriesService.listByIds(categoryIds);
            categoryMap = categories.stream()
                    .collect(Collectors.toMap(SkillCategories::getId, category -> category));
        }
        
        List<CourseVO> result = new ArrayList<>();
        for (SkillCourses course : coursesList) {
            CourseVO vo = new CourseVO();
            BeanUtils.copyProperties(course, vo);
            
            SkillCategories category = categoryMap.get(course.getCategoryId());
            if (category != null) {
                vo.setCategoryName(category.getCategoryName());
            }
            
            User user = userMap.get(course.getUserId());
            if (user != null) {
                vo.setUserName(user.getName());
            }
            
            result.add(vo);
        }
        
        log.info("数据库搜索成功，结果数量: {}", result.size());
        return result;
    }

    @Override
    @Transactional
    public void publishCourse(CoursesDTO coursesDTO) {
        Long userId = BaseContext.getCurrentId();
        
        SkillCourses skillCourses = new SkillCourses();
        BeanUtils.copyProperties(coursesDTO, skillCourses);
        
        skillCourses.setUserId(userId);
        skillCourses.setStatus(0);
        skillCourses.setStatus(1);
        
        LocalDateTime now = LocalDateTime.now();
        skillCourses.setCreateTime(now);
        skillCourses.setUpdateTime(now);
        
        skillCoursesService.save(skillCourses);
        
        syncToEs(skillCourses);
    }
    
    private void syncToEs(SkillCourses course) {
        if (course != null && course.getId() != null) {
            try {
                courseEsSyncService.syncCourse(course);
            } catch (Exception e) {
                log.warn("课程[{}]同步到ES失败: {}", course.getId(), e.getMessage());
            }
        }
    }

    private Leaderboard getLeaderboardByUserId(Long userId) {
        LambdaQueryWrapper<Leaderboard> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(Leaderboard::getUserId, userId);
        return leaderboardService.getOne(queryWrapper);
    }
    
    private List<CourseVO> convertToVOList(List<SkillCourses> courses) {
        if (courses == null || courses.isEmpty()) {
            return new ArrayList<>();
        }
        
        List<Long> categoryIds = courses.stream()
                .map(SkillCourses::getCategoryId)
                .distinct()
                .collect(Collectors.toList());
                
        List<SkillCategories> categories = new ArrayList<>();
        if (!categoryIds.isEmpty()) {
            LambdaQueryWrapper<SkillCategories> categoryQuery = new LambdaQueryWrapper<>();
            categoryQuery.in(SkillCategories::getId, categoryIds);
            categories = skillCategoriesService.list(categoryQuery);
        }
        
        Map<Long, String> categoryMap = categories.stream()
                .collect(Collectors.toMap(
                    SkillCategories::getId, 
                    SkillCategories::getCategoryName, 
                    (oldValue, newValue) -> oldValue));
        
        List<Long> userIds = courses.stream()
                .map(SkillCourses::getUserId)
                .distinct()
                .collect(Collectors.toList());
                
        List<User> users = new ArrayList<>();
        if (!userIds.isEmpty()) {
            LambdaQueryWrapper<User> userQuery = new LambdaQueryWrapper<>();
            userQuery.in(User::getId, userIds);
            users = userService.list(userQuery);
        }
        
        Map<Long, User> userMap = users.stream()
                .collect(Collectors.toMap(
                    User::getId, 
                    user -> user, 
                    (oldValue, newValue) -> oldValue));
        
        return courses.stream().map(course -> {
            CourseVO vo = new CourseVO();
            BeanUtils.copyProperties(course, vo);
            vo.setCategoryName(categoryMap.getOrDefault(course.getCategoryId(), ""));
            
            User user = userMap.get(course.getUserId());
            if (user != null) {
                vo.setUserId(user.getId());
                vo.setUserName(user.getName());
                vo.setAvatarUrl(user.getAvatarUrl());
            }
            
            return vo;
        }).collect(Collectors.toList());
    }

    @Override
    public List<CourseVO> getRecommendedCoursesForCurrentUser(Integer limit) {
        Long userId = BaseContext.getCurrentId();
        
        Set<Long> userInterestCategories = getUserInterestCategories(userId);
        
        Set<Long> interactedCourseIds = userInteractionService.getUserInteractedCourseIds(userId);
        
        List<SkillCourses> recommendedCourses = computeRecommendedCourses(userId, userInterestCategories, interactedCourseIds, limit);
        
        return convertToVOList(recommendedCourses);
    }

    @Override
    public List<CourseVO> getPopularLearningCourses(Integer limit) {
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(SkillCourses::getType, 0)
                    .orderByDesc(SkillCourses::getViewCount)
                    .last("LIMIT " + limit);
        
        List<SkillCourses> courses = skillCoursesService.list(queryWrapper);
        return convertToVOList(courses);
    }

    @Override
    public PageResult<CourseMatchVO> matchCourses(CourseMatchQueryDTO queryDTO) {
        Long userId = BaseContext.getCurrentId();
        
        LambdaQueryWrapper<SkillCourses> queryWrapper = buildBaseQueryWrapper(queryDTO);
        
        Page<SkillCourses> page = new Page<>(queryDTO.getPageNum(), queryDTO.getPageSize());
        Page<SkillCourses> coursePage = skillCoursesService.page(page, queryWrapper);
        
        List<SkillCourses> courses = coursePage.getRecords();
        List<CourseMatchVO> matchResults = computeMatchResults(userId, courses, queryDTO);
        
        sortMatchResults(matchResults, queryDTO.getSortBy());
        
        return new PageResult<>(
            queryDTO.getPageNum(),
            queryDTO.getPageSize(),
            coursePage.getTotal(),
            matchResults
        );
    }
    
    private Set<Long> getUserInterestCategories(Long userId) {
        List<SkillCourses> userCourses = skillCoursesService.list(
            new LambdaQueryWrapper<SkillCourses>()
                .eq(SkillCourses::getUserId, userId)
        );
        
        Set<Long> categoryIds = userCourses.stream()
            .map(SkillCourses::getCategoryId)
            .collect(Collectors.toSet());
            
        Set<Long> viewedCategoryIds = userInteractionService.getUserViewedCategoryIds(userId);
        
        categoryIds.addAll(viewedCategoryIds);
        
        return categoryIds;
    }
    
    private List<SkillCourses> computeRecommendedCourses(Long userId, Set<Long> userInterestCategories, 
                                                  Set<Long> interactedCourseIds, Integer limit) {
        List<SkillCourses> candidateCourses = new ArrayList<>();
        
        if (!userInterestCategories.isEmpty()) {
            LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
            queryWrapper.in(SkillCourses::getCategoryId, userInterestCategories)
                       .ne(SkillCourses::getUserId, userId)
                       .orderByDesc(SkillCourses::getCreateTime);
            
            if (!interactedCourseIds.isEmpty()) {
                queryWrapper.notIn(SkillCourses::getId, interactedCourseIds);
            }
            
            queryWrapper.last("LIMIT " + limit * 2);
            
            List<SkillCourses> categoryCourses = skillCoursesService.list(queryWrapper);
            candidateCourses.addAll(categoryCourses);
        }
        
        List<SkillCourses> similarUserCourses = getSimilarUserCourses(userId, interactedCourseIds, limit);
        candidateCourses.addAll(similarUserCourses);
        
        if (candidateCourses.size() < limit) {
            int needMoreCount = limit - candidateCourses.size();
            
            Set<Long> excludeIds = candidateCourses.stream()
                .map(SkillCourses::getId)
                .collect(Collectors.toSet());
            
            LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
            queryWrapper.ne(SkillCourses::getUserId, userId)
                       .notIn(!excludeIds.isEmpty(), SkillCourses::getId, excludeIds)
                       .orderByDesc(SkillCourses::getViewCount)
                       .last("LIMIT " + needMoreCount);
            
            List<SkillCourses> popularCourses = skillCoursesService.list(queryWrapper);
            candidateCourses.addAll(popularCourses);
        }
        
        return rankAndLimitCourses(candidateCourses, userInterestCategories, limit);
    }
    
    private List<SkillCourses> getSimilarUserCourses(Long userId, Set<Long> interactedCourseIds, Integer limit) {
        List<Long> similarUserIds = userInteractionService.getSimilarUserIds(userId);
        
        if (similarUserIds.isEmpty()) {
            return Collections.emptyList();
        }
        
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.in(SkillCourses::getUserId, similarUserIds)
                   .ne(SkillCourses::getUserId, userId);
        
        if (!interactedCourseIds.isEmpty()) {
            queryWrapper.notIn(SkillCourses::getId, interactedCourseIds);
        }
        
        queryWrapper.orderByDesc(SkillCourses::getCreateTime)
                   .last("LIMIT " + limit);
        
        return skillCoursesService.list(queryWrapper);
    }
    
    private List<SkillCourses> rankAndLimitCourses(List<SkillCourses> candidateCourses, Set<Long> userInterestCategories, Integer limit) {
        candidateCourses.sort((c1, c2) -> {
            double score1 = calculateCourseScore(c1, userInterestCategories);
            double score2 = calculateCourseScore(c2, userInterestCategories);
            
            return Double.compare(score2, score1);
        });
        
        return candidateCourses.stream()
            .limit(limit)
            .collect(Collectors.toList());
    }
    
    private double calculateCourseScore(SkillCourses course, Set<Long> userInterestCategories) {
        double baseScore = 1.0;
        
        double categoryScore = 0.0;
        if (userInterestCategories.contains(course.getCategoryId())) {
            categoryScore = 2.0;
        }
        
        double popularityScore = 0.0;
        if (course.getViewCount() != null) {
            popularityScore = course.getViewCount() * 0.01;
        }
        
        return baseScore + categoryScore + popularityScore;
    }
    
    private LambdaQueryWrapper<SkillCourses> buildBaseQueryWrapper(CourseMatchQueryDTO queryDTO) {
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        
        if (queryDTO.getType() != null) {
            queryWrapper.eq(SkillCourses::getType, queryDTO.getType());
        }
        
        if (queryDTO.getCategoryId() != null) {
            queryWrapper.eq(SkillCourses::getCategoryId, queryDTO.getCategoryId());
        }
        
        queryWrapper.orderByDesc(SkillCourses::getCreateTime);
        
        return queryWrapper;
    }
    
    private List<CourseMatchVO> computeMatchResults(Long userId, List<SkillCourses> courses, CourseMatchQueryDTO queryDTO) {
        Set<Long> userInterestCategories = getUserInterestCategories(userId);
        
        return courses.stream().map(course -> {
            CourseMatchVO matchVO = new CourseMatchVO();
            BeanUtils.copyProperties(course, matchVO);
            
            int matchRate = calculateMatchRate(course, userInterestCategories);
            matchVO.setMatchRate(matchRate);
            
            matchVO.setRating(BigDecimal.valueOf(4.0 + Math.random()));
            
            matchVO.setTags(generateTags(course));
            
            return matchVO;
        }).collect(Collectors.toList());
    }
    
    private int calculateMatchRate(SkillCourses course, Set<Long> userInterestCategories) {
        int baseRate = 70;
        
        int categoryBonus = 0;
        if (userInterestCategories.contains(course.getCategoryId())) {
            categoryBonus = 20;
        }
        
        int randomBonus = new Random().nextInt(10);
        
        int matchRate = Math.min(100, baseRate + categoryBonus + randomBonus);
        return matchRate;
    }
    
    private List<String> generateTags(SkillCourses course) {
        List<String> commonTags = Arrays.asList("技能交换", "线上教学", "一对一", "灵活时间");
        
        List<String> specificTags = new ArrayList<>();
        if (course.getCategoryId() != null) {
            switch (course.getCategoryId().intValue()) {
                case 1:
                    specificTags.add("编程");
                    specificTags.add("开发");
                    break;
                case 2:
                    specificTags.add("设计");
                    specificTags.add("创意");
                    break;
                case 3:
                    specificTags.add("语言");
                    specificTags.add("口语");
                    break;
                default:
                    specificTags.add("技能");
                    specificTags.add("学习");
            }
        }
        
        List<String> allTags = new ArrayList<>(commonTags);
        allTags.addAll(specificTags);
        Collections.shuffle(allTags);
        
        int tagCount = 2 + new Random().nextInt(3);
        return allTags.subList(0, Math.min(tagCount, allTags.size()));
    }
    
    private void sortMatchResults(List<CourseMatchVO> matchResults, Integer sortBy) {
        if (sortBy == null || sortBy == 0) {
            return;
        }
        
        switch (sortBy) {
            case 1:
                matchResults.sort((c1, c2) -> Integer.compare(c2.getMatchRate(), c1.getMatchRate()));
                break;
            case 2:
                matchResults.sort((c1, c2) -> c2.getRating().compareTo(c1.getRating()));
                break;
            case 3:
                matchResults.sort((c1, c2) -> c1.getSkillcoinPrice().compareTo(c2.getSkillcoinPrice()));
                break;
            default:
        }
    }

    public void recordCourseView(Long userId, Long courseId) {
        SkillCourses course = skillCoursesService.getById(courseId);
        if (course != null) {
            Integer viewCount = course.getViewCount();
            if (viewCount == null) {
                viewCount = 0;
            }
            course.setViewCount(viewCount + 1);
            skillCoursesService.updateById(course);
        }
    }

    @Override
    public List<CourseVO> getCoursesByCategoryId(Long categoryId) {
        LambdaQueryWrapper<SkillCourses> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(SkillCourses::getCategoryId, categoryId)
                   .orderByDesc(SkillCourses::getCreateTime);
        
        List<SkillCourses> courses = skillCoursesService.list(queryWrapper);
        return convertToVOList(courses);
    }

    @Override
    public CourseVO getCourseById(Long courseId) {
        SkillCourses courses = skillCoursesService.getById(courseId);
        CourseVO courseVO = new CourseVO();
        BeanUtils.copyProperties(courses, courseVO);
        courseVO.setUserName(userService.getById(courses.getUserId()).getName());
        courseVO.setCategoryName(
                skillCategoriesService.getById(courses.getCategoryId()).getCategoryName());
        return courseVO;
    }
} 