package com.hnuit.skilio.server.web.user.service;

import com.hnuit.skilio.server.web.user.pojo.vo.CoinRecordsVO;

import java.util.List;

public interface SkillcoinRecordsDomainService {

    /**
     * 根据用户id查询技能币记录
     * @return
     */
    List<CoinRecordsVO> getCoinRecordsByUserId();

}
