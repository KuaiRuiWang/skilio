package com.hnuit.skilio.server.web.user.pojo.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

/**
 * 教授技能的DTO
 */
@Data
@Schema(description = "教授技能DTO")
public class TeachDTO {

  @Schema(description = "课程名称")
  private String courseName;

  @Schema(description = "分类ID")
  private Integer categoryId;

  @Schema(description = "课程描述")
  private String description;

  @Schema(description = "技能币价格")
  private Integer skillcoinPrice;

  @Schema(description = "图片URL")
  private String imageUrl;
}