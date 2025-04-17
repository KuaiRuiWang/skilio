package com.hnuit.skilio.server.web.admin.service;

import com.hnuit.skilio.server.web.admin.pojo.vo.ActivityVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.DashboardStatisticsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserGrowthVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.CategoryDistributionVO;

import java.util.List;

/**
 * 仪表盘服务接口
 */
public interface DashboardService {
    
    /**
     * 获取仪表盘统计数据
     *
     * @return 统计数据
     */
    DashboardStatisticsVO getStatistics();
    
    /**
     * 获取用户增长趋势数据
     *
     * @param period 时间周期（week/month/year）
     * @return 用户增长趋势数据
     */
    List<UserGrowthVO> getUserGrowth(String period);
    
    /**
     * 获取技能分类分布数据
     *
     * @return 技能分类分布数据
     */
    List<CategoryDistributionVO> getCategoryDistribution();
    
    /**
     * 获取最近活动列表
     * 
     * @param limit 限制返回的记录数，默认10条
     * @return 最近活动列表
     */
    List<ActivityVO> getRecentActivities(int limit);
} 