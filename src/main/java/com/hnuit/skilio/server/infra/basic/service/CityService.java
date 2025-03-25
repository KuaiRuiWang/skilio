package com.hnuit.skilio.server.infra.basic.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.hnuit.skilio.server.infra.basic.entity.City;

import java.util.List;

/**
 * 城市服务接口
 */
public interface CityService extends IService<City> {
    
    /**
     * 根据省份id查询城市列表
     * @param provinceId 省份id
     * @return 城市列表
     */
    List<City> listByProvinceId(Integer provinceId);
} 