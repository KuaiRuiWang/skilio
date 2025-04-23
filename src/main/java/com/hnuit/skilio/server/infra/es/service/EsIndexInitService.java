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
            // 先不调用initCourseIndex()方法，直接返回成功
            log.info("ES索引初始化已跳过，使用已有索引");
        } catch (Exception e) {
            // 索引初始化失败不应该阻止应用启动
            log.error("索引初始化异常，但应用将继续启动", e);
        }
    }

    /**
     * 初始化课程索引
     * 由于索引已存在，我们暂时跳过此步骤以避免启动错误
     * 在系统稳定后，可以按需手动调用此方法
     */
    private void initCourseIndex() {
        log.info("索引初始化功能已临时禁用，使用已存在的索引");

        // 此处原有的索引创建逻辑暂时被注释掉，避免冲突
        /*
         * try {
         * // 索引创建逻辑 - 暂时禁用
         * } catch (Exception e) {
         * log.error("索引初始化过程发生未预期异常", e);
         * }
         */
    }
}