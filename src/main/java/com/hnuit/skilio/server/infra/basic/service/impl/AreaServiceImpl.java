package com.hnuit.skilio.server.infra.basic.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.infra.basic.entity.Area;
import com.hnuit.skilio.server.infra.basic.mapper.AreaMapper;
import com.hnuit.skilio.server.infra.basic.service.AreaService;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 区域服务实现类
 */
@Service
public class AreaServiceImpl extends ServiceImpl<AreaMapper, Area> implements AreaService {
    
    /**
     * 根据城市id查询区域列表
     * @param cityId 城市id
     * @return 区域列表
     */
    @Override
    public List<Area> listByCityId(Integer cityId) {
        return lambdaQuery().eq(Area::getPid, cityId).list();
    }
} 