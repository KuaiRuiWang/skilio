package com.hnuit.skilio.server.web.admin.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.admin.pojo.vo.ActivityVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.DashboardStatisticsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserGrowthVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.CategoryDistributionVO;
import com.hnuit.skilio.server.web.admin.service.DashboardService;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.List;

/**
 * 仪表盘Controller
 */
@RestController
@RequestMapping("/admin/dashboard")
@Tag(name = "仪表盘", description = "仪表盘统计数据相关接口")
@Slf4j
public class DashboardController {

    @Resource
    private DashboardService dashboardService;

    /**
     * 获取仪表盘统计数据
     *
     * @return 统计数据
     */
    @GetMapping("/statistics")
    @Operation(summary = "获取仪表盘统计数据", description = "获取总用户数、技能总数、本月交易数、本月收入")
    @OperationLog(value = "获取仪表盘统计", operationType = "query", operationModule = "仪表盘")
    public Result<DashboardStatisticsVO> getStatistics() {
        log.info("获取仪表盘统计数据");
        DashboardStatisticsVO statistics = dashboardService.getStatistics();
        return Result.success(statistics);
    }

    /**
     * 获取用户增长趋势数据
     *
     * @param period 时间周期（week/month/year）
     * @return 用户增长趋势数据
     */
    @GetMapping("/user-growth")
    @Operation(summary = "获取用户增长趋势", description = "获取用户增长趋势数据")
    @OperationLog(value = "获取用户增长趋势", operationType = "query", operationModule = "仪表盘")
    public Result<List<UserGrowthVO>> getUserGrowth(@RequestParam(defaultValue = "month") String period) {
        log.info("获取用户增长趋势数据，时间周期：{}", period);
        List<UserGrowthVO> userGrowth = dashboardService.getUserGrowth(period);
        return Result.success(userGrowth);
    }

    /**
     * 获取技能分类分布数据
     *
     * @return 技能分类分布数据
     */
    @GetMapping("/category-distribution")
    @Operation(summary = "获取技能分类分布", description = "获取技能分类分布数据")
    @OperationLog(value = "获取技能分类分布", operationType = "query", operationModule = "仪表盘")
    public Result<List<CategoryDistributionVO>> getCategoryDistribution() {
        log.info("获取技能分类分布数据");
        List<CategoryDistributionVO> distribution = dashboardService.getCategoryDistribution();
        return Result.success(distribution);
    }
    
    /**
     * 获取最近活动列表
     *
     * @param limit 限制返回的记录数，默认10条
     * @return 最近活动列表
     */
    @GetMapping("/recent-activities")
    @Operation(summary = "获取最近活动", description = "获取系统中的最近活动数据")
    @OperationLog(value = "获取最近活动", operationType = "query", operationModule = "仪表盘")
    public Result<List<ActivityVO>> getRecentActivities(@RequestParam(defaultValue = "10") int limit) {
        log.info("获取最近活动列表，限制数量：{}", limit);
        List<ActivityVO> activities = dashboardService.getRecentActivities(limit);
        return Result.success(activities);
    }
} 