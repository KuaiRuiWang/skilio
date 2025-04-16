package com.winter.config;

import com.baomidou.mybatisplus.annotation.DbType;
import com.baomidou.mybatisplus.extension.plugins.MybatisPlusInterceptor;
import com.baomidou.mybatisplus.extension.plugins.inner.PaginationInnerInterceptor;
import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * MyBatis-Plus配置类
 * 配置数据库访问层的增强功能，包括分页插件和Mapper扫描
 */
@Configuration
@MapperScan({"com.winter.infra.basic.mapper"}) // 指定Mapper接口扫描包路径
public class MybatisPlusConfig {

    /**
     * 配置MyBatis-Plus分页插件
     * 启用分页功能并自动优化SQL查询
     * 
     * @return MyBatis-Plus拦截器实例
     */
    @Bean
    public MybatisPlusInterceptor paginationInterceptor() {
        MybatisPlusInterceptor interceptor = new MybatisPlusInterceptor();
        // 创建并配置分页内部拦截器
        PaginationInnerInterceptor paginationInnerInterceptor = new PaginationInnerInterceptor();
        // 设置数据库类型为MySQL
        paginationInnerInterceptor.setDbType(DbType.MYSQL);
        // 允许页码溢出，当请求页数大于最大页数时，返回最后一页数据
        paginationInnerInterceptor.setOverflow(true);
        // 添加分页拦截器到主拦截器
        interceptor.addInnerInterceptor(paginationInnerInterceptor);
        return interceptor;
    }
}
