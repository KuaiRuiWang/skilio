package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.hnuit.skilio.server.infra.basic.entity.Leaderboard;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.ILeaderboardService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.LeaderboardVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.LeaderboardVO.LeaderboardType;
import com.hnuit.skilio.server.web.wxUser.service.LeaderboardDomainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 排行榜领域服务实现类
 */
@Service("wxLeaderboardDomainService")
public class LeaderboardDomainServiceImpl implements LeaderboardDomainService {

    @Autowired
    private ILeaderboardService leaderboardService;

    @Autowired
    private IUserService userService;

    /**
     * 获取指定类型的排行榜
     *
     * @param type 排行榜类型
     * @param limit 返回数量限制
     * @return 排行榜数据列表
     */
    @Override
    @Cacheable(value = "leaderboardCache", key = "'leaderboard_' + #type + '_' + #limit", unless = "#result == null || #result.isEmpty()")
    public List<LeaderboardVO> getLeaderboard(LeaderboardType type, Integer limit) {
        // 默认返回前10名
        if (limit == null || limit <= 0) {
            limit = 10;
        }

        // 根据不同类型构建查询条件
        LambdaQueryWrapper<Leaderboard> queryWrapper = Wrappers.lambdaQuery(Leaderboard.class);
        
        // 设置排序字段
        switch (type) {
            case TEACH_COUNT:
                queryWrapper.orderByDesc(Leaderboard::getTeachCount);
                break;
            case LEARN_COUNT:
                queryWrapper.orderByDesc(Leaderboard::getLearnCount);
                break;
            case SKILL_COUNT:
                queryWrapper.orderByDesc(Leaderboard::getSkillCount);
                break;
            case SKILLCOIN_BALANCE:
                queryWrapper.orderByDesc(Leaderboard::getSkillcoinBalance);
                break;
            default:
                queryWrapper.orderByDesc(Leaderboard::getSkillcoinBalance);
        }
        
        // 限制返回数量
        queryWrapper.last("LIMIT " + limit);
        
        List<Leaderboard> leaderboardList = leaderboardService.list(queryWrapper);
        
        if (leaderboardList.isEmpty()) {
            return new ArrayList<>();
        }

        // 获取相关用户信息
        List<Long> userIds = leaderboardList.stream()
                .map(Leaderboard::getUserId)
                .collect(Collectors.toList());
        
        List<User> users = userService.listByIds(userIds);
        Map<Long, User> userMap = new HashMap<>();
        for (User user : users) {
            userMap.put(user.getId(), user);
        }

        // 构建返回数据
        List<LeaderboardVO> result = new ArrayList<>();
        for (int i = 0; i < leaderboardList.size(); i++) {
            Leaderboard item = leaderboardList.get(i);
            User user = userMap.get(item.getUserId());
            
            if (user != null) {
                LeaderboardVO vo = LeaderboardVO.builder()
                        .type(type)
                        .userId(item.getUserId())
                        .name(user.getName())
                        .avatar(user.getAvatarUrl())
                        .rank(i + 1) // 排名从1开始
                        .teachCount(item.getTeachCount())
                        .learnCount(item.getLearnCount())
                        .skillCount(item.getSkillCount())
                        .skillcoinBalance(item.getSkillcoinBalance())
                        .build();
                
                result.add(vo);
            }
        }

        return result;
    }

    /**
     * 获取全局技能币排行榜（默认排行榜）
     *
     * @param limit 返回数量限制
     * @return 排行榜数据列表
     */
    @Override
    @Cacheable(value = "leaderboardCache", key = "'globalLeaderboard_' + #limit", unless = "#result == null || #result.isEmpty()")
    public List<LeaderboardVO> getGlobalLeaderboard(Integer limit) {
        return getLeaderboard(LeaderboardType.SKILLCOIN_BALANCE, limit);
    }

    /**
     * 获取用户在指定类型排行榜中的排名信息
     *
     * @param userId 用户ID
     * @param type 排行榜类型
     * @return 用户排名信息
     */
    @Override
    @Cacheable(value = "leaderboardCache", key = "'userRanking_' + #userId + '_' + #type", unless = "#result == null")
    public LeaderboardVO getUserRanking(Long userId, LeaderboardType type) {
        // 获取用户的排行榜数据
        Leaderboard userLeaderboard = leaderboardService.getOne(
                Wrappers.lambdaQuery(Leaderboard.class).eq(Leaderboard::getUserId, userId)
        );
        
        if (userLeaderboard == null) {
            return null;
        }

        // 获取用户排名（比当前用户指定字段值高的人数 + 1）
        LambdaQueryWrapper<Leaderboard> queryWrapper = Wrappers.lambdaQuery(Leaderboard.class);
        long rankCount;
        
        switch (type) {
            case TEACH_COUNT:
                rankCount = leaderboardService.count(
                        queryWrapper.gt(Leaderboard::getTeachCount, userLeaderboard.getTeachCount())
                );
                break;
            case LEARN_COUNT:
                rankCount = leaderboardService.count(
                        queryWrapper.gt(Leaderboard::getLearnCount, userLeaderboard.getLearnCount())
                );
                break;
            case SKILL_COUNT:
                rankCount = leaderboardService.count(
                        queryWrapper.gt(Leaderboard::getSkillCount, userLeaderboard.getSkillCount())
                );
                break;
            case SKILLCOIN_BALANCE:
            default:
                rankCount = leaderboardService.count(
                        queryWrapper.gt(Leaderboard::getSkillcoinBalance, userLeaderboard.getSkillcoinBalance())
                );
        }
        
        int rank = (int) rankCount + 1;

        // 获取用户信息
        User user = userService.getById(userId);
        if (user == null) {
            return null;
        }

        // 构建返回数据
        return LeaderboardVO.builder()
                .type(type)
                .userId(userId)
                .name(user.getName())
                .avatar(user.getAvatarUrl())
                .rank(rank)
                .teachCount(userLeaderboard.getTeachCount())
                .learnCount(userLeaderboard.getLearnCount())
                .skillCount(userLeaderboard.getSkillCount())
                .skillcoinBalance(userLeaderboard.getSkillcoinBalance())
                .build();
    }

    /**
     * 获取用户在技能币排行榜中的排名信息（默认排行榜）
     *
     * @param userId 用户ID
     * @return 用户排名信息
     */
    @Override
    @Cacheable(value = "leaderboardCache", key = "'userDefaultRanking_' + #userId", unless = "#result == null")
    public LeaderboardVO getUserRanking(Long userId) {
        return getUserRanking(userId, LeaderboardType.SKILLCOIN_BALANCE);
    }
} 