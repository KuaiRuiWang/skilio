package com.hnuit.skilio.server.web.admin.service;


import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.pojo.dto.EmployeeSignInDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignUpDTO;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.web.admin.pojo.dto.EmployeePageQueryDTO;

/**
 * 员工服务接口，提供员工相关的业务逻辑操作
 */
public interface EmployeeDomainService {
    void signUp(EmployeeSignUpDTO employeeSignUpDTO);

    Employee signIn(EmployeeSignInDTO employeeSignInDTO);

    /**
     * 分页查询方法
     * @param employeePageQueryDTO
     * @return
     */
    PageResult pageQuery(EmployeePageQueryDTO employeePageQueryDTO);
}