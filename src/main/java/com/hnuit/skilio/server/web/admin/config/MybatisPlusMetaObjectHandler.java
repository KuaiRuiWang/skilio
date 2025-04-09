package com.hnuit.skilio.server.web.admin.config;

import com.baomidou.mybatisplus.core.handlers.MetaObjectHandler;
import lombok.extern.slf4j.Slf4j;
import org.apache.ibatis.reflection.MetaObject;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

/**
 * 自定义元数据处理器，用于自动填充字段
 */
@Component
@Slf4j
public class MybatisPlusMetaObjectHandler implements MetaObjectHandler {

    /**
     * 插入操作自动填充
     */
    @Override
    public void insertFill(MetaObject metaObject) {
        log.info("【自动填充】插入操作填充创建时间和更新时间");
        
        // 设置创建时间和更新时间为当前时间
        LocalDateTime now = LocalDateTime.now();
        
        // 判断是否有这些字段，并且字段值为空时才填充
        if (metaObject.hasSetter("createTime") && getFieldValByName("createTime", metaObject) == null) {
            this.setFieldValByName("createTime", now, metaObject);
        }
        
        if (metaObject.hasSetter("updateTime") && getFieldValByName("updateTime", metaObject) == null) {
            this.setFieldValByName("updateTime", now, metaObject);
        }
    }

    /**
     * 更新操作自动填充
     */
    @Override
    public void updateFill(MetaObject metaObject) {
        log.info("【自动填充】更新操作填充更新时间");
        
        // 设置更新时间为当前时间
        if (metaObject.hasSetter("updateTime")) {
            this.setFieldValByName("updateTime", LocalDateTime.now(), metaObject);
        }
    }
} 