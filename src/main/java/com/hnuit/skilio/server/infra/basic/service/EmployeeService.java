package com.hnuit.skilio.server.infra.basic.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.hnuit.skilio.pojo.dto.EmployeeSignInDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignUpDTO;
import com.hnuit.skilio.server.infra.basic.entity.Employee;

/**
 * 员工服务接口，提供员工相关的业务逻辑操作
 */
public interface EmployeeService extends IService<Employee> {

}