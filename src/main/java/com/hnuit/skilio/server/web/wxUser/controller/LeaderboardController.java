package com.hnuit.skilio.server.web.wxUser.controller;


import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.LeaderboardVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.LeaderboardVO.LeaderboardType;
import com.hnuit.skilio.server.web.wxUser.service.LeaderboardDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 排行榜控制器
 */
@Slf4j
@RestController("wxUserLeaderboardController")
@RequestMapping("/wxUser/leaderboard")
@Tag(name = "排行榜相关接口")
public class LeaderboardController {

    @Resource(name = "wxLeaderboardDomainService")
    private LeaderboardDomainService leaderboardDomainService;

    /**
     * 获取指定类型排行榜
     *
     * @param type 排行榜类型
     * @param limit 返回数量限制，默认10
     * @return 排行榜数据列表
     */
    @GetMapping("/type/{type}")
    @Operation(summary = "获取指定类型排行榜", description = "根据类型获取排行榜数据，按相应指标降序排序")
    public Result<List<LeaderboardVO>> getLeaderboardByType(
            @Parameter(description = "排行榜类型: TEACH_COUNT-教授课程, LEARN_COUNT-学习课程, SKILL_COUNT-技能数量, SKILLCOIN_BALANCE-技能币余额") 
            @PathVariable LeaderboardType type,
            @Parameter(description = "返回数量限制，默认10") 
            @RequestParam(required = false) Integer limit) {
        log.info("获取指定类型排行榜，type={}, limit={}", type, limit);
        List<LeaderboardVO> result = leaderboardDomainService.getLeaderboard(type, limit);
        return Result.success(result);
    }

    /**
     * 获取全局技能币排行榜
     *
     * @param limit 返回数量限制，默认10
     * @return 排行榜数据列表
     */
    @GetMapping("/global")
    @Operation(summary = "获取全局技能币排行榜", description = "获取技能币排行榜，按技能币数量降序排序")
    public Result<List<LeaderboardVO>> getGlobalLeaderboard(
            @Parameter(description = "返回数量限制，默认10") @RequestParam(required = false) Integer limit) {
        log.info("获取全局技能币排行榜，limit={}", limit);
        List<LeaderboardVO> result = leaderboardDomainService.getGlobalLeaderboard(limit);
        return Result.success(result);
    }

    /**
     * 获取教授课程数量排行榜
     *
     * @param limit 返回数量限制，默认10
     * @return 排行榜数据列表
     */
    @GetMapping("/teach")
    @Operation(summary = "获取教授课程数量排行榜", description = "获取教授课程数量排行榜，按课程数量降序排序")
    public Result<List<LeaderboardVO>> getTeachLeaderboard(
            @Parameter(description = "返回数量限制，默认10") @RequestParam(required = false) Integer limit) {
        log.info("获取教授课程数量排行榜，limit={}", limit);
        List<LeaderboardVO> result = leaderboardDomainService.getLeaderboard(LeaderboardType.TEACH_COUNT, limit);
        return Result.success(result);
    }

    /**
     * 获取学习课程数量排行榜
     *
     * @param limit 返回数量限制，默认10
     * @return 排行榜数据列表
     */
    @GetMapping("/learn")
    @Operation(summary = "获取学习课程数量排行榜", description = "获取学习课程数量排行榜，按课程数量降序排序")
    public Result<List<LeaderboardVO>> getLearnLeaderboard(
            @Parameter(description = "返回数量限制，默认10") @RequestParam(required = false) Integer limit) {
        log.info("获取学习课程数量排行榜，limit={}", limit);
        List<LeaderboardVO> result = leaderboardDomainService.getLeaderboard(LeaderboardType.LEARN_COUNT, limit);
        return Result.success(result);
    }

