package com.hnuit.skilio.server.web.admin.mapper;

import com.hnuit.skilio.server.web.admin.pojo.vo.ActivityVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.DashboardStatisticsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserGrowthVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.CategoryDistributionVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 仪表盘数据Mapper
 */
@Mapper
public interface DashboardMapper {

    /**
     * 获取仪表盘统计数据
     *
     * @return 统计数据
     */
    DashboardStatisticsVO getStatistics();

    /**
     * 按周获取用户增长趋势
     *
     * @return 用户增长趋势数据（按周）
     */
    List<UserGrowthVO> getUserGrowthByWeek();

    /**
     * 按月获取用户增长趋势
     *
     * @return 用户增长趋势数据（按月）
     */
    List<UserGrowthVO> getUserGrowthByMonth();

    /**
     * 按年获取用户增长趋势
     *
     * @return 用户增长趋势数据（按年）
     */
    List<UserGrowthVO> getUserGrowthByYear();

    /**
     * 获取技能分类分布数据
     *
     * @return 技能分类分布数据
     */
    List<CategoryDistributionVO> getCategoryDistribution();
    
    /**
     * 获取最近活动列表
     * 
     * @param limit 限制返回的记录数
     * @return 最近活动列表
     */
    List<ActivityVO> getRecentActivities(@Param("limit") int limit);
} 