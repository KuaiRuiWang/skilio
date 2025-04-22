package com.hnuit.skilio.server.web.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.server.infra.basic.entity.Leaderboard;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.service.ILeaderboardService;
import com.hnuit.skilio.server.infra.basic.service.IUserService;
import com.hnuit.skilio.server.web.user.pojo.vo.LeaderboardItemVO;
import com.hnuit.skilio.server.web.user.pojo.vo.LeaderboardVO;
import com.hnuit.skilio.server.web.user.pojo.vo.UserRankVO;
import com.hnuit.skilio.server.web.user.service.LeaderBoardDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 * 排行榜服务实现类
 */
@Service
@Slf4j
public class LeaderBoardDomainServiceImpl implements LeaderBoardDomainService {

  @Resource
  private ILeaderboardService leaderboardService;

  @Resource
  private IUserService userService;

  /**
   * 获取当前登录用户的ID
   */
  private Long getCurrentUserId() {
    return BaseContext.getCurrentId();
  }

  /**
   * 获取排行榜数据
   *
   * @param type 排行榜类型：teach（教学排行）、learn（学习排行）、skill（技能币排行）
   * @param page 页码
   * @param size 每页记录数
   * @return 排行榜数据
   */
  @Override
  public LeaderboardVO getLeaderboard(String type, Integer page, Integer size) {
    log.info("获取排行榜数据，类型: {}, 页码: {}, 每页记录数: {}", type, page, size);

    // 获取当前用户ID
    Long currentUserId = getCurrentUserId();
    log.info("当前用户ID: {}", currentUserId);

    // 创建排行榜VO对象
    LeaderboardVO leaderboardVO = new LeaderboardVO();

    // 创建分页对象
    Page<Leaderboard> pageInfo = new Page<>(page, size);

    // 根据不同类型排行榜设置不同的排序规则
    LambdaQueryWrapper<Leaderboard> queryWrapper = new LambdaQueryWrapper<>();

    switch (type) {
      case "teach":
        queryWrapper.orderByDesc(Leaderboard::getTeachCount)
            .orderByAsc(Leaderboard::getUpdateTime);
        break;
      case "learn":
        queryWrapper.orderByDesc(Leaderboard::getLearnCount)
            .orderByAsc(Leaderboard::getUpdateTime);
        break;
      case "skill":
        queryWrapper.orderByDesc(Leaderboard::getSkillcoinBalance)
            .orderByAsc(Leaderboard::getUpdateTime);
        break;
      default:
        log.error("不支持的排行榜类型: {}", type);
        return new LeaderboardVO();
    }

    // 执行分页查询
    Page<Leaderboard> leaderboardPage = leaderboardService.page(pageInfo, queryWrapper);

    // 查询排行榜中的用户信息
    List<Long> userIds = leaderboardPage.getRecords().stream()
        .map(Leaderboard::getUserId)
        .collect(Collectors.toList());

    // 批量获取用户信息
    List<User> users = userService.listByIds(userIds);
    Map<Long, User> userMap = users.stream()
        .collect(Collectors.toMap(User::getId, user -> user));

    // 设置排行榜项目列表
    List<LeaderboardItemVO> leaderboardItems = new ArrayList<>();
    int rank = (page - 1) * size + 1; // 计算起始排名

    for (Leaderboard leaderboard : leaderboardPage.getRecords()) {
      LeaderboardItemVO item = new LeaderboardItemVO();
      item.setRank(rank++);
      item.setUserId(leaderboard.getUserId());

      // 设置用户信息
      User user = userMap.get(leaderboard.getUserId());
      if (user != null) {
        item.setName(user.getName());
        item.setAvatarUrl(user.getAvatarUrl());
      } else {
        item.setName("未知用户");
        item.setAvatarUrl("");
      }

      // 根据排行榜类型设置不同的值
      switch (type) {
        case "teach":
          item.setValue(leaderboard.getTeachCount());
          break;
        case "learn":
          item.setValue(leaderboard.getLearnCount());
          break;
        case "skill":
          item.setValue(leaderboard.getSkillcoinBalance());
          break;
      }

      // 设置是否是当前用户
      item.setIsCurrentUser(Objects.equals(leaderboard.getUserId(), currentUserId));

      leaderboardItems.add(item);
    }

    // 查找当前用户在排行榜中的位置
    LeaderboardItemVO currentUserItem = null;

    // 如果当前页中包含当前用户，直接使用列表中的数据
    for (LeaderboardItemVO item : leaderboardItems) {
      if (Boolean.TRUE.equals(item.getIsCurrentUser())) {
        currentUserItem = item;
        break;
      }
    }

    // 如果当前页中不包含当前用户，需要单独查询
    if (currentUserItem == null) {
      Leaderboard currentUserLeaderboard = leaderboardService.lambdaQuery()
          .eq(Leaderboard::getUserId, currentUserId)
          .one();

      if (currentUserLeaderboard != null) {
        // 查询当前用户的排名
        long currentUserRank = 0;

        switch (type) {
          case "teach":
            currentUserRank = leaderboardService.lambdaQuery()
                .gt(Leaderboard::getTeachCount, currentUserLeaderboard.getTeachCount())
                .count() + 1;
            break;
          case "learn":
            currentUserRank = leaderboardService.lambdaQuery()
                .gt(Leaderboard::getLearnCount, currentUserLeaderboard.getLearnCount())
                .count() + 1;
            break;
          case "skill":
            currentUserRank = leaderboardService.lambdaQuery()
                .gt(Leaderboard::getSkillcoinBalance, currentUserLeaderboard.getSkillcoinBalance())
                .count() + 1;
            break;
        }

        currentUserItem = new LeaderboardItemVO();
        currentUserItem.setRank(Math.toIntExact(currentUserRank));
        currentUserItem.setUserId(currentUserId);

        // 设置用户信息
        User currentUser = userService.getById(currentUserId);
        if (currentUser != null) {
          currentUserItem.setName(currentUser.getName());
          currentUserItem.setAvatarUrl(currentUser.getAvatarUrl());
        } else {
          currentUserItem.setName("未知用户");
          currentUserItem.setAvatarUrl("");
        }

        // 根据排行榜类型设置不同的值
        switch (type) {
          case "teach":
            currentUserItem.setValue(currentUserLeaderboard.getTeachCount());
            break;
          case "learn":
            currentUserItem.setValue(currentUserLeaderboard.getLearnCount());
            break;
          case "skill":
            currentUserItem.setValue(currentUserLeaderboard.getSkillcoinBalance());
            break;
        }

        currentUserItem.setIsCurrentUser(true);
      }
    }

    // 设置排行榜VO对象
    leaderboardVO.setTotal(Math.toIntExact(leaderboardPage.getTotal()));
    leaderboardVO.setList(leaderboardItems);
    leaderboardVO.setCurrentUser(currentUserItem);

    return leaderboardVO;
  }

