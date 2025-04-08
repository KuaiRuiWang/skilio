package com.hnuit.skilio.server.web.wxUser.controller;

import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.AchievementVO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.UserAchievementVO;
import com.hnuit.skilio.server.web.wxUser.service.AchievementDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.List;

/**
 * 成就系统控制器
 */
@Slf4j
@RestController("wxAchievementController")
@RequestMapping("/wxUser/achievement")
@Tag(name = "成就系统", description = "微信用户成就系统相关接口")
public class AchievementController {

    @Resource(name = "wxAchievementDomainService")
    private AchievementDomainService achievementDomainService;

    /**
     * 获取所有可用成就
     *
     * @return 成就列表
     */
    @GetMapping("/list")
    @Operation(summary = "获取所有可用成就", description = "获取系统中所有可用的成就列表")
    public Result<List<AchievementVO>> getAllAchievements() {
        List<AchievementVO> achievements = achievementDomainService.getAllAchievements();
        return Result.success(achievements);
    }

    /**
     * 获取当前用户的成就
     *
     * @return 用户成就列表
     */
    @GetMapping("/myAchievements")
    @Operation(summary = "获取当前用户的成就", description = "获取当前登录用户的所有成就记录")
    public Result<List<UserAchievementVO>> getCurrentUserAchievements() {
        List<UserAchievementVO> userAchievements = achievementDomainService.getCurrentUserAchievements();
        return Result.success(userAchievements);
    }

    /**
     * 获取指定用户的成就
     *
     * @param userId 用户ID
     * @return 用户成就列表
     */
    @GetMapping("/user/{userId}")
    @Operation(summary = "获取指定用户的成就", description = "获取指定用户ID的所有成就记录")
    public Result<List<UserAchievementVO>> getUserAchievements(
            @Parameter(description = "用户ID") @PathVariable Long userId) {
        List<UserAchievementVO> userAchievements = achievementDomainService.getUserAchievements(userId);
        return Result.success(userAchievements);
    }

    /**
     * 更新用户成就进度
     *
     * @param achievementId 成就ID
     * @param progress 进度值
     * @return 更新后的用户成就信息
     */
    @PutMapping("/progress/{achievementId}/{progress}")
    @Operation(summary = "更新用户成就进度", description = "更新当前用户指定成就的完成进度")
    public Result<UserAchievementVO> updateAchievementProgress(
            @Parameter(description = "成就ID") @PathVariable Long achievementId,
            @Parameter(description = "进度值") @PathVariable Integer progress) {
        Long userId = BaseContext.getCurrentId();
        UserAchievementVO userAchievementVO = achievementDomainService.updateUserAchievementProgress(
                userId, achievementId, progress);
        return Result.success(userAchievementVO);
    }

    /**
     * 解锁用户成就
     *
     * @param achievementId 成就ID
     * @return 操作结果
     */
    @PostMapping("/unlock/{achievementId}")
    @Operation(summary = "解锁用户成就", description = "直接解锁当前用户的指定成就")
    public Result<String> unlockAchievement(
            @Parameter(description = "成就ID") @PathVariable Long achievementId) {
        Long userId = BaseContext.getCurrentId();
        boolean unlocked = achievementDomainService.checkAndUnlockAchievement(userId, achievementId);
        return unlocked ? Result.success("成就解锁成功") : Result.error("成就已解锁过，无需重复解锁");
    }
} 