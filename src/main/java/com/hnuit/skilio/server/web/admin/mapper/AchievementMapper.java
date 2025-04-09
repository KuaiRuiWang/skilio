package com.hnuit.skilio.server.web.admin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.server.web.admin.pojo.entity.Achievement;
import com.hnuit.skilio.server.web.admin.pojo.vo.AchievementVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/**
 * 成就Mapper接口
 */
@Mapper
public interface AchievementMapper extends BaseMapper<Achievement> {
    
    /**
     * 分页查询成就列表，包含完成人数
     * 
     * @param page 分页参数
     * @param keyword 关键字
     * @param status 状态
     * @param sort 排序方式
     * @return 分页结果
     */
    IPage<AchievementVO> queryAchievementsWithCompletions(
            Page<AchievementVO> page,
            @Param("keyword") String keyword,
            @Param("status") Integer status,
            @Param("sort") String sort);
            
    /**
     * 查询指定成就的完成人数
     *
     * @param achievementId 成就ID
     * @return 完成人数
     */
    Integer selectAchievementCompletions(@Param("achievementId") Long achievementId);
} 