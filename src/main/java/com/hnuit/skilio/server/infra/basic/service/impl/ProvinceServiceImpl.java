package com.hnuit.skilio.server.infra.basic.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.infra.basic.entity.Province;
import com.hnuit.skilio.server.infra.basic.mapper.ProvinceMapper;
import com.hnuit.skilio.server.infra.basic.service.ProvinceService;
import org.springframework.stereotype.Service;

/**
 * 省份服务实现类
 */
@Service
public class ProvinceServiceImpl extends ServiceImpl<ProvinceMapper, Province> implements ProvinceService {
} 