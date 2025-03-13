package com.hnuit.skilio.server.web.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.hnuit.skilio.pojo.dto.EmployeeSignInDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignUpDTO;
import com.hnuit.skilio.pojo.entity.Employee;

/**
 * 员工服务接口，提供员工相关的业务逻辑操作
 */
public interface EmployeeService extends IService<Employee> {
    void signUp(EmployeeSignUpDTO employeeSignUpDTO);

    Employee signIn(EmployeeSignInDTO employeeSignInDTO);
}