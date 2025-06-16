package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.user.pojo.vo.LeaderboardVO;
import com.hnuit.skilio.server.web.user.pojo.vo.UserRankVO;
import com.hnuit.skilio.server.web.user.service.LeaderBoardDomainService;
import io.swagger.annotations.Api;
import io.swagger.annotations.ApiImplicitParam;
import io.swagger.annotations.ApiImplicitParams;
import io.swagger.annotations.ApiOperation;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 排行榜控制器
 */
@Api(tags = "排行榜接口")
@RestController
@RequestMapping("/api/v1/leaderboard")
@RequiredArgsConstructor
@Validated
@Slf4j
public class LeaderBoardController {

  private final LeaderBoardDomainService leaderBoardDomainService;

  /**
   * 获取排行榜数据
   *
   * @param type 排行榜类型：teach（教学排行）、learn（学习排行）、skill（技能币排行）
   * @param page 页码，默认为1
   * @param size 每页记录数，默认为10
   * @return 排行榜数据
   */
  @ApiOperation(value = "获取排行榜数据", notes = "根据类型获取排行榜数据，支持分页")
  @ApiImplicitParams({
      @ApiImplicitParam(name = "type", value = "排行榜类型：teach（教学排行）、learn（学习排行）、skill（技能币排行）", required = true, paramType = "query"),
      @ApiImplicitParam(name = "page", value = "页码，默认为1", paramType = "query"),
      @ApiImplicitParam(name = "size", value = "每页记录数，默认为10", paramType = "query")
  })
  @GetMapping
  public Result<LeaderboardVO> getLeaderboard(
      @RequestParam String type,
      @RequestParam(required = false, defaultValue = "1") Integer page,
      @RequestParam(required = false, defaultValue = "10") Integer size) {
    log.info("【缓存】开始获取排行榜数据，类型: {}, 页码: {}, 每页: {}", type, page, size);
    long startTime = System.currentTimeMillis();

    LeaderboardVO result = leaderBoardDomainService.getLeaderboard(type, page, size);

    long endTime = System.currentTimeMillis();
    log.info("【缓存】排行榜数据获取完成，类型: {}, 耗时: {}ms", type, endTime - startTime);
    return Result.success(result);
  }

  /**
   * 获取当前用户排行信息
   *
   * @return 当前用户在各排行榜中的排名信息
   */
  @ApiOperation(value = "获取当前用户排行信息", notes = "获取当前登录用户在各排行榜中的排名信息")
  @GetMapping("/me")
  public Result<UserRankVO> getCurrentUserRank() {
    return Result.success(leaderBoardDomainService.getCurrentUserRank());
  }
}
