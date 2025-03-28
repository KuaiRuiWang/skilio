package com.hnuit.skilio.server.web.wxUser.service.impl;

import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.server.infra.basic.entity.DetailedUser;
import com.hnuit.skilio.server.infra.basic.service.IDetailedUserService;
import com.hnuit.skilio.server.web.wxUser.service.DetailedUserDomainService;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;

@Service
public class DetailedUserDomainServiceImpl implements DetailedUserDomainService {

    @Resource
    private IDetailedUserService detailedUserService;
    @Override
    public DetailedUser getDetailedUser() {
        Long userId = BaseContext.getCurrentId();

        return null;
    }
}