    /**
     * 获取技能数量排行榜
     *
     * @param limit 返回数量限制，默认10
     * @return 排行榜数据列表
     */
    @GetMapping("/skill")
    @Operation(summary = "获取技能数量排行榜", description = "获取已认证技能数量排行榜，按技能数量降序排序")
    public Result<List<LeaderboardVO>> getSkillLeaderboard(
            @Parameter(description = "返回数量限制，默认10") @RequestParam(required = false) Integer limit) {
        log.info("获取技能数量排行榜，limit={}", limit);
        List<LeaderboardVO> result = leaderboardDomainService.getLeaderboard(LeaderboardType.SKILL_COUNT, limit);
        return Result.success(result);
    }

    /**
     * 获取用户在技能币排行榜中的排名信息
     *
     * @param userId 用户ID
     * @return 用户排名信息
     */
    @GetMapping("/user/{userId}")
    @Operation(summary = "获取用户在技能币排行榜中的排名", description = "获取指定用户在技能币排行榜中的排名信息")
    public Result<LeaderboardVO> getUserRanking(
            @Parameter(description = "用户ID") @PathVariable Long userId) {
        log.info("获取用户技能币排名信息，userId={}", userId);
        LeaderboardVO result = leaderboardDomainService.getUserRanking(userId);
        
        if (result == null) {
            return Result.error("用户不存在或未参与排行");
        }
        
        return Result.success(result);
    }

    /**
     * 获取用户在教授课程数量排行榜中的排名
     *
     * @param userId 用户ID
     * @return 用户排名信息
     */
    @GetMapping("/user/{userId}/teach")
    @Operation(summary = "获取用户在教授课程数排行榜中的排名", description = "获取指定用户在教授课程数量排行榜中的排名信息")
    public Result<LeaderboardVO> getUserTeachRanking(
            @Parameter(description = "用户ID") @PathVariable Long userId) {
        log.info("获取用户教授课程排名信息，userId={}", userId);
        LeaderboardVO result = leaderboardDomainService.getUserRanking(userId, LeaderboardType.TEACH_COUNT);
        
        if (result == null) {
            return Result.error("用户不存在或未参与排行");
        }
        
        return Result.success(result);
    }

    /**
     * 获取用户在学习课程数量排行榜中的排名
     *
     * @param userId 用户ID
     * @return 用户排名信息
     */
    @GetMapping("/user/{userId}/learn")
    @Operation(summary = "获取用户在学习课程数排行榜中的排名", description = "获取指定用户在学习课程数量排行榜中的排名信息")
    public Result<LeaderboardVO> getUserLearnRanking(
            @Parameter(description = "用户ID") @PathVariable Long userId) {
        log.info("获取用户学习课程排名信息，userId={}", userId);
        LeaderboardVO result = leaderboardDomainService.getUserRanking(userId, LeaderboardType.LEARN_COUNT);
        
        if (result == null) {
            return Result.error("用户不存在或未参与排行");
        }
        
        return Result.success(result);
    }

    /**
     * 获取用户在技能数量排行榜中的排名
     *
     * @param userId 用户ID
     * @return 用户排名信息
     */
    @GetMapping("/user/{userId}/skill")
    @Operation(summary = "获取用户在技能数量排行榜中的排名", description = "获取指定用户在技能数量排行榜中的排名信息")
    public Result<LeaderboardVO> getUserSkillRanking(
            @Parameter(description = "用户ID") @PathVariable Long userId) {
        log.info("获取用户技能数量排名信息，userId={}", userId);
        LeaderboardVO result = leaderboardDomainService.getUserRanking(userId, LeaderboardType.SKILL_COUNT);
        
        if (result == null) {
            return Result.error("用户不存在或未参与排行");
        }
        
        return Result.success(result);
    }

    /**
     * 获取当前登录用户在技能币排行榜中的排名信息
     *
     * @return 当前用户排名信息
     */
    @GetMapping("/current")
    @Operation(summary = "获取当前用户在技能币排行榜中的排名", description = "获取当前登录用户在技能币排行榜中的排名信息")
    public Result<LeaderboardVO> getCurrentUserRanking() {
        Long userId = BaseContext.getCurrentId();
        log.info("获取当前用户技能币排名信息，userId={}", userId);
        LeaderboardVO result = leaderboardDomainService.getUserRanking(userId);
        
        if (result == null) {
            return Result.error("当前用户未参与排行");
        }
        
        return Result.success(result);
    }

