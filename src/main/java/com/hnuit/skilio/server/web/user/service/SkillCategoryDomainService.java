package com.hnuit.skilio.server.web.user.service;

import com.hnuit.skilio.server.web.user.pojo.vo.SkillCategoryVO;

import java.util.List;

/**
 * 技能分类领域服务接口
 */
public interface SkillCategoryDomainService {

    /**
     * 获取所有可用的技能分类
     *
     * @return 技能分类VO列表
     */
    List<SkillCategoryVO> listCategories();
}