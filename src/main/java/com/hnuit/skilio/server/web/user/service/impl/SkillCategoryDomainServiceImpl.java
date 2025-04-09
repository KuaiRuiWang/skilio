package com.hnuit.skilio.server.web.user.service.impl;

import com.hnuit.skilio.server.infra.basic.entity.SkillCategories;
import com.hnuit.skilio.server.infra.basic.service.ISkillCategoriesService;
import com.hnuit.skilio.server.web.user.pojo.vo.SkillCategoryVO;
import com.hnuit.skilio.server.web.user.service.SkillCategoryDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 技能分类领域服务实现类
 */
@Slf4j
@Service("webSkillCategoryDomainServiceImpl")
public class SkillCategoryDomainServiceImpl implements SkillCategoryDomainService {

    @Resource
    private ISkillCategoriesService skillCategoriesService;

    public List<SkillCategoryVO> listCategories() {
        // 获取所有分类
        List<SkillCategories> categories = skillCategoriesService.list();

        // 转换为VO并过滤出启用的分类
        return categories.stream()
                .filter(SkillCategories::getStatus)
                .map(category -> {
                    SkillCategoryVO vo = new SkillCategoryVO();
                    BeanUtils.copyProperties(category, vo);
                    return vo;
                })
                .collect(Collectors.toList());
    }
}