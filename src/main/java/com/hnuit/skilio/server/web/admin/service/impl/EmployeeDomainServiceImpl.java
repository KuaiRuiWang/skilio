package com.hnuit.skilio.server.web.admin.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.common.enumeration.EmployeeStatus;
import com.hnuit.skilio.common.enumeration.PermissionLevelEnum;
import com.hnuit.skilio.common.exception.EmployeeException;
import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.pojo.dto.EmployeeSignInDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignUpDTO;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.infra.basic.service.EmployeeService;
import com.hnuit.skilio.server.web.admin.pojo.dto.EmployeePageQueryDTO;
import com.hnuit.skilio.server.web.admin.service.EmployeeDomainService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import javax.annotation.Resource;
import java.util.List;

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

    /**
     * 分页查询 - 使用MyBatis-Plus实现
     * @param employeePageQueryDTO 查询条件DTO
     * @return 分页结果
     */
    @Override
    public PageResult pageQuery(EmployeePageQueryDTO employeePageQueryDTO) {
        // 构建分页对象
        Page<Employee> pageInfo = new Page<>(
            employeePageQueryDTO.getPage(), 
            employeePageQueryDTO.getPageSize()
        );
        
        // 构建查询条件
        LambdaQueryWrapper<Employee> queryWrapper = new LambdaQueryWrapper<>();
        
        // 添加姓名模糊查询条件
        if (StringUtils.hasText(employeePageQueryDTO.getName())) {
            queryWrapper.like(Employee::getName, employeePageQueryDTO.getName());
        }
        
        // 添加账号状态条件
        if (employeePageQueryDTO.getStatus() != null) {
            queryWrapper.eq(Employee::getStatus, employeePageQueryDTO.getStatus());
        }
        
        // 添加权限级别条件
        if (employeePageQueryDTO.getPermissionLevel() != null) {
            queryWrapper.eq(Employee::getPermissionLevel, employeePageQueryDTO.getPermissionLevel());
        }
        
        // 按创建时间降序排序
        queryWrapper.orderByDesc(Employee::getCreateTime);
        
        // 执行分页查询
        Page<Employee> result = employeeService.page(pageInfo, queryWrapper);
        
        // 构建分页结果对象
        return new PageResult(result.getTotal(), result.getRecords());
    }
}