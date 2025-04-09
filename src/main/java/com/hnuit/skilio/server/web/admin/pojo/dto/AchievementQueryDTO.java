package com.hnuit.skilio.server.web.admin.pojo.dto;

import lombok.Data;

/**
 * 成就查询参数
 */
@Data
public class AchievementQueryDTO {
    /**
     * 当前页码
     */
    private Integer page = 1;

    /**
     * 每页大小
     */
    private Integer pageSize = 10;

    /**
     * 成就名称关键字
     */
    private String keyword;

    /**
     * 成就状态: 0-禁用 1-启用 null-全部
     */
    private Integer status;

    /**
     * 排序方式: newest-最新添加 oldest-最早添加 completion-完成率
     */
    private String sort = "newest";
} 