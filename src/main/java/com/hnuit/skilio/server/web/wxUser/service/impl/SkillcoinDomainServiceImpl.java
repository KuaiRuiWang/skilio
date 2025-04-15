package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinBalances;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinRecords;
import com.hnuit.skilio.server.infra.basic.service.ISkillcoinBalancesService;
import com.hnuit.skilio.server.infra.basic.service.ISkillcoinRecordsService;
import com.hnuit.skilio.server.web.wxUser.service.SkillcoinDomainService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;

/**
 * <p>
 * 技能币领域服务实现类
 * </p>
 *
 * @author Gemini
 * @since 2024-05-19
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class SkillcoinDomainServiceImpl implements SkillcoinDomainService {

    private final ISkillcoinBalancesService skillcoinBalancesService;
    private final ISkillcoinRecordsService skillcoinRecordsService;

    /**
     * 获取当前用户的技能币交易记录
     *
     * @return 交易记录列表
     */
    @Override
    public List<SkillcoinRecords> getCurrentUserSkillcoinRecords() {
        Long userId = BaseContext.getCurrentId();
        log.info("获取用户 {} 的技能币交易记录", userId);

        // 1. 查询用户的技能币账户
        LambdaQueryWrapper<SkillcoinBalances> balanceQueryWrapper = new LambdaQueryWrapper<>();
        balanceQueryWrapper.eq(SkillcoinBalances::getUserId, userId);
        SkillcoinBalances balanceAccount = skillcoinBalancesService.getOne(balanceQueryWrapper);

        if (balanceAccount == null) {
            log.warn("用户 {} 没有技能币账户", userId);
            // 或者可以抛出异常，或者返回空列表，取决于业务需求
            // throw new BusinessException("用户技能币账户不存在");
            return Collections.emptyList(); // 返回空列表表示没有记录
        }

        // 2. 查询该账户的所有交易记录，按时间倒序排列
        LambdaQueryWrapper<SkillcoinRecords> recordsQueryWrapper = new LambdaQueryWrapper<>();
        recordsQueryWrapper.eq(SkillcoinRecords::getAccountId, balanceAccount.getId());
        recordsQueryWrapper.orderByDesc(SkillcoinRecords::getTransactionTime);

        List<SkillcoinRecords> records = skillcoinRecordsService.list(recordsQueryWrapper);

        log.info("用户 {} 共找到 {} 条技能币交易记录", userId, records.size());
        return records;
    }

    /**
     * 获取当前用户的技能币余额
     *
     * @return 技能币余额
     */
    @Override
    public BigDecimal getCurrentUserSkillcoinBalance() {
        Long userId = BaseContext.getCurrentId();
        log.info("获取用户 {} 的技能币余额", userId);

        LambdaQueryWrapper<SkillcoinBalances> balanceQueryWrapper = new LambdaQueryWrapper<>();
        balanceQueryWrapper.eq(SkillcoinBalances::getUserId, userId);
        SkillcoinBalances balanceAccount = skillcoinBalancesService.getOne(balanceQueryWrapper);

        if (balanceAccount == null) {
            log.warn("用户 {} 没有技能币账户，余额视为0", userId);
            return BigDecimal.ZERO;
        }

        BigDecimal balance = balanceAccount.getSkillcoinBalance();
        log.info("用户 {} 的技能币余额为: {}", userId, balance);
        return balance;
    }
} 