    /**
     * 获取当前登录用户在教授课程数量排行榜中的排名
     *
     * @return 当前用户排名信息
     */
    @GetMapping("/current/teach")
    @Operation(summary = "获取当前用户在教授课程数排行榜中的排名", description = "获取当前登录用户在教授课程数量排行榜中的排名信息")
    public Result<LeaderboardVO> getCurrentUserTeachRanking() {
        Long userId = BaseContext.getCurrentId();
        log.info("获取当前用户教授课程排名信息，userId={}", userId);
        LeaderboardVO result = leaderboardDomainService.getUserRanking(userId, LeaderboardType.TEACH_COUNT);
        
        if (result == null) {
            return Result.error("当前用户未参与排行");
        }
        
        return Result.success(result);
    }

    /**
     * 获取当前登录用户在学习课程数量排行榜中的排名
     *
     * @return 当前用户排名信息
     */
    @GetMapping("/current/learn")
    @Operation(summary = "获取当前用户在学习课程数排行榜中的排名", description = "获取当前登录用户在学习课程数量排行榜中的排名信息")
    public Result<LeaderboardVO> getCurrentUserLearnRanking() {
        Long userId = BaseContext.getCurrentId();
        log.info("获取当前用户学习课程排名信息，userId={}", userId);
        LeaderboardVO result = leaderboardDomainService.getUserRanking(userId, LeaderboardType.LEARN_COUNT);
        
        if (result == null) {
            return Result.error("当前用户未参与排行");
        }
        
        return Result.success(result);
    }

    /**
     * 获取当前登录用户在技能数量排行榜中的排名
     *
     * @return 当前用户排名信息
     */
    @GetMapping("/current/skill")
    @Operation(summary = "获取当前用户在技能数量排行榜中的排名", description = "获取当前登录用户在技能数量排行榜中的排名信息")
    public Result<LeaderboardVO> getCurrentUserSkillRanking() {
        Long userId = BaseContext.getCurrentId();
        log.info("获取当前用户技能数量排名信息，userId={}", userId);
        LeaderboardVO result = leaderboardDomainService.getUserRanking(userId, LeaderboardType.SKILL_COUNT);
        
        if (result == null) {
            return Result.error("当前用户未参与排行");
        }
        
        return Result.success(result);
    }

    /**
     * 获取当前登录用户的所有排行指标数据
     *
     * @return 当前用户所有排行指标数据
     */
    @GetMapping("/current/stats")
    @Operation(summary = "获取当前用户所有排行指标数据", description = "获取当前登录用户的所有排行指标数据，包括教授课程数量、学习课程数量、技能数量和技能币余额")
    public Result<Map<String, Object>> getCurrentUserAllStats() {
        Long userId = BaseContext.getCurrentId();
        log.info("获取当前用户所有排行指标数据，userId={}", userId);
        
        // 获取用户在各个排行榜中的数据
        LeaderboardVO skillcoinRanking = leaderboardDomainService.getUserRanking(userId, LeaderboardType.SKILLCOIN_BALANCE);
        LeaderboardVO teachRanking = leaderboardDomainService.getUserRanking(userId, LeaderboardType.TEACH_COUNT);
        LeaderboardVO learnRanking = leaderboardDomainService.getUserRanking(userId, LeaderboardType.LEARN_COUNT);
        LeaderboardVO skillRanking = leaderboardDomainService.getUserRanking(userId, LeaderboardType.SKILL_COUNT);
        
        if (skillcoinRanking == null) {
            return Result.error("当前用户未参与排行");
        }
        
        // 构建返回数据，包含各项指标的值和排名
        Map<String, Object> stats = new HashMap<>();
        stats.put("userId", userId);
        stats.put("name", skillcoinRanking.getName());
        stats.put("avatar", skillcoinRanking.getAvatar());
        
        Map<String, Object> teachStats = new HashMap<>();
        teachStats.put("count", teachRanking.getTeachCount());
        teachStats.put("rank", teachRanking.getRank());
        stats.put("teachCount", teachStats);
        
        Map<String, Object> learnStats = new HashMap<>();
        learnStats.put("count", learnRanking.getLearnCount());
        learnStats.put("rank", learnRanking.getRank());
        stats.put("learnCount", learnStats);
        
        Map<String, Object> skillStats = new HashMap<>();
        skillStats.put("count", skillRanking.getSkillCount());
        skillStats.put("rank", skillRanking.getRank());
        stats.put("skillCount", skillStats);
        
        Map<String, Object> skillcoinStats = new HashMap<>();
        skillcoinStats.put("balance", skillcoinRanking.getSkillcoinBalance());
        skillcoinStats.put("rank", skillcoinRanking.getRank());
        stats.put("skillcoinBalance", skillcoinStats);
        
        return Result.success(stats);
    }