  /**
   * 获取当前用户在各排行榜中的排名信息
   *
   * @return 用户排名信息
   */
  @Override
  public UserRankVO getCurrentUserRank() {
    log.info("获取当前用户排名信息");

    // 获取当前用户ID
    Long currentUserId = getCurrentUserId();
    log.info("当前用户ID: {}", currentUserId);

    // 创建用户排名VO对象
    UserRankVO userRankVO = new UserRankVO();

    // 查询当前用户的排行榜数据
    Leaderboard currentUserLeaderboard = leaderboardService.lambdaQuery()
        .eq(Leaderboard::getUserId, currentUserId)
        .one();

    if (currentUserLeaderboard == null) {
      log.warn("未找到用户 {} 的排行榜数据", currentUserId);
      return userRankVO;
    }

    // 获取排行榜总人数
    long totalCount = leaderboardService.count();

    // 1. 教学排行
    UserRankVO.RankInfo teachRank = new UserRankVO.RankInfo();
    long teachRankNum = leaderboardService.lambdaQuery()
        .gt(Leaderboard::getTeachCount, currentUserLeaderboard.getTeachCount())
        .count() + 1;

    teachRank.setRank(Math.toIntExact(teachRankNum));
    teachRank.setTotal(Math.toIntExact(totalCount));
    teachRank.setValue(currentUserLeaderboard.getTeachCount());

    // 2. 学习排行
    UserRankVO.RankInfo learnRank = new UserRankVO.RankInfo();
    long learnRankNum = leaderboardService.lambdaQuery()
        .gt(Leaderboard::getLearnCount, currentUserLeaderboard.getLearnCount())
        .count() + 1;

    learnRank.setRank(Math.toIntExact(learnRankNum));
    learnRank.setTotal(Math.toIntExact(totalCount));
    learnRank.setValue(currentUserLeaderboard.getLearnCount());

    // 3. 技能币排行
    UserRankVO.RankInfo skillRank = new UserRankVO.RankInfo();
    long skillRankNum = leaderboardService.lambdaQuery()
        .gt(Leaderboard::getSkillcoinBalance, currentUserLeaderboard.getSkillcoinBalance())
        .count() + 1;

    skillRank.setRank(Math.toIntExact(skillRankNum));
    skillRank.setTotal(Math.toIntExact(totalCount));
    skillRank.setValue(currentUserLeaderboard.getSkillcoinBalance());

    // 设置排名信息
    userRankVO.setTeachRank(teachRank);
    userRankVO.setLearnRank(learnRank);
    userRankVO.setSkillRank(skillRank);

    return userRankVO;
  }
}