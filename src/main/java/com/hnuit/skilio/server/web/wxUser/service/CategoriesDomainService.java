package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.server.infra.basic.entity.SkillCategories;

import java.util.List;

public interface CategoriesDomainService {
    List<SkillCategories> getSkillCategoriesList();
}
