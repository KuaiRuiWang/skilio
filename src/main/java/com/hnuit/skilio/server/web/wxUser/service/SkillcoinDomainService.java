package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.server.infra.basic.entity.SkillcoinRecords;

import java.math.BigDecimal;
import java.util.List;

/**
 * <p>
 * 技能币领域服务接口
 * </p>
 *
 * @author Gemini
 * @since 2024-05-19
 */
public interface SkillcoinDomainService {

    /**
     * 获取当前用户的技能币交易记录
     * @return 交易记录列表
     */
    List<SkillcoinRecords> getCurrentUserSkillcoinRecords();

    /**
     * 获取当前用户的技能币余额
     * @return 技能币余额
     */
    BigDecimal getCurrentUserSkillcoinBalance();

} 