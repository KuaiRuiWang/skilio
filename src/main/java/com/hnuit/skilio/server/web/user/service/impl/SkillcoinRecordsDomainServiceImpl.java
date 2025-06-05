package com.hnuit.skilio.server.web.user.service.impl;

import com.baomidou.mybatisplus.core.toolkit.CollectionUtils;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinRecords;
import com.hnuit.skilio.server.infra.basic.service.ISkillcoinRecordsService;
import com.hnuit.skilio.server.web.user.pojo.vo.CoinRecordsVO;
import com.hnuit.skilio.server.web.user.service.SkillcoinRecordsDomainService;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.List;
import java.util.stream.Collectors;


@Service("webskillcoinRecordsDomainService")
public class SkillcoinRecordsDomainServiceImpl implements SkillcoinRecordsDomainService {


    @Resource
    private ISkillcoinRecordsService iSkillcoinRecordsService;


    /**
     * 获取用户技能币记录
     * @return
     */
    @Override
    public List<CoinRecordsVO> getCoinRecordsByUserId() {
        // 1. 获取当前登录用户ID
        Long userId = BaseContext.getCurrentId();
        // 2. 查询用户技能币记录
        List<SkillcoinRecords> coinRecords = iSkillcoinRecordsService.lambdaQuery()
                .eq(SkillcoinRecords::getAccountId, userId)
                .list();
        // 3. 转换为VO对象
        if (CollectionUtils.isEmpty(coinRecords)) {
            throw new RuntimeException("用户没有技能币记录");
        }
        // 使用 Stream API 遍历 coinRecords 并转换为 CoinRecordsVO 列表
        return coinRecords.stream().map(record -> {
            CoinRecordsVO coinRecordsVO = new CoinRecordsVO();
            BeanUtils.copyProperties(record, coinRecordsVO);
            return coinRecordsVO;
        }).collect(Collectors.toList());
    }
}
