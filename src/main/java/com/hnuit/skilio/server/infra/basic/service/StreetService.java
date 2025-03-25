package com.hnuit.skilio.server.infra.basic.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.hnuit.skilio.server.infra.basic.entity.Street;

import java.util.List;

/**
 * 街道服务接口
 */
public interface StreetService extends IService<Street> {
    
    /**
     * 根据区域id查询街道列表
     * @param areaId 区域id
     * @return 街道列表
     */
    List<Street> listByAreaId(Integer areaId);
} 