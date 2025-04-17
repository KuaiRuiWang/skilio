package com.hnuit.skilio.server.web.admin.service.impl;

import com.hnuit.skilio.server.web.admin.mapper.DashboardMapper;
import com.hnuit.skilio.server.web.admin.pojo.vo.ActivityVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.DashboardStatisticsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserGrowthVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.CategoryDistributionVO;
import com.hnuit.skilio.server.web.admin.service.DashboardService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

/**
 * 仪表盘服务实现类
 */
@Service
@Slf4j
public class DashboardServiceImpl implements DashboardService {

    @Resource
    private DashboardMapper dashboardMapper;

    /**
     * 获取仪表盘统计数据
     *
     * @return 统计数据
     */
    @Override
    public DashboardStatisticsVO getStatistics() {
        log.info("获取仪表盘统计数据");
        try {
            return dashboardMapper.getStatistics();
        } catch (Exception e) {
            log.error("获取仪表盘统计数据异常: ", e);
            return new DashboardStatisticsVO();
        }
    }

    /**
     * 获取用户增长趋势数据
     *
     * @param period 时间周期（week/month/year）
     * @return 用户增长趋势数据
     */
    @Override
    public List<UserGrowthVO> getUserGrowth(String period) {
        log.info("获取用户增长趋势数据, 时间周期: {}", period);
        
        try {
            switch (period) {
                case "week":
                    return dashboardMapper.getUserGrowthByWeek();
                case "month":
                    return dashboardMapper.getUserGrowthByMonth();
                case "year":
                    return dashboardMapper.getUserGrowthByYear();
                default:
                    log.warn("无效的时间周期: {}, 使用默认值'month'", period);
                    return dashboardMapper.getUserGrowthByMonth();
            }
        } catch (Exception e) {
            log.error("获取用户增长趋势数据异常: ", e);
            // 返回空数据
            return generateEmptyUserGrowthData(period);
        }
    }

    /**
     * 获取技能分类分布数据
     *
     * @return 技能分类分布数据
     */
    @Override
    public List<CategoryDistributionVO> getCategoryDistribution() {
        log.info("获取技能分类分布数据");
        try {
            return dashboardMapper.getCategoryDistribution();
        } catch (Exception e) {
            log.error("获取技能分类分布数据异常: ", e);
            return new ArrayList<>();
        }
    }
    
    /**
     * 获取最近活动列表
     * 
     * @param limit 限制返回的记录数，默认10条
     * @return 最近活动列表
     */
    @Override
    public List<ActivityVO> getRecentActivities(int limit) {
        log.info("获取最近活动列表, 限制数量: {}", limit);
        try {
            if (limit <= 0) {
                limit = 10; // 默认10条
            }
            return dashboardMapper.getRecentActivities(limit);
        } catch (Exception e) {
            log.error("获取最近活动列表异常: ", e);
            return new ArrayList<>();
        }
    }
    
    /**
     * 生成空的用户增长数据（用于异常情况下返回）
     * 
     * @param period 时间周期
     * @return 空的用户增长数据
     */
    private List<UserGrowthVO> generateEmptyUserGrowthData(String period) {
        List<UserGrowthVO> result = new ArrayList<>();
        LocalDate now = LocalDate.now();
        DateTimeFormatter formatter;
        
        switch (period) {
            case "week":
                // 最近7天
                formatter = DateTimeFormatter.ofPattern("MM-dd");
                for (int i = 6; i >= 0; i--) {
                    UserGrowthVO vo = new UserGrowthVO();
                    vo.setDateLabel(now.minusDays(i).format(formatter));
                    vo.setUserCount(0L);
                    result.add(vo);
                }
                break;
                
            case "year":
                // 最近12个月
                formatter = DateTimeFormatter.ofPattern("yyyy-MM");
                for (int i = 11; i >= 0; i--) {
                    UserGrowthVO vo = new UserGrowthVO();
                    vo.setDateLabel(now.minusMonths(i).format(formatter));
                    vo.setUserCount(0L);
                    result.add(vo);
                }
                break;
                
            case "month":
            default:
                // 最近30天
                formatter = DateTimeFormatter.ofPattern("MM-dd");
                for (int i = 29; i >= 0; i--) {
                    UserGrowthVO vo = new UserGrowthVO();
                    vo.setDateLabel(now.minusDays(i).format(formatter));
                    vo.setUserCount(0L);
                    result.add(vo);
                }
                break;
        }
        
        return result;
    }
} 