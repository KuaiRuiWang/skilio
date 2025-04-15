package com.hnuit.skilio.server.infra.es.service;

import com.hnuit.skilio.server.infra.basic.entity.SkillCategories;
import com.hnuit.skilio.server.infra.basic.entity.SkillCourses;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.ISkillCategoriesService;
import com.hnuit.skilio.server.infra.basic.service.ISkillCoursesService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.infra.es.entity.SkillCoursesEs;
import com.hnuit.skilio.server.infra.es.mapper.SkillCoursesEsMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.dromara.easyes.core.conditions.select.LambdaEsQueryWrapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 课程ES数据同步服务
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class CourseEsSyncService {

    private final ISkillCoursesService skillCoursesService;
    private final IUserService userService;
    private final ISkillCategoriesService skillCategoriesService;
    private final SkillCoursesEsMapper skillCoursesEsMapper;
    
    // 标记ES是否可用
    private boolean esAvailable = false;

    @Value("${easy-es.enable:true}")
    private boolean esEnabled;
    
    /**
     * 应用启动后执行一次全量同步
     */
    @PostConstruct
    public void init() {
        try {
            if (!esEnabled) {
                log.info("ES功能已禁用，跳过同步");
                return;
            }
            
            // 进行简单的ES可用性检查
            try {
                // 尝试执行一个简单的ES操作来检查连接
                LambdaEsQueryWrapper<SkillCoursesEs> wrapper = new LambdaEsQueryWrapper<>();
                skillCoursesEsMapper.selectCount(wrapper);
                esAvailable = true;
                log.info("ES连接成功，将进行数据同步");
            } catch (Exception e) {
                log.error("ES连接失败，将禁用ES功能: {}", e.getMessage());
                esAvailable = false;
                return;
            }
            
            log.info("开始初始化同步课程数据到ES");
            syncAllCourses();
            log.info("课程数据同步到ES完成");
        } catch (Exception e) {
            log.error("课程数据同步到ES失败", e);
            esAvailable = false;
        }
    }

    /**
     * 定时全量同步课程数据到ES
     * 每小时执行一次
     */
    @Scheduled(cron = "0 0 * * * ?")
    public void scheduledSync() {
        if (!esEnabled || !esAvailable) {
            log.info("ES功能已禁用或不可用，跳过定时同步");
            return;
        }
        
        try {
            log.info("开始定时同步课程数据到ES");
            syncAllCourses();
            log.info("定时同步课程数据到ES完成");
        } catch (Exception e) {
            log.error("定时同步课程数据到ES失败", e);
            esAvailable = false;
        }
    }

    /**
     * 同步所有课程数据到ES
     */
    public void syncAllCourses() {
        if (!esEnabled || !esAvailable) {
            log.info("ES功能已禁用或不可用，跳过同步");
            return;
        }
        
        // 1. 从MySQL获取所有课程数据
        List<SkillCourses> allCourses = skillCoursesService.list();
        if (allCourses.isEmpty()) {
            log.info("没有课程数据需要同步");
            return;
        }

        // 2. 获取所有相关的用户和分类信息
        List<Long> userIds = allCourses.stream()
                .map(SkillCourses::getUserId)
                .distinct()
                .collect(Collectors.toList());
        
        List<Long> categoryIds = allCourses.stream()
                .map(SkillCourses::getCategoryId)
                .distinct()
                .collect(Collectors.toList());

        List<User> users = userService.listByIds(userIds);
        List<SkillCategories> categories = skillCategoriesService.listByIds(categoryIds);

        Map<Long, User> userMap = users.stream()
                .collect(Collectors.toMap(User::getId, user -> user));
        
        Map<Long, SkillCategories> categoryMap = categories.stream()
                .collect(Collectors.toMap(SkillCategories::getId, category -> category));

        // 3. 转换为ES实体
        List<SkillCoursesEs> esCourses = new ArrayList<>();
        for (SkillCourses course : allCourses) {
            SkillCoursesEs esCourse = new SkillCoursesEs();
            esCourse.setId(course.getId());
            esCourse.setUserId(course.getUserId());
            esCourse.setCategoryId(course.getCategoryId());
            esCourse.setType(course.getType());
            esCourse.setCourseName(course.getCourseName());
            esCourse.setImageUrl(course.getImageUrl());
            esCourse.setCourseDesc(course.getDescription());
            esCourse.setSkillcoinPrice(course.getSkillcoinPrice());
            esCourse.setStatus(course.getStatus());
            esCourse.setCreateTime(course.getCreateTime());
            esCourse.setUpdateTime(course.getUpdateTime());
            
            // 设置用户名
            User user = userMap.get(course.getUserId());
            if (user != null) {
                esCourse.setUserName(user.getName());
            }
            
            // 设置分类名
            SkillCategories category = categoryMap.get(course.getCategoryId());
            if (category != null) {
                esCourse.setCategoryName(category.getCategoryName());
            }
            
            esCourses.add(esCourse);
        }

        // 4. 批量保存到ES
        if (!esCourses.isEmpty()) {
            try {
                // 1. 清空原有数据 - 使用带条件的wrapper而不是null
                LambdaEsQueryWrapper<SkillCoursesEs> wrapper = new LambdaEsQueryWrapper<>();
                try {
                    skillCoursesEsMapper.delete(wrapper);
                    log.info("已清空原有ES课程数据");
                } catch (Exception e) {
                    log.warn("清空ES课程数据异常", e);
                    esAvailable = false;
                    return;
                }
                
                // 2. 单个插入而不是批量插入，避免类加载问题
                int successCount = 0;
                for (SkillCoursesEs esCourse : esCourses) {
                    try {
                        // 直接使用save方法而不是先查询再插入
                        // 添加更详细的日志
                        log.debug("尝试插入课程: ID={}, 名称={}, 用户={}", 
                            esCourse.getId(), esCourse.getCourseName(), esCourse.getUserName());
                        
                        try {
                            // 捕获并处理可能的NoClassDefFoundError错误，这是依赖问题而非代码问题
                            int result = skillCoursesEsMapper.insert(esCourse);
                            if (result > 0) {
                                successCount++;
                                log.info("成功插入课程[{}]到ES", esCourse.getId());
                            } else {
                                log.warn("插入课程[{}]到ES失败，返回结果为0", esCourse.getId());
                            }
                        } catch (NoClassDefFoundError e) {
                            // 处理依赖缺失错误
                            log.error("ES依赖问题，缺少类: {}", e.getMessage());
                            log.error("请确保已添加所有必要的Elasticsearch依赖项", e);
                            esAvailable = false;
                            // 终止循环，避免重复错误
                            break;
                        } catch (Exception e) {
                            log.error("插入ES过程中发生异常", e);
                            // 继续尝试最直接的方式
                            try {
                                int result = skillCoursesEsMapper.insert(esCourse);
                                if (result > 0) {
                                    successCount++;
                                    log.info("二次尝试成功插入课程[{}]到ES", esCourse.getId());
                                }
                            } catch (NoClassDefFoundError ex) {
                                // 处理依赖缺失错误
                                log.error("ES依赖问题，缺少类: {}", ex.getMessage());
                                log.error("请确保已添加所有必要的Elasticsearch依赖项", ex);
                                esAvailable = false;
                                // 终止循环，避免重复错误
                                break;
                            } catch (Exception ex) {
                                log.error("二次尝试插入ES仍然失败", ex);
                            }
                        }
                    } catch (Exception e) {
                        log.warn("插入课程[{}]到ES失败: {}", esCourse.getId(), 
                            e.getMessage() != null ? e.getMessage() : "空错误消息");
                        // 打印完整堆栈以便调试
                        log.error("插入课程数据异常详情:", e);
                    }
                }
                log.info("成功同步 {} 条课程数据到ES", successCount);
            } catch (Exception e) {
                log.error("ES数据同步失败", e);
                esAvailable = false;
            }
        }
    }

    /**
     * 同步单个课程到ES
     * @param course 课程实体
     */
    public void syncCourse(SkillCourses course) {
        if (!esEnabled || !esAvailable) {
            log.info("ES功能已禁用或不可用，跳过同步");
            return;
        }
        
        try {
            if (course == null || course.getId() == null) {
                return;
            }
            
            // 获取用户和分类信息
            User user = userService.getById(course.getUserId());
            SkillCategories category = skillCategoriesService.getById(course.getCategoryId());
            
            // 转换为ES实体
            SkillCoursesEs esCourse = new SkillCoursesEs();
            esCourse.setId(course.getId());
            esCourse.setUserId(course.getUserId());
            esCourse.setCategoryId(course.getCategoryId());
            esCourse.setType(course.getType());
            esCourse.setCourseName(course.getCourseName());
            esCourse.setImageUrl(course.getImageUrl());
            esCourse.setCourseDesc(course.getDescription());
            esCourse.setSkillcoinPrice(course.getSkillcoinPrice());
            esCourse.setStatus(course.getStatus());
            esCourse.setCreateTime(course.getCreateTime());
            esCourse.setUpdateTime(course.getUpdateTime());
            
            if (user != null) {
                esCourse.setUserName(user.getName());
            }
            
            if (category != null) {
                esCourse.setCategoryName(category.getCategoryName());
            }
            
            // 保存或更新到ES - 使用try-catch包装，防止异常导致应用崩溃
            try {
                // 先检查是否存在
                try {
                    // 使用selectById查询文档是否存在
                    SkillCoursesEs existingDoc = skillCoursesEsMapper.selectById(esCourse.getId());
                    if (existingDoc != null) {
                        skillCoursesEsMapper.deleteById(esCourse.getId());
                        log.info("已删除已存在的ES课程文档: {}", esCourse.getId());
                    }
                } catch (Exception ex) {
                    log.warn("检查ES文档是否存在时出错: {}", ex.getMessage());
                }
                
                int result = skillCoursesEsMapper.insert(esCourse);
                if (result > 0) {
                    log.info("课程[{}]数据同步到ES成功", course.getId());
                } else {
                    log.warn("课程[{}]数据同步到ES失败，返回结果为0", course.getId());
                }
            } catch (NoClassDefFoundError e) {
                log.error("ES依赖问题，缺少类: {}", e.getMessage());
                esAvailable = false;
            } catch (Exception e) {
                log.warn("课程[{}]数据同步到ES出现异常: {}", course.getId(), 
                    e.getMessage() != null ? e.getMessage() : "空错误消息");
                // 打印完整堆栈以便调试
                log.debug("同步课程数据异常详情:", e);
            }
        } catch (Exception e) {
            log.error("课程[{}]数据同步到ES失败", course.getId(), e);
            esAvailable = false;
        }
    }
    
    /**
     * 检查ES是否可用
     * @return ES是否可用
     */
    public boolean isEsAvailable() {
        return esEnabled && esAvailable;
    }
} 