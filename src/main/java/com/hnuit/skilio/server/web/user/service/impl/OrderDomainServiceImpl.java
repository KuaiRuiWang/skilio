package com.hnuit.skilio.server.web.user.service.impl;

import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.server.infra.basic.entity.*;
import com.hnuit.skilio.server.infra.basic.service.*;
import com.hnuit.skilio.server.web.user.service.OrderDomainService;
import com.hnuit.skilio.server.web.wxUser.pojo.dto.OrderCreateDTO;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.OrderVO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service("OrderDomainService")
@Slf4j
@RequiredArgsConstructor
public class OrderDomainServiceImpl implements OrderDomainService {



}
