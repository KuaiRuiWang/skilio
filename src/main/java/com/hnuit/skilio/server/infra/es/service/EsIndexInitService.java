package com.hnuit.skilio.server.infra.es.service;

import com.hnuit.skilio.server.infra.es.entity.SkillCoursesEs;
import com.hnuit.skilio.server.infra.es.mapper.SkillCoursesEsMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Service;

/**
 * ES索引初始化服务
 */
@Slf4j
@Service
@Order(1) // 设置优先级为1，确保在应用启动时尽早运行
@RequiredArgsConstructor
public class EsIndexInitService implements CommandLineRunner {

    private final SkillCoursesEsMapper skillCoursesEsMapper;

    @Override
    public void run(String... args) {
        try {
            log.info("开始初始化ES索引");
            initCourseIndex();
            log.info("ES索引初始化完成");
        } catch (Exception e) {
            log.error("ES索引初始化失败", e);
        }
    }

    /**
     * 初始化课程索引
     */
    private void initCourseIndex() {
        try {
            // 检查索引是否存在 - 使用@IndexName注解中的实际索引名
            boolean indexExists = skillCoursesEsMapper.existsIndex("skill_courses");
            
            // 如果索引不存在，则创建索引
            if (!indexExists) {
                // 删除索引（如果存在）- 避免之前可能残留的问题索引
                try {
                    skillCoursesEsMapper.deleteIndex("skill_courses");
                    log.info("删除旧索引成功");
                } catch (Exception ignored) {
                    // 忽略删除索引时的异常，可能是索引不存在
                }
                
                // 手动创建索引和映射 - 使用不带参数的createIndex方法
                boolean createResult = skillCoursesEsMapper.createIndex();
                log.info("创建课程索引结果: {}", createResult);
            } else {
                // 索引已存在，尝试更新索引结构
                log.info("课程索引已存在，尝试更新索引结构");
                try {
                    // 使用正确的Wrapper参数调用updateIndex
                    org.dromara.easyes.core.conditions.update.LambdaEsUpdateWrapper<SkillCoursesEs> updateWrapper = 
                        new org.dromara.easyes.core.conditions.update.LambdaEsUpdateWrapper<>();
                    boolean updateResult = skillCoursesEsMapper.updateIndex(updateWrapper);
                    log.info("更新课程索引结构结果: {}", updateResult);
                } catch (Exception e) {
                    log.warn("更新课程索引结构失败: {}", e.getMessage());
                }
            }
        } catch (Exception e) {
            log.error("索引初始化异常", e);
        }
    }
} 