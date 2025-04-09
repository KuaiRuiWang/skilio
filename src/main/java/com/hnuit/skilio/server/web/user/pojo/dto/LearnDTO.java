package com.hnuit.skilio.server.web.user.pojo.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

/**
 * 学习需求的DTO
 */
@Data
@Schema(description = "学习需求DTO")
public class LearnDTO {

  @Schema(description = "课程名称")
  private String courseName;

  @Schema(description = "分类ID")
  private Integer categoryId;

  @Schema(description = "学习需求描述")
  private String description;

  @Schema(description = "技能币价格")
  private Integer skillcoinPrice;

  @Schema(description = "图片URL")
  private String imageUrl;
}