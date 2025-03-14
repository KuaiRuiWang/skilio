package com.hnuit.skilio.server.web.admin.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.common.enumeration.EmployeeStatus;
import com.hnuit.skilio.common.enumeration.PermissionLevelEnum;
import com.hnuit.skilio.common.exception.EmployeeException;
import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.pojo.dto.EmployeeSignInDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignUpDTO;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.infra.basic.mapper.EmployeeMapper;
import com.hnuit.skilio.server.infra.basic.service.EmployeeService;
import com.hnuit.skilio.server.web.admin.service.EmployeeDomainService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;

/**
 * 员工服务实现类，实现员工相关的业务逻辑
 */
@Service("employeeDomainService")
public class EmployeeDomainServiceImpl implements EmployeeDomainService {

    @Resource
    private EmployeeService employeeService;
    @Value("${skilio.passwordEncryption.encryptionKey}")
    private String encryptionKey;
    @Override
    public void signUp(EmployeeSignUpDTO employeeSignUpDTO) {
        if(employeeSignUpDTO.getUsername().isEmpty() || employeeSignUpDTO.getPassword().isEmpty()){
            throw new EmployeeException("用户名或者密码不能为空");
        }
        if(employeeSignUpDTO.getName().isEmpty()){
            throw new EmployeeException("用户名称不能为空");
        }
        // 检查用户名是否已存在
        String username = employeeSignUpDTO.getUsername();
        Employee existingEmployee = employeeService.lambdaQuery().eq(Employee::getUsername, username).one();
        if (existingEmployee != null) {
            throw new EmployeeException("用户已存在");
        }
        // 创建新的Employee对象并拷贝属性
        Employee employee = new Employee(); // 初始化目标对象
        BeanUtils.copyProperties(employeeSignUpDTO, employee);

        employee.setStatus(EmployeeStatus.ENABLED.getValue());
        employee.setPermissionLevel(PermissionLevelEnum.USER.getLevel());
        if(employeeSignUpDTO.getSex().isEmpty())employee.setSex("未知");
        // 密码加密处理（核心新增部分）
        String encryptedPwd = PasswordEncryption.encrypt(employee.getPassword(), encryptionKey);
        employee.setPassword(encryptedPwd);
        employeeService.save(employee);
    }

    @Override
    public Employee signIn(EmployeeSignInDTO employeeSignInDTO) {
        if (!employeeSignInDTO.getUsername().isEmpty()){
            Employee employee = employeeService.lambdaQuery().eq(Employee::getUsername, employeeSignInDTO.getUsername()).one();
            checkPassword(employeeSignInDTO.getPassword(),employee);
            return employee;
        }else if(!employeeSignInDTO.getPhone().isEmpty()){
            Employee employee = employeeService.lambdaQuery().eq(Employee::getPhone, employeeSignInDTO.getPhone()).one();
            checkPassword(employeeSignInDTO.getPassword(),employee);
            return employee;
        }else if(!employeeSignInDTO.getEmail().isEmpty()){
            Employee employee = employeeService.lambdaQuery().eq(Employee::getEmail, employeeSignInDTO.getEmail()).one();
            checkPassword(employeeSignInDTO.getPassword(),employee);
            return employee;
        }
        return null;
    }

    private void checkPassword(String employeeSignInDtoPassword,Employee employee) {
        String employeePassword = employee.getPassword();
        String decrypt = PasswordEncryption.decrypt(employeePassword, encryptionKey);
        if (!employeeSignInDtoPassword.equals(decrypt)){
            throw new EmployeeException("密码错误");
        }
        if (employee.getStatus() == EmployeeStatus.DISABLED.getValue()){
            throw new EmployeeException("该用户已被禁用");
        }
    }
}