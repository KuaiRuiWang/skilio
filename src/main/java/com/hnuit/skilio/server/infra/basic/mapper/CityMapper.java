package com.hnuit.skilio.server.infra.basic.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hnuit.skilio.server.infra.basic.entity.City;
import org.apache.ibatis.annotations.Mapper;

/**
 * 城市Mapper接口
 */
@Mapper
public interface CityMapper extends BaseMapper<City> {
} 