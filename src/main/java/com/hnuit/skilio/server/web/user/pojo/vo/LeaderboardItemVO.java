package com.hnuit.skilio.server.web.user.pojo.vo;

import lombok.Data;
import java.math.BigDecimal;

/**
 * 排行榜项目数据VO
 */
@Data
public class LeaderboardItemVO {
  /**
   * 排名
   */
  private Integer rank;

  /**
   * 用户ID
   */
  private Long userId;

  /**
   * 用户名称
   */
  private String name;

  /**
   * 用户头像URL
   */
  private String avatarUrl;

  /**
   * 数值（根据排行榜类型不同，值的含义不同）
   */
  private Object value;

  /**
   * 是否是当前登录用户
   */
  private Boolean isCurrentUser;
}