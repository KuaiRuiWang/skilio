package com.hnuit.skilio.server.infra.basic.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hnuit.skilio.server.infra.basic.entity.UserBehaviorLog;
import org.apache.ibatis.annotations.Mapper;

/**
 * <p>
 * 用户行为日志Mapper
 * </p>
 *
 * @author author
 * @since 2025-04-06
 */
@Mapper
public interface UserBehaviorLogMapper extends BaseMapper<UserBehaviorLog> {
} 