package com.hnuit.skilio.server.infra.basic.service.impl;

import com.hnuit.skilio.server.infra.basic.entity.VerificationCodes;
import com.hnuit.skilio.server.infra.basic.mapper.VerificationCodesMapper;
import com.hnuit.skilio.server.infra.basic.service.IVerificationCodesService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 验证码表（支持双通道验证） 服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Service
public class VerificationCodesServiceImpl extends ServiceImpl<VerificationCodesMapper, VerificationCodes> implements IVerificationCodesService {

}
