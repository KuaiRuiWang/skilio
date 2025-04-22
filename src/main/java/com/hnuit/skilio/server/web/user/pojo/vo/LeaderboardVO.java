package com.hnuit.skilio.server.web.user.pojo.vo;

import lombok.Data;
import java.util.List;

/**
 * 排行榜数据VO
 */
@Data
public class LeaderboardVO {
  /**
   * 总记录数
   */
  private Integer total;

  /**
   * 排行榜列表数据
   */
  private List<LeaderboardItemVO> list;

  /**
   * 当前用户在排行榜中的信息
   */
  private LeaderboardItemVO currentUser;
}