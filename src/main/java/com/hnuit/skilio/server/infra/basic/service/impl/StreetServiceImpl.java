package com.hnuit.skilio.server.infra.basic.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.infra.basic.entity.Street;
import com.hnuit.skilio.server.infra.basic.mapper.StreetMapper;
import com.hnuit.skilio.server.infra.basic.service.StreetService;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 街道服务实现类
 */
@Service
public class StreetServiceImpl extends ServiceImpl<StreetMapper, Street> implements StreetService {
    
    /**
     * 根据区域id查询街道列表
     * @param areaId 区域id
     * @return 街道列表
     */
    @Override
    public List<Street> listByAreaId(Integer areaId) {
        return lambdaQuery().eq(Street::getPid, areaId).list();
    }
} 