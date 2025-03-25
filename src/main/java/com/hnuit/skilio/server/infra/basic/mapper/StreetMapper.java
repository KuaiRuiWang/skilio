package com.hnuit.skilio.server.infra.basic.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hnuit.skilio.server.infra.basic.entity.Street;
import org.apache.ibatis.annotations.Mapper;

/**
 * 街道Mapper接口
 */
@Mapper
public interface StreetMapper extends BaseMapper<Street> {
} 