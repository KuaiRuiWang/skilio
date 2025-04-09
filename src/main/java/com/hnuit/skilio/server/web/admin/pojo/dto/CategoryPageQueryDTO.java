package com.hnuit.skilio.server.web.admin.pojo.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

/**
 * 分类分页查询DTO
 */
@Data
@Schema(description = "分类分页查询DTO")
public class CategoryPageQueryDTO {
    
    @Schema(description = "分类名称关键字")
    private String name;
    
    @Schema(description = "状态：1-启用，0-禁用，不传则查询全部")
    private Integer status;
    
    @Schema(description = "页码", required = true)
    private Integer page;
    
    @Schema(description = "每页记录数", required = true)
    private Integer pageSize;
} 