package com.hnuit.skilio.server.infra.basic.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.infra.basic.entity.City;
import com.hnuit.skilio.server.infra.basic.mapper.CityMapper;
import com.hnuit.skilio.server.infra.basic.service.CityService;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 城市服务实现类
 */
@Service
public class CityServiceImpl extends ServiceImpl<CityMapper, City> implements CityService {
    
    /**
     * 根据省份id查询城市列表
     * @param provinceId 省份id
     * @return 城市列表
     */
    @Override
    public List<City> listByProvinceId(Integer provinceId) {
        return lambdaQuery().eq(City::getPid, provinceId).list();
    }
} 