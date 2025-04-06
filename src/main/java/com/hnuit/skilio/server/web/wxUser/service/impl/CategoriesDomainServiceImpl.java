package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.hnuit.skilio.server.infra.basic.entity.SkillCategories;
import com.hnuit.skilio.server.infra.basic.service.ISkillCategoriesService;
import com.hnuit.skilio.server.web.wxUser.service.CategoriesDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.List;

@Service("wxCategoriesDomainServiceImpl")
@Slf4j
public class CategoriesDomainServiceImpl implements CategoriesDomainService {

    @Resource
    private ISkillCategoriesService skillCategoriesService;

    public List<SkillCategories> getSkillCategoriesList(){
        return skillCategoriesService.list();
    }
}
