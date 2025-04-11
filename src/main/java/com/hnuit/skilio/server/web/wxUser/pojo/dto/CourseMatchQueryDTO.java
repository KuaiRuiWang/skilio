package com.hnuit.skilio.server.web.wxUser.pojo.dto;

import lombok.Data;
import io.swagger.v3.oas.annotations.media.Schema;

/**
 * <p>
 * 课程匹配查询DTO
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Data
@Schema(description = "课程匹配查询参数")
public class CourseMatchQueryDTO {

    /**
     * 课程类型：0-想学习，1-能教，null-所有
     */
    @Schema(description = "课程类型：0-想学习，1-能教，null-所有")
    private Integer type;

    /**
     * 排序方式：0-默认，1-匹配度优先，2-评分优先，3-价格低到高
     */
    @Schema(description = "排序方式：0-默认，1-匹配度优先，2-评分优先，3-价格低到高")
    private Integer sortBy = 0;

    /**
     * 分类ID
     */
    @Schema(description = "分类ID")
    private Long categoryId;

    /**
     * 页码，从1开始
     */
    @Schema(description = "页码，从1开始")
    private Integer pageNum = 1;

    /**
     * 每页数量
     */
    @Schema(description = "每页数量")
    private Integer pageSize = 10;
} 