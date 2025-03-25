package com.hnuit.skilio.server.infra.basic.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.hnuit.skilio.server.infra.basic.entity.Area;

import java.util.List;

/**
 * 区域服务接口
 */
public interface AreaService extends IService<Area> {
    
    /**
     * 根据城市id查询区域列表
     * @param cityId 城市id
     * @return 区域列表
     */
    List<Area> listByCityId(Integer cityId);
} 