package com.hnuit.skilio.pojo.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.util.List;

/**
 * 区域信息VO，用于前端级联选择器
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "区域信息VO")
public class RegionVO implements Serializable {

    private static final long serialVersionUID = 1L;

    @Schema(description = "区域ID")
    private Integer value;

    @Schema(description = "区域名称")
    private String label;

    @Schema(description = "子区域列表")
    private List<RegionVO> children;
} 