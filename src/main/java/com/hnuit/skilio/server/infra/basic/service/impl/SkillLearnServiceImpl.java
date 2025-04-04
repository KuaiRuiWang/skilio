package com.hnuit.skilio.server.infra.basic.service.impl;

import com.hnuit.skilio.server.infra.basic.entity.SkillLearn;
import com.hnuit.skilio.server.infra.basic.mapper.SkillLearnMapper;
import com.hnuit.skilio.server.infra.basic.service.ISkillLearnService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 记录用户学习需求，用于匹配教学服务和展示热门内容 服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Service
public class SkillLearnServiceImpl extends ServiceImpl<SkillLearnMapper, SkillLearn> implements ISkillLearnService {

}
