package com.hnuit.skilio.server.infra.basic.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hnuit.skilio.server.infra.basic.entity.Province;
import org.apache.ibatis.annotations.Mapper;

/**
 * 省份Mapper接口
 */
@Mapper
public interface ProvinceMapper extends BaseMapper<Province> {
} 