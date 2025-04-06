package com.hnuit.skilio.server.infra.basic.mapper;

import com.github.pagehelper.Page;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hnuit.skilio.server.web.admin.pojo.dto.EmployeePageQueryDTO;

/**
 * <p>
 * 员工信息表，存储账号、权限及基础信息 Mapper 接口
 * </p>
 *
 * @author author
 * @since 2025-04-04
 */
public interface EmployeeMapper extends BaseMapper<Employee> {

}
