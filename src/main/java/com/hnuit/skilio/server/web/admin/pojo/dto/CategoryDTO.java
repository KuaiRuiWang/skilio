package com.hnuit.skilio.server.web.admin.pojo.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import java.io.Serializable;

/**
 * 分类数据传输对象
 */
@Data
@Schema(description = "分类数据传输对象")
public class CategoryDTO implements Serializable {
    
    @Schema(description = "分类ID，新增时不需要传")
    private Long id;
    
    @NotBlank(message = "分类名称不能为空")
    @Size(min = 2, max = 20, message = "分类名称长度应为2-20个字符")
    @Schema(description = "分类名称", required = true)
    private String categoryName;
    
    @Schema(description = "分类状态，1-启用，0-禁用")
    private Integer status;
} 