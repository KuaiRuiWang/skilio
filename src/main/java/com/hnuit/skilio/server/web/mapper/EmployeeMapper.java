package com.hnuit.skilio.server.web.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hnuit.skilio.pojo.entity.Employee;
import org.apache.ibatis.annotations.Mapper;

/**
 * 员工Mapper接口，用于操作员工表
 */
@Mapper
public interface EmployeeMapper extends BaseMapper<Employee> {
}