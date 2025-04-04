package com.hnuit.skilio.server.infra.basic.service.impl;

import com.hnuit.skilio.server.infra.basic.entity.SkillCategories;
import com.hnuit.skilio.server.infra.basic.mapper.SkillCategoriesMapper;
import com.hnuit.skilio.server.infra.basic.service.ISkillCategoriesService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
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
