package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.server.web.wxUser.pojo.vo.LeaderboardVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.LeaderboardVO.LeaderboardType;

import java.util.List;

/**
 * 排行榜领域服务接口
 */
public interface LeaderboardDomainService {

    /**
     * 获取指定类型的排行榜
     *
     * @param type 排行榜类型
     * @param limit 返回数量限制
     * @return 排行榜数据列表
     */
    List<LeaderboardVO> getLeaderboard(LeaderboardType type, Integer limit);

    /**
     * 获取全局技能币排行榜（默认排行榜）
     *
     * @param limit 返回数量限制
     * @return 排行榜数据列表
     */
    List<LeaderboardVO> getGlobalLeaderboard(Integer limit);

    /**
     * 获取用户在指定类型排行榜中的排名信息
     *
     * @param userId 用户ID
     * @param type 排行榜类型
     * @return 用户排名信息
     */
    LeaderboardVO getUserRanking(Long userId, LeaderboardType type);

    /**
     * 获取用户在技能币排行榜中的排名信息（默认排行榜）
     *
     * @param userId 用户ID
     * @return 用户排名信息
     */
    LeaderboardVO getUserRanking(Long userId);
} 