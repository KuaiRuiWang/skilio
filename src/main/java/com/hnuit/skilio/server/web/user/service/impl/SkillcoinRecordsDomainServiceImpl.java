package com.hnuit.skilio.server.web.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.toolkit.CollectionUtils;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinBalances;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinRecords;
import com.hnuit.skilio.server.infra.basic.service.ISkillcoinBalancesService;
import com.hnuit.skilio.server.infra.basic.service.ISkillcoinRecordsService;
import com.hnuit.skilio.server.web.user.pojo.vo.CoinRecordsVO;
import com.hnuit.skilio.server.web.user.service.SkillcoinRecordsDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service("webskillcoinRecordsDomainService")
@Slf4j
public class SkillcoinRecordsDomainServiceImpl implements SkillcoinRecordsDomainService {

    @Resource
    private ISkillcoinRecordsService iSkillcoinRecordsService;

    @Resource
    private ISkillcoinBalancesService iSkillcoinBalancesService;

    /**
     * 获取用户技能币记录
     * 
     * @return
     */
    @Override
    public List<CoinRecordsVO> getCoinRecordsByUserId() {
        // 1. 获取当前登录用户ID
        Long userId = BaseContext.getCurrentId();
        log.info("获取用户 {} 的技能币记录", userId);

        // 2. 先查询用户的技能币账户
        LambdaQueryWrapper<SkillcoinBalances> balanceQueryWrapper = new LambdaQueryWrapper<>();
        balanceQueryWrapper.eq(SkillcoinBalances::getUserId, userId);
        SkillcoinBalances balanceAccount = iSkillcoinBalancesService.getOne(balanceQueryWrapper);

        if (balanceAccount == null) {
            log.warn("用户 {} 没有技能币账户，返回空记录列表", userId);
            return Collections.emptyList();
        }

        // 3. 使用账户ID查询技能币记录
        List<SkillcoinRecords> coinRecords = iSkillcoinRecordsService.lambdaQuery()
                .eq(SkillcoinRecords::getAccountId, balanceAccount.getId())
                .orderByDesc(SkillcoinRecords::getTransactionTime)
                .list();

        // 4. 转换为VO对象
        if (CollectionUtils.isEmpty(coinRecords)) {
            log.info("用户 {} 暂无技能币记录，返回空列表", userId);
            return Collections.emptyList();
        }

        // 使用 Stream API 遍历 coinRecords 并转换为 CoinRecordsVO 列表
        List<CoinRecordsVO> result = coinRecords.stream().map(record -> {
            CoinRecordsVO coinRecordsVO = new CoinRecordsVO();
            BeanUtils.copyProperties(record, coinRecordsVO);
            return coinRecordsVO;
        }).collect(Collectors.toList());

        log.info("用户 {} 共找到 {} 条技能币记录", userId, result.size());
        return result;
    }
}
