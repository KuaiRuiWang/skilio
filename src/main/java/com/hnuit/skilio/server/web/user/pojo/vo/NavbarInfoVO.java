package com.hnuit.skilio.server.web.user.pojo.vo;

import io.swagger.annotations.ApiModel;
import io.swagger.annotations.ApiModelProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 导航栏信息VO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@ApiModel(description = "导航栏用户信息VO")
public class NavbarInfoVO {

  @ApiModelProperty("用户ID")
  private Long userId;

  @ApiModelProperty("用户名")
  private String username;

  @ApiModelProperty("真实姓名")
  private String name;

  @ApiModelProperty("用户头像URL")
  private String avatar;

  @ApiModelProperty("用户简洁")
  private String bio;

  @ApiModelProperty("技能币余额")
  private Integer skillCoinBalance;

  @ApiModelProperty("未读消息数")
  private Integer unreadMessageCount;
}