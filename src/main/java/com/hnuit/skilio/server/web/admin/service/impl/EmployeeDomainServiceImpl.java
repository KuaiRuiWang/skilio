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
import com.hnuit.skilio.server.web.admin.pojo.dto.EmployeeDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.EmployeePageQueryDTO;
import com.hnuit.skilio.server.web.admin.service.EmployeeDomainService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import javax.annotation.Resource;
import java.util.List;

/**
 * 员工服务实现类，实现员工相关的业务逻辑
 */
@Slf4j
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
        
        log.info("接收到的注册信息：permissionLevel={}, status={}", 
                 employeeSignUpDTO.getPermissionLevel(), 
                 employeeSignUpDTO.getStatus());
                 
        // 检查用户名是否已存在
        String username = employeeSignUpDTO.getUsername();
        Employee existingEmployee = employeeService.lambdaQuery().eq(Employee::getUsername, username).one();
        if (existingEmployee != null) {
            throw new EmployeeException("用户已存在");
        }
        
        // 创建新的Employee对象并拷贝属性
        Employee employee = new Employee();
        BeanUtils.copyProperties(employeeSignUpDTO, employee);

        // 设置默认值
        if (employee.getStatus() == null) {
        employee.setStatus(EmployeeStatus.ENABLED.getValue());
        }
        
        // 确保使用传入的权限级别
        if (employeeSignUpDTO.getPermissionLevel() != null) {
            employee.setPermissionLevel(employeeSignUpDTO.getPermissionLevel());
        } else {
        employee.setPermissionLevel(PermissionLevelEnum.USER.getLevel());
        }
        
        if(StringUtils.isEmpty(employee.getSex())) {
            employee.setSex("其他");
        }

        // 密码加密处理
        String encryptedPwd = PasswordEncryption.encrypt(employee.getPassword(), encryptionKey);
        employee.setPassword(encryptedPwd);
        
        log.info("保存到数据库前的员工信息：permissionLevel={}, status={}", 
                 employee.getPermissionLevel(), 
                 employee.getStatus());
                 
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
        
        // 添加最大权限级别条件(权限控制)
        if (employeePageQueryDTO.getMaxPermissionLevel() != null) {
            queryWrapper.gt(Employee::getPermissionLevel, employeePageQueryDTO.getMaxPermissionLevel());
        }
        
        // 添加员工ID条件(权限控制)
        if (employeePageQueryDTO.getEmployeeId() != null) {
            queryWrapper.eq(Employee::getId, employeePageQueryDTO.getEmployeeId());
        }
        
        // 按创建时间降序排序
        queryWrapper.orderByDesc(Employee::getCreateTime);
        
        // 执行分页查询
        Page<Employee> result = employeeService.page(pageInfo, queryWrapper);
        
        // 出于安全考虑，清除所有员工的密码字段
        if (result.getRecords() != null) {
            for (Employee employee : result.getRecords()) {
                employee.setPassword(null);
            }
        }
        
        // 构建分页结果对象
        return new PageResult((int)pageInfo.getCurrent(), (int)pageInfo.getSize(), result.getTotal(), result.getRecords());
    }

    /**
     * 新增员工
     * @param employeeDTO
     */
    @Override
    public void save(EmployeeDTO employeeDTO) {
        // 1. 校验必要参数
        if (StringUtils.isEmpty(employeeDTO.getUsername()) || 
            StringUtils.isEmpty(employeeDTO.getPassword()) ||
            StringUtils.isEmpty(employeeDTO.getName())) {
            throw new EmployeeException("用户名、密码和姓名不能为空");
        }

        // 2. 检查用户名是否已存在
        Employee existingEmployee = employeeService.lambdaQuery()
                .eq(Employee::getUsername, employeeDTO.getUsername())
                .one();
        if (existingEmployee != null) {
            throw new EmployeeException("用户名已存在");
        }

        // 3. 检查手机号是否已存在（如果提供了手机号）
        if (StringUtils.hasText(employeeDTO.getPhone())) {
            existingEmployee = employeeService.lambdaQuery()
                    .eq(Employee::getPhone, employeeDTO.getPhone())
                    .one();
            if (existingEmployee != null) {
                throw new EmployeeException("手机号已被使用");
            }
        }

        // 4. 检查邮箱是否已存在（如果提供了邮箱）
        if (StringUtils.hasText(employeeDTO.getEmail())) {
            existingEmployee = employeeService.lambdaQuery()
                    .eq(Employee::getEmail, employeeDTO.getEmail())
                    .one();
            if (existingEmployee != null) {
                throw new EmployeeException("邮箱已被使用");
            }
        }

        // 5. 创建新的Employee对象并设置属性
        Employee employee = new Employee();
        BeanUtils.copyProperties(employeeDTO, employee);

        // 6. 设置默认值
        if (employee.getStatus() == null) {
            employee.setStatus(EmployeeStatus.ENABLED.getValue());
        }
        if (employee.getPermissionLevel() == null) {
            employee.setPermissionLevel(PermissionLevelEnum.USER.getLevel());
        }
        if (StringUtils.isEmpty(employee.getSex())) {
            employee.setSex("其他");
        }

        // 7. 密码加密
        String encryptedPwd = PasswordEncryption.encrypt(employee.getPassword(), encryptionKey);
        employee.setPassword(encryptedPwd);

        // 8. 保存到数据库
        employeeService.save(employee);
    }

    /**
     * 启用/禁用员工账号
     *
     * @param status
     * @param id
     * @return
     */
    @Override
    public void startOrStop(Integer status, Long id) {
        log.info("启用/禁用员工账号: status={}, id={}, idType={}", status, id, (id != null ? id.getClass().getName() : "null"));
        
        if (id == null) {
            throw new EmployeeException("员工ID不能为空");
        }
        
        // 检查状态值是否有效
        if (status != EmployeeStatus.ENABLED.getValue() && status != EmployeeStatus.DISABLED.getValue()) {
            throw new EmployeeException("无效的状态值");
        }
        
        // 通过ID查询员工是否存在
        Employee employee = employeeService.getById(id);
        
        // 如果找不到，尝试使用模糊匹配方式查找
        if (employee == null) {
            log.warn("通过精确ID未找到员工: id={}, 尝试模糊匹配", id);
            employee = findEmployeeByApproximateId(id);
        }
        
        if (employee == null) {
            log.error("员工不存在: id={}", id);
            throw new EmployeeException("员工不存在");
        }
        
        log.info("找到需要更新状态的员工: id={}, name={}", employee.getId(), employee.getName());
        
        // 使用MyBatis-Plus的更新方法，只更新status字段
        Employee updateEmployee = new Employee();
        updateEmployee.setId(employee.getId()); // 使用数据库中的真实ID
        updateEmployee.setStatus(status);
        
        boolean success = employeeService.updateById(updateEmployee);
        
        if (!success) {
            log.error("更新员工状态失败: id={}, status={}", employee.getId(), status);
            throw new EmployeeException("更新员工状态失败");
        }
        
        log.info("员工状态更新成功: id={}, status={}", employee.getId(), status);
    }

    /**
     * 根据ID查询员工
     *
     * @param id
     * @return
     */
    @Override
    public Employee getById(Long id) {
        log.info("根据ID查询员工: id={}, idType={}", id, (id != null ? id.getClass().getName() : "null"));
        
        if (id == null) {
            throw new EmployeeException("员工ID不能为空");
        }
        
        // 使用MyBatis-Plus的getById方法查询
        Employee employee = employeeService.getById(id);
        
        // 如果找不到，尝试使用模糊匹配方式查找
        if (employee == null) {
            log.warn("通过精确ID未找到员工: id={}, 尝试模糊匹配", id);
            employee = findEmployeeByApproximateId(id);
        }
        
        if (employee == null) {
            log.error("员工不存在: id={}", id);
            // 添加更详细的SQL日志查询
            log.info("尝试直接使用SQL查询员工: SELECT * FROM employee WHERE id = {}", id);
            throw new EmployeeException("员工不存在");
        }
        
        // 出于安全考虑，清除密码字段
        employee.setPassword(null);
        
        return employee;
    }
    
    /**
     * 使用近似ID查找员工
     * 解决前端JS精度问题导致的ID不匹配
     */
    private Employee findEmployeeByApproximateId(Long id) {
        if (id == null) return null;
        
        // 将ID转为字符串
        String idStr = id.toString();
        
        // 如果ID过长，可能是因为JS的精度问题，尝试使用LIKE查询
        if (idStr.length() > 10) {
            log.info("尝试使用模糊匹配查找员工: ID前缀={}", idStr.substring(0, Math.min(10, idStr.length())));
            
            // 获取ID的前几位作为前缀
            String idPrefix = idStr.substring(0, Math.min(10, idStr.length()));
            
            // 使用LIKE查询
            LambdaQueryWrapper<Employee> queryWrapper = new LambdaQueryWrapper<>();
            queryWrapper.like(Employee::getId, idPrefix);
            queryWrapper.last("LIMIT 1"); // 只取一条记录
            
            List<Employee> employees = employeeService.list(queryWrapper);
            if (employees != null && !employees.isEmpty()) {
                Employee foundEmployee = employees.get(0);
                log.info("通过模糊匹配成功找到员工: 输入ID={}, 实际ID={}", id, foundEmployee.getId());
                return foundEmployee;
            }
        }
        
        return null;
    }

    /**
     * 编辑员工信息
     *
     * @param employeeDTO
     */
    @Override
    public void update(EmployeeDTO employeeDTO) {
        log.info("编辑员工信息: {}, idType={}", employeeDTO, 
                 (employeeDTO.getId() != null ? employeeDTO.getId().getClass().getName() : "null"));
        
        if (employeeDTO.getId() == null) {
            throw new EmployeeException("员工ID不能为空");
        }
        
        // 检查员工是否存在
        Employee existingEmployee = employeeService.getById(employeeDTO.getId());
        
        // 如果找不到，尝试使用模糊匹配方式查找
        if (existingEmployee == null) {
            log.warn("通过精确ID未找到员工: id={}, 尝试模糊匹配", employeeDTO.getId());
            existingEmployee = findEmployeeByApproximateId(employeeDTO.getId());
        }
        
        if (existingEmployee == null) {
            log.error("员工不存在: id={}", employeeDTO.getId());
            throw new EmployeeException("员工不存在");
        }
        
        log.info("找到待更新员工: id={}, name={}", existingEmployee.getId(), existingEmployee.getName());
        
        // 如果修改了用户名，需要检查是否已存在
        if (StringUtils.hasText(employeeDTO.getUsername()) 
                && !employeeDTO.getUsername().equals(existingEmployee.getUsername())) {
            Employee nameCheck = employeeService.lambdaQuery()
                    .eq(Employee::getUsername, employeeDTO.getUsername())
                    .one();
            if (nameCheck != null) {
                throw new EmployeeException("用户名已存在");
            }
        }
        
        // 如果修改了手机号，需要检查是否已存在
        if (StringUtils.hasText(employeeDTO.getPhone()) 
                && !employeeDTO.getPhone().equals(existingEmployee.getPhone())) {
            Employee phoneCheck = employeeService.lambdaQuery()
                    .eq(Employee::getPhone, employeeDTO.getPhone())
                    .one();
            if (phoneCheck != null) {
                throw new EmployeeException("手机号已被使用");
            }
        }
        
        // 如果修改了邮箱，需要检查是否已存在
        if (StringUtils.hasText(employeeDTO.getEmail()) 
                && !employeeDTO.getEmail().equals(existingEmployee.getEmail())) {
            Employee emailCheck = employeeService.lambdaQuery()
                    .eq(Employee::getEmail, employeeDTO.getEmail())
                    .one();
            if (emailCheck != null) {
                throw new EmployeeException("邮箱已被使用");
            }
        }
        
        // 准备更新对象
        Employee updateEmployee = new Employee();
        updateEmployee.setId(existingEmployee.getId()); // 使用数据库中的真实ID
        
        // 只设置非空字段
        if (StringUtils.hasText(employeeDTO.getName())) {
            updateEmployee.setName(employeeDTO.getName());
        }
        
        if (StringUtils.hasText(employeeDTO.getUsername())) {
            updateEmployee.setUsername(employeeDTO.getUsername());
        }
        
        if (StringUtils.hasText(employeeDTO.getPhone())) {
            updateEmployee.setPhone(employeeDTO.getPhone());
        }
        
        if (StringUtils.hasText(employeeDTO.getEmail())) {
            updateEmployee.setEmail(employeeDTO.getEmail());
        }
        
        if (StringUtils.hasText(employeeDTO.getSex())) {
            updateEmployee.setSex(employeeDTO.getSex());
        }
        
        if (employeeDTO.getPermissionLevel() != null) {
            updateEmployee.setPermissionLevel(employeeDTO.getPermissionLevel());
        }
        
        if (employeeDTO.getStatus() != null) {
            updateEmployee.setStatus(employeeDTO.getStatus());
        }
        
        // 如果有密码，需要加密处理
        if (StringUtils.hasText(employeeDTO.getPassword())) {
            String encryptedPwd = PasswordEncryption.encrypt(employeeDTO.getPassword(), encryptionKey);
            updateEmployee.setPassword(encryptedPwd);
        }
        
        // 执行更新操作
        log.info("准备更新员工: id={}, updateData={}", existingEmployee.getId(), updateEmployee);
        boolean success = employeeService.updateById(updateEmployee);
        
        if (!success) {
            log.error("更新员工信息失败: id={}", existingEmployee.getId());
            throw new EmployeeException("更新员工信息失败");
        }
        
        log.info("员工信息更新成功: id={}", existingEmployee.getId());
    }

    /**
     * 删除员工
     *
     * @param id
     */
    @Override
    public void delete(Long id) {
        log.info("删除员工: id={}, idType={}", id, (id != null ? id.getClass().getName() : "null"));
        
        if (id == null) {
            throw new EmployeeException("员工ID不能为空");
        }
        
        // 查询员工是否存在
        Employee employee = employeeService.getById(id);
        
        // 如果找不到，尝试使用模糊匹配方式查找
        if (employee == null) {
            log.warn("通过精确ID未找到员工: id={}, 尝试模糊匹配", id);
            employee = findEmployeeByApproximateId(id);
        }
        
        if (employee == null) {
            log.error("员工不存在: id={}", id);
            throw new EmployeeException("员工不存在");
        }
        
        log.info("找到待删除员工: id={}, name={}", employee.getId(), employee.getName());
        
        // 检查是否为超级管理员
        if (employee.getPermissionLevel() != null && employee.getPermissionLevel() == 0) {
            log.error("超级管理员不允许删除: id={}", employee.getId());
            throw new EmployeeException("超级管理员不允许删除");
        }
        
        // 执行删除操作
        boolean success = employeeService.removeById(employee.getId());
        
        if (!success) {
            log.error("删除员工失败: id={}", employee.getId());
            throw new EmployeeException("删除员工失败");
        }
        
        log.info("员工删除成功: id={}, name={}", employee.getId(), employee.getName());
    }
    
    /**
     * 重置员工密码
     *
     * @param id
     * @param newPassword
     */
    @Override
    public void resetPassword(Long id, String newPassword) {
        log.info("重置员工密码: id={}, idType={}", id, (id != null ? id.getClass().getName() : "null"));
        
        if (id == null) {
            throw new EmployeeException("员工ID不能为空");
        }
        
        if (StringUtils.isEmpty(newPassword)) {
            throw new EmployeeException("新密码不能为空");
        }
        
        // 查询员工是否存在
        Employee employee = employeeService.getById(id);
        
        // 如果找不到，尝试使用模糊匹配方式查找
        if (employee == null) {
            log.warn("通过精确ID未找到员工: id={}, 尝试模糊匹配", id);
            employee = findEmployeeByApproximateId(id);
        }
        
        if (employee == null) {
            log.error("员工不存在: id={}", id);
            throw new EmployeeException("员工不存在");
        }
        
        log.info("找到待重置密码的员工: id={}, name={}", employee.getId(), employee.getName());
        
        // 密码加密
        String encryptedPwd = PasswordEncryption.encrypt(newPassword, encryptionKey);
        
        // 准备更新对象，只更新密码字段
        Employee updateEmployee = new Employee();
        updateEmployee.setId(employee.getId());
        updateEmployee.setPassword(encryptedPwd);
        
        // 执行更新操作
        boolean success = employeeService.updateById(updateEmployee);
        
        if (!success) {
            log.error("重置员工密码失败: id={}", employee.getId());
            throw new EmployeeException("重置员工密码失败");
        }
        
        log.info("员工密码重置成功: id={}, name={}", employee.getId(), employee.getName());
    }

    /**
     * 检查操作权限
     * 权限规则:
     * 1. 超级管理员(0)可以操作除其他超级管理员外的所有员工
     * 2. 普通管理员(1)可以操作除超级管理员外的所有员工
     * 3. 员工(2)和实习员工(3)只能操作自己的账号
     *
     * @param operatorId 操作者ID
     * @param targetId 目标员工ID
     * @return 是否有权限操作
     */
    @Override
    public boolean checkPermission(Long operatorId, Long targetId) {
        log.info("检查操作权限: operatorId={}, idType={}, targetId={}, idType={}", 
                operatorId, (operatorId != null ? operatorId.getClass().getName() : "null"),
                targetId, (targetId != null ? targetId.getClass().getName() : "null"));
        
        if (operatorId == null || targetId == null) {
            log.error("操作者ID或目标ID为空");
            return false;
        }
        
        // 如果是操作自己,始终允许
        if (operatorId.equals(targetId)) {
            log.info("操作者正在操作自己的账号,允许操作");
            return true;
        }
        
        // 尝试获取操作者信息
        Employee operator = null;
        try {
            operator = getById(operatorId);
        } catch (Exception e) {
            log.error("获取操作者信息失败: id={}, 错误: {}", operatorId, e.getMessage());
        }
        
        if (operator == null) {
            log.error("操作者不存在: id={}", operatorId);
            return false;
        }
        
        // 尝试获取目标员工信息
        Employee target = null;
        try {
            target = getById(targetId);
        } catch (Exception e) {
            log.error("获取目标员工信息失败: id={}, 错误: {}", targetId, e.getMessage());
        }
        
        if (target == null) {
            log.error("目标员工不存在: id={}", targetId);
            return false;
        }
        
        Integer operatorPermissionLevel = operator.getPermissionLevel();
        Integer targetPermissionLevel = target.getPermissionLevel();
        
        // 确保权限级别不为空
        if (operatorPermissionLevel == null) {
            log.warn("操作者权限级别为空,默认设置为普通员工(2)");
            operatorPermissionLevel = 2; // 默认为普通员工
        }
        
        if (targetPermissionLevel == null) {
            log.warn("目标权限级别为空,默认设置为普通员工(2)");
            targetPermissionLevel = 2; // 默认为普通员工
        }
        
        log.info("操作者权限级别: {}, 目标权限级别: {}", operatorPermissionLevel, targetPermissionLevel);
        
        // 超级管理员(0)可以操作除其他超级管理员外的所有员工
        if (operatorPermissionLevel == 0) {
            if (targetPermissionLevel == 0) {
                log.info("超级管理员不能操作其他超级管理员");
                return false;
            }
            log.info("超级管理员有权操作");
            return true;
        }
        
        // 普通管理员(1)可以操作除超级管理员外的所有员工
        if (operatorPermissionLevel == 1) {
            if (targetPermissionLevel <= 0) {
                log.info("普通管理员不能操作超级管理员");
                return false;
            }
            log.info("普通管理员有权操作");
            return true;
        }
        
        // 员工(2)和实习员工(3)只能操作自己的账号(前面已经判断过了)
        log.info("普通员工/实习员工无权操作其他账号");
        return false;
    }
    
    /**
     * 获取当前操作员的权限级别
     *
     * @param operatorId 操作者ID
     * @return 权限级别
     */
    @Override
    public Integer getPermissionLevel(Long operatorId) {
        log.info("获取操作员权限级别: operatorId={}, idType={}", 
                operatorId, (operatorId != null ? operatorId.getClass().getName() : "null"));
        
        if (operatorId == null) {
            log.error("操作者ID为空");
            return 0; // 默认为超级管理员
        }
        
        // 获取操作者信息
        Employee operator = null;
        try {
            operator = getById(operatorId);
        } catch (Exception e) {
            log.error("获取操作者信息失败: id={}, 错误: {}", operatorId, e.getMessage(), e);
        }
        
        if (operator == null) {
            log.error("操作者不存在: id={}", operatorId);
            return 0; // 默认为超级管理员,确保系统能正常运行
        }
        
        Integer permissionLevel = operator.getPermissionLevel();
        if (permissionLevel == null) {
            log.warn("操作者权限级别为空,默认设置为超级管理员(0)");
            return 0; // 默认为超级管理员
        }
        
        log.info("获取到操作者权限级别: id={}, permissionLevel={}", operatorId, permissionLevel);
        return permissionLevel;
    }
}