    /**
     * 获取当前登录用户的所有排行指标数据（只包含数值，不包含排名）
     *
     * @return 当前用户的四个指标数据
     */
    @GetMapping("/current/values")
    @Operation(summary = "获取当前用户四个指标数据", description = "获取当前登录用户的四个指标数据(教授课程数、学习课程数、技能数量和技能币余额)，不包含排名信息")
    public Result<Map<String, Object>> getCurrentUserValues() {
        Long userId = BaseContext.getCurrentId();
        log.info("获取当前用户四个指标数据，userId={}", userId);
        
        // 获取用户在排行榜中的数据
        LeaderboardVO userData = leaderboardDomainService.getUserRanking(userId);
        
        if (userData == null) {
            return Result.error("当前用户未参与排行");
        }
        
        // 构建返回数据，只包含四个指标的值
        Map<String, Object> values = new HashMap<>();
        values.put("teachCount", userData.getTeachCount());
        values.put("learnCount", userData.getLearnCount());
        values.put("skillCount", userData.getSkillCount());
        values.put("skillcoinBalance", userData.getSkillcoinBalance());
        
        // 计算综合评分 - 基于四个榜单排名的倒数加权平均
        double skillScore = 0;
        
        // 获取用户在各个排行榜中的排名
        LeaderboardVO skillcoinRanking = leaderboardDomainService.getUserRanking(userId, LeaderboardType.SKILLCOIN_BALANCE);
        LeaderboardVO teachRanking = leaderboardDomainService.getUserRanking(userId, LeaderboardType.TEACH_COUNT);
        LeaderboardVO learnRanking = leaderboardDomainService.getUserRanking(userId, LeaderboardType.LEARN_COUNT);
        LeaderboardVO skillRanking = leaderboardDomainService.getUserRanking(userId, LeaderboardType.SKILL_COUNT);
        
        if (skillcoinRanking != null && teachRanking != null && learnRanking != null && skillRanking != null) {
            // 使用排名的倒数计算得分（排名越高，得分越高）
            double skillcoinScore = 100.0 / Math.max(1, skillcoinRanking.getRank());
            double teachScore = 100.0 / Math.max(1, teachRanking.getRank());
            double learnScore = 100.0 / Math.max(1, learnRanking.getRank());
            double skillCountScore = 100.0 / Math.max(1, skillRanking.getRank());
            
            // 加权平均，可以根据实际需求调整权重
            skillScore = (skillcoinScore * 0.4) + (teachScore * 0.2) + (learnScore * 0.2) + (skillCountScore * 0.2);
            
            // 四舍五入到整数
            skillScore = Math.round(skillScore);
        } else {
            // 如果用户不在某个排行榜中，给一个默认低分
            skillScore = 10;
        }
        
        values.put("skillScore", skillScore);
        log.info("获取当前用户四个指标数据成功，values={}", values);
        return Result.success(values);
    }



} 