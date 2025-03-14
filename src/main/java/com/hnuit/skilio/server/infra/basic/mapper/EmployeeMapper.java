package com.hnuit.skilio.server.infra.basic.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import org.apache.ibatis.annotations.Mapper;

/**
 * 员工Mapper接口，用于操作员工表
 */
@Mapper
public interface EmployeeMapper extends BaseMapper<Employee> {
}