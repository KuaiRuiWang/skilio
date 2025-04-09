package com.hnuit.skilio.server.web.admin.service;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.service.IService;
import com.hnuit.skilio.server.web.admin.pojo.dto.AchievementDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.AchievementQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.entity.Achievement;
import com.hnuit.skilio.server.web.admin.pojo.vo.AchievementVO;

/**
 * 成就服务接口
 */
public interface AchievementService extends IService<Achievement> {
    
    /**
     * 分页查询成就列表
     * 
     * @param queryDTO 查询参数
     * @return 分页结果
     */
    IPage<AchievementVO> pageAchievements(AchievementQueryDTO queryDTO);
    
    /**
     * 根据ID获取成就
     * 
     * @param id 成就ID
     * @return 成就信息
     */
    AchievementVO getAchievementById(Long id);
    
    /**
     * 新增成就
     * 
     * @param achievementDTO 成就信息
     * @return 成功返回true
     */
    boolean addAchievement(AchievementDTO achievementDTO);
    
    /**
     * 更新成就
     * 
     * @param achievementDTO 成就信息
     * @return 成功返回true
     */
    boolean updateAchievement(AchievementDTO achievementDTO);
    
    /**
     * 删除成就
     * 
     * @param id 成就ID
     * @return 成功返回true
     */
    boolean deleteAchievement(Long id);
} 