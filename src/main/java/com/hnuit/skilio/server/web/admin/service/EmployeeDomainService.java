package com.hnuit.skilio.server.web.admin.service;


import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.pojo.dto.EmployeeSignInDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignUpDTO;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.web.admin.pojo.dto.EmployeeDTO;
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


    /**
     * 启用/禁用员工账号
     * @param status
     * @param id
     * @return
     */
    void startOrStop(Integer status, Long id);

    /**
     * 根据ID查询员工
     * @param id
     * @return
     */
    Employee getById(Long id);

    /**
     * 编辑员工信息
     * @param employeeDTO
     */
    void update(EmployeeDTO employeeDTO);

    /**
     * 新增员工
     * @param employeeDTO
     */
    void save(EmployeeDTO employeeDTO);
    
    /**
     * 删除员工
     * @param id
     */
    void delete(Long id);
    
    /**
     * 重置员工密码
     * @param id
     * @param newPassword
     */
    void resetPassword(Long id, String newPassword);

    /**
     * 检查操作权限
     * @param operatorId 操作者ID
     * @param targetId 目标员工ID
     * @return 是否有权限操作
     */
    boolean checkPermission(Long operatorId, Long targetId);
    
    /**
     * 获取当前操作员的权限级别
     * @param operatorId 操作者ID
     * @return 权限级别
     */
    Integer getPermissionLevel(Long operatorId);
}