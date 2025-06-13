package com.hnuit.YOUR_JWT_SECRETaiagent.repository;

import com.baomidou.mybatisplus.extension.repository.CrudRepository;
import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.SkillCategories;
import com.hnuit.YOUR_JWT_SECRETaiagent.mapper.SkillCategoriesMapper;
import org.springframework.stereotype.Component;

@Component
public class SkillCategoriesRepository extends CrudRepository<SkillCategoriesMapper, SkillCategories> {
} 