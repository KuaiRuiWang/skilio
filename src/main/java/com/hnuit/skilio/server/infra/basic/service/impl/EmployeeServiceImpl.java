package com.hnuit.skilio.server.infra.basic.service.impl;

import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.infra.basic.mapper.EmployeeMapper;
import com.hnuit.skilio.server.infra.basic.service.EmployeeService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 员工信息表，存储账号、权限及基础信息 服务实现类
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
@Service
public class EmployeeServiceImpl extends ServiceImpl<EmployeeMapper, Employee> implements EmployeeService {

}
