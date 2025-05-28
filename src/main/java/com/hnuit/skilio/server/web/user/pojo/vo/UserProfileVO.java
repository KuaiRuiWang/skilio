package com.hnuit.skilio.server.web.user.pojo.vo;

import io.swagger.annotations.ApiModel;
import io.swagger.annotations.ApiModelProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 用户主页信息VO
 *
 * @author author
 * @since 2025-01-25
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@ApiModel(description = "用户主页信息VO")
public class UserProfileVO {

  @ApiModelProperty("用户ID")
  private Long userId;

  @ApiModelProperty("用户名")
  private String username;

  @ApiModelProperty("真实姓名")
  private String name;

  @ApiModelProperty("用户头像URL")
  private String avatarUrl;

  @ApiModelProperty("用户简介")
  private String bio;

  @ApiModelProperty("地理位置")
  private String location;

  @ApiModelProperty("个人主页URL")
  private String personalUrl;

  @ApiModelProperty("性别")
  private String sex;

  @ApiModelProperty("账号状态")
  private String status;

  @ApiModelProperty("已教课程数")
  private Integer taughtCourseCount;

  @ApiModelProperty("已学课程数")
  private Integer learnedCourseCount;

  @ApiModelProperty("技能币余额")
  private Integer skillCoinBalance;

  @ApiModelProperty("注册时间")
  private LocalDateTime createTime;

  @ApiModelProperty("最后在线时间戳")
  private Long lastOnline;
}