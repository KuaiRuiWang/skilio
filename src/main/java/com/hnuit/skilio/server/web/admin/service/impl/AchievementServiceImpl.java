package com.hnuit.skilio.server.web.admin.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.web.admin.mapper.AchievementMapper;
import com.hnuit.skilio.server.web.admin.pojo.dto.AchievementDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.AchievementQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.entity.Achievement;
import com.hnuit.skilio.server.web.admin.pojo.vo.AchievementVO;
import com.hnuit.skilio.server.web.admin.service.AchievementService;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 成就服务实现类
 */
@Service
public class AchievementServiceImpl extends ServiceImpl<AchievementMapper, Achievement> implements AchievementService {

    /**
     * 分页查询成就
     * @param queryDTO 查询参数
     * @return 分页结果
     * @param queryDTO 查询参数
     * @return
     */
    @Override
    public IPage<AchievementVO> pageAchievements(AchievementQueryDTO queryDTO) {
        // 创建分页对象
        Page<AchievementVO> page = new Page<>(queryDTO.getPage(), queryDTO.getPageSize());
        
        // 调用mapper进行分页查询
        return baseMapper.queryAchievementsWithCompletions(
                page, 
                queryDTO.getKeyword(), 
                queryDTO.getStatus(), 
                queryDTO.getSort());
    }

    /**
     * 根据ID获取成就
     * @param id 成就ID
     * @return 成就信息
     */
    @Override
    public AchievementVO getAchievementById(Long id) {
        // 获取成就基础信息
        Achievement achievement = getById(id);
        if (achievement == null) {
            return null;
        }
        
        // 转换成VO对象
        AchievementVO vo = new AchievementVO();
        BeanUtils.copyProperties(achievement, vo);
        
        // 查询完成人数
        Integer completions = baseMapper.selectAchievementCompletions(id);
        vo.setCompletions(completions != null ? completions : 0);
        
        return vo;
    }

    /**
     * 新增成就
     * @param achievementDTO 成就DTO
     * @return 是否成功
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public boolean addAchievement(AchievementDTO achievementDTO) {
        // 创建实体对象
        Achievement achievement = new Achievement();
        BeanUtils.copyProperties(achievementDTO, achievement);
        // 使用雪花算法生成ID
        achievement.setId(com.baomidou.mybatisplus.core.toolkit.IdWorker.getId());
        // 保存到数据库
        return save(achievement);
    }

    /**
     * 更新成就
     * @param achievementDTO 成就DTO
     * @return 是否成功
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public boolean updateAchievement(AchievementDTO achievementDTO) {
        // 检查成就是否存在
        if (achievementDTO.getId() == null || !getBaseMapper().exists(
                new LambdaQueryWrapper<Achievement>().eq(Achievement::getId, achievementDTO.getId()))) {
            return false;
        }
        
        // 创建实体对象并复制属性
        Achievement achievement = new Achievement();
        BeanUtils.copyProperties(achievementDTO, achievement);
        
        // 更新数据库
        return updateById(achievement);
    }

    /**
     * 删除成就
     * @param id 成就ID
     * @return 是否成功
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public boolean deleteAchievement(Long id) {
        // 删除前可以检查是否有关联的用户成就记录
        // TODO: 实现关联检查，如有必要
        
        // 直接物理删除
        return removeById(id);
    }
} 