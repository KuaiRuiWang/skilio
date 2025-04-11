package com.hnuit.skilio.server.infra.basic.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.infra.basic.entity.UserBehaviorLog;
import com.hnuit.skilio.server.infra.basic.mapper.UserBehaviorLogMapper;
import com.hnuit.skilio.server.infra.basic.service.IUserBehaviorLogService;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 用户行为日志服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Service
public class UserBehaviorLogServiceImpl extends ServiceImpl<UserBehaviorLogMapper, UserBehaviorLog> implements IUserBehaviorLogService {
} 