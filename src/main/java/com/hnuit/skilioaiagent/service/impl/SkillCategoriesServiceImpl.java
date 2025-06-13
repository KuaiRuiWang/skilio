package com.hnuit.YOUR_JWT_SECRETaiagent.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;

import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.SkillCategories;
import com.hnuit.YOUR_JWT_SECRETaiagent.mapper.SkillCategoriesMapper;
import com.hnuit.YOUR_JWT_SECRETaiagent.service.ISkillCategoriesService;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 支持多级分类的技能分类表 服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Service
public class SkillCategoriesServiceImpl extends ServiceImpl<SkillCategoriesMapper, SkillCategories> implements ISkillCategoriesService {

}
