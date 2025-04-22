package com.hnuit.skilio.server.web.user.pojo.vo;

import lombok.Data;

/**
 * 用户排名信息VO
 */
@Data
public class UserRankVO {
  /**
   * 教学排行信息
   */
  private RankInfo teachRank;

  /**
   * 学习排行信息
   */
  private RankInfo learnRank;

  /**
   * 技能币排行信息
   */
  private RankInfo skillRank;

  /**
   * 排名详细信息
   */
  @Data
  public static class RankInfo {
    /**
     * 排名
     */
    private Integer rank;

    /**
     * 排行榜总人数
     */
    private Integer total;

    /**
     * 数值
     */
    private Object value;
  }
}