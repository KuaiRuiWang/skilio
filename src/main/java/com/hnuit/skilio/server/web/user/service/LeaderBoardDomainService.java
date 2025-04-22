package com.hnuit.skilio.server.web.user.service;

import com.hnuit.skilio.server.web.user.pojo.vo.LeaderboardVO;
import com.hnuit.skilio.server.web.user.pojo.vo.UserRankVO;

/**
 * 排行榜服务接口，提供排行榜相关的业务逻辑操作
 */
public interface LeaderBoardDomainService {

  /**
   * 获取排行榜数据
   *
   * @param type 排行榜类型：teach（教学排行）、learn（学习排行）、skill（技能币排行）
   * @param page 页码
   * @param size 每页记录数
   * @return 排行榜数据
   */
  LeaderboardVO getLeaderboard(String type, Integer page, Integer size);

  /**
   * 获取当前用户在各排行榜中的排名信息
   *
   * @return 用户排名信息
   */
  UserRankVO getCurrentUserRank();
}