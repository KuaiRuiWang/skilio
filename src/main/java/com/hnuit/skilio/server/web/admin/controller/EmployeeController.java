package com.hnuit.skilio.server.web.admin.controller;

import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.web.admin.pojo.dto.EmployeeDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.EmployeePageQueryDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignInDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignUpDTO;
import com.hnuit.skilio.pojo.vo.EmployeeSignInVO;
import com.hnuit.skilio.server.web.admin.service.AdminLogService;
import com.hnuit.skilio.server.web.admin.service.EmployeeDomainService;
import com.hnuit.skilio.server.web.admin.utils.SpringContextUtil;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.Objects;

/**
 * 员工管理
 */
@RestController("adminEmployeeController")
@RequestMapping("/admin/employee")
@Tag(name = "员工管理", description = "员工管理相关接口")
@Slf4j
public class EmployeeController {

    @Resource
    private EmployeeDomainService employeeService;

    @Resource
    private JwtProperties jwtProperties;
    
    // 从JWT令牌中获取当前操作者ID
    private Long getCurrentOperatorId(HttpServletRequest request) {
        String token = request.getHeader("token");
        if (StringUtils.isEmpty(token)) {
            return null;
        }
        
        try {
            // JWT中可能存储的是Integer而不是Long,需要安全转换
            Object idObj = JwtUtil.parseJWT(jwtProperties.getAdminSecretKey(), token)
                    .get(JwtClaimsConstant.EMP_ID);
            
            if (idObj == null) {
                log.error("JWT中不包含员工ID");
                return null;
            }
            
            // 根据实际类型进行转换
            if (idObj instanceof Integer) {
                log.info("从JWT获取到Integer类型ID: {}", idObj);
                return ((Integer) idObj).longValue();
            } else if (idObj instanceof Long) {
                log.info("从JWT获取到Long类型ID: {}", idObj);
                return (Long) idObj;
            } else {
                // 尝试转换为String后解析为Long
                log.info("从JWT获取到其他类型ID: {}, 类型: {}", idObj, idObj.getClass().getName());
                try {
                    return Long.parseLong(String.valueOf(idObj));
                } catch (NumberFormatException e) {
                    log.error("无法将ID转换为Long类型: {}", idObj);
                    return null;
                }
            }
        } catch (Exception e) {
            log.error("解析JWT令牌失败", e);
            return null;
        }
    }
    
    // 检查操作权限并返回结果
    private Result checkOperationPermission(HttpServletRequest request, Long targetId) {
        Long operatorId = getCurrentOperatorId(request);
        if (operatorId == null) {
            return Result.error("获取当前操作者信息失败");
        }
        
        boolean hasPermission = employeeService.checkPermission(operatorId, targetId);
        if (!hasPermission) {
            log.error("权限不足: 操作者ID={}, 目标ID={}", operatorId, targetId);
            return Result.error("权限不足,无法操作该员工");
        }
        
        return null; // 权限检查通过
    }

    @PostMapping("/signUp")
    @Operation(summary = "员工注册", description = "员工注册")
    @OperationLog(value = "员工注册", operationType = "add", operationModule = "员工管理")
    public Result<String> signUp(@RequestBody EmployeeSignUpDTO employeeSignUpDTO) {
        log.info("员工注册{}", employeeSignUpDTO);
        employeeService.signUp(employeeSignUpDTO);
        return Result.success();
    }

    @PostMapping("/signIn")
    @Operation(summary = "员工登录", description = "员工登录")
    public Result<EmployeeSignInVO> signIn(@RequestBody EmployeeSignInDTO employeeSignInDTO, HttpServletRequest request){
        log.info("员工登入{}", employeeSignInDTO);
        Employee employee = employeeService.signIn(employeeSignInDTO);
        
        //生成jwt令牌
        HashMap<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.EMP_ID, employee.getId());
        String jwt = JwtUtil.createJWT(jwtProperties.getAdminSecretKey(), jwtProperties.getAdminTtl(), claims);
        
        EmployeeSignInVO employeeSignInVO = EmployeeSignInVO.builder()
                .id(employee.getId())
                .name(employee.getName())
                .token(jwt)
                .permissionLevel(employee.getPermissionLevel())
                .build();
        
        // 手动记录登录操作日志
        try {
            Object adminLogService = SpringContextUtil.getBean("adminLogServiceImpl");
            if (adminLogService != null && adminLogService instanceof AdminLogService) {
                AdminLogService logService = (AdminLogService) adminLogService;
                // 设置管理员信息
                request.setAttribute("adminId", employee.getId());
                request.setAttribute("adminName", employee.getName());
                request.setAttribute("adminAvatar", "");
                
                // 记录登录日志
                String ipAddress = getIpAddress(request);
                logService.recordLog(
                    employee.getId(),
                    employee.getName(),
                    "",  // 头像为空
                    "login",  // 操作类型：登录
                    "系统",  // 操作模块
                    "员工登录系统",  // 操作内容
                    ipAddress,  // IP地址
                    null,  // 请求参数（敏感信息，不记录）
                    null   // 响应结果
                );
                log.info("成功记录员工登录日志: {}", employee.getName());
            }
        } catch (Exception e) {
            log.error("记录登录日志失败", e);
            // 登录日志记录失败不影响主流程
        }
        
        return Result.success(employeeSignInVO);
    }

    /**
     * 获取IP地址
     */
    private String getIpAddress(HttpServletRequest request) {
        String ip = request.getHeader("x-forwarded-for");
        if (ip == null || ip.length() == 0 || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("Proxy-Client-IP");
        }
        if (ip == null || ip.length() == 0 || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("WL-Proxy-Client-IP");
        }
        if (ip == null || ip.length() == 0 || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        // 多个代理的情况，第一个IP为客户端真实IP
        if (ip != null && ip.contains(",")) {
            ip = ip.substring(0, ip.indexOf(","));
        }
        return ip;
    }

    /**
     * 员工分页查询
     * @param employeePageQueryDTO
     * @return
     */
    @GetMapping("/page")
    @Operation(summary = "员工分页查询", description = "员工分页查询")
    @OperationLog(value = "查询员工列表", operationType = "query", operationModule = "员工管理")
    public Result<PageResult> page(EmployeePageQueryDTO employeePageQueryDTO, HttpServletRequest request){
        log.info("员工分页查询,参数为：{}",employeePageQueryDTO);
        
        // 获取当前操作者权限级别
        Long operatorId = getCurrentOperatorId(request);
        if (operatorId == null) {
            return Result.error("获取当前操作者信息失败");
        }
        
        Integer permissionLevel = employeeService.getPermissionLevel(operatorId);
        log.info("当前操作者权限级别: {}", permissionLevel);
        
        // 根据权限级别过滤结果
        if (permissionLevel != null) {
            // 根据权限级别设置查询条件
            if (permissionLevel == 1) {
                // 普通管理员只能查看非超级管理员
                employeePageQueryDTO.setMaxPermissionLevel(1); // 不包括0级
            } else if (permissionLevel > 1) {
                // 普通员工只能查看自己
                employeePageQueryDTO.setEmployeeId(operatorId);
            }
            // 超级管理员(0)可以查看所有人,不需要额外限制
        }
        
        PageResult pageResult = employeeService.pageQuery(employeePageQueryDTO);
        return Result.success(pageResult);
    }
    /**
     * 员工退出
     * @return
     */
    @PostMapping("/logout")
    @Operation(summary = "员工退出", description = "员工退出")
    public Result<String> logout(HttpServletRequest request) {
        // 手动记录退出操作日志
        try {
            // 获取当前操作者ID
            Long operatorId = getCurrentOperatorId(request);
            if (operatorId != null) {
                // 获取员工信息
                Employee employee = employeeService.getById(operatorId);
                if (employee != null) {
                    // 通过Spring上下文获取日志服务
                    Object adminLogService = SpringContextUtil.getBean("adminLogServiceImpl");
                    if (adminLogService != null && adminLogService instanceof AdminLogService) {
                        AdminLogService logService = (AdminLogService) adminLogService;
                        
                        // 记录退出日志
                        String ipAddress = getIpAddress(request);
                        logService.recordLog(
                            employee.getId(),
                            employee.getName(),
                            "",  // 头像为空
                            "logout",  // 操作类型：退出
                            "系统",  // 操作模块
                            "员工退出系统",  // 操作内容
                            ipAddress,  // IP地址
                            null,  // 请求参数
                            null   // 响应结果
                        );
                        log.info("成功记录员工退出日志: {}", employee.getName());
                    }
                }
            }
        } catch (Exception e) {
            log.error("记录退出日志失败", e);
            // 日志记录失败不影响主流程
        }
        
        return Result.success();
    }

    /**
     * 新增员工
     * @param employeeDTO
     * @return
     */
    @PostMapping
    @Operation(summary = "新增员工", description = "新增员工")
    @OperationLog(value = "新增员工", operationType = "add", operationModule = "员工管理")
    public Result save(@RequestBody EmployeeDTO employeeDTO, HttpServletRequest request){
        log.info("新增员工:{}",employeeDTO);
        
        // 获取当前操作者权限级别
        Long operatorId = getCurrentOperatorId(request);
        if (operatorId == null) {
            return Result.error("获取当前操作者信息失败");
        }
        
        Integer permissionLevel = employeeService.getPermissionLevel(operatorId);
        log.info("当前操作者权限级别: {}", permissionLevel);
        
        // 检查是否有权限添加员工
        if (permissionLevel == null || permissionLevel > 1) {
            log.error("权限不足,无法添加员工: 操作者ID={}, 权限级别={}", operatorId, permissionLevel);
            return Result.error("权限不足,无法添加员工");
        }
        
        // 普通管理员不能创建超级管理员
        if (permissionLevel == 1 && 
            employeeDTO.getPermissionLevel() != null && 
            employeeDTO.getPermissionLevel() == 0) {
            log.error("权限不足,普通管理员不能创建超级管理员");
            return Result.error("权限不足,不能创建超级管理员");
        }
        
        employeeService.save(employeeDTO);
        return Result.success();
    }

    /**
     * 启用/禁用员工账号
     * @param status
     * @param id
     * @return
     */
    @PostMapping("/status/{status}")
    @Operation(summary = "启用/禁用员工账号", description = "启用/禁用员工账号")
    @OperationLog(value = "修改员工状态", operationType = "edit", operationModule = "员工管理")
    public Result startOrStop(@PathVariable Integer status, Long id, HttpServletRequest request){
        log.info("启用/禁用员工账号:status={}, id={}, idType={}", status, id, (id != null ? id.getClass().getName() : "null"));
        
        // 确保ID不为空
        if (id == null) {
            log.error("启用/禁用员工账号失败: ID参数为空");
            return Result.error("员工ID不能为空");
        }
        
        // 权限检查
        Result permissionResult = checkOperationPermission(request, id);
        if (permissionResult != null) {
            return permissionResult;
        }
        
        try {
            employeeService.startOrStop(status, id);
            return Result.success();
        } catch (Exception e) {
            log.error("启用/禁用员工账号失败: status={}, id={}, 错误信息: {}", status, id, e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    /**
     * 根据ID查询员工信息
     * @param id
     * @return
     */
    @GetMapping("/{id}")
    @Operation(summary = "根据ID查询员工信息", description = "根据ID查询员工信息")
    @OperationLog(value = "查询员工详情", operationType = "query", operationModule = "员工管理")
    public Result<Employee> getByID(@PathVariable Long id, HttpServletRequest request){
        log.info("根据ID查询员工信息: id={}, idType={}", id, (id != null ? id.getClass().getName() : "null"));
        
        // 确保ID不为空
        if (id == null) {
            log.error("查询员工信息失败: ID参数为空");
            return Result.error("员工ID不能为空");
        }
        
        // 权限检查
        Result permissionResult = checkOperationPermission(request, id);
        if (permissionResult != null) {
            return permissionResult;
        }
        
        try {
            Employee employee = employeeService.getById(id);
            return Result.success(employee);
        } catch (Exception e) {
            log.error("查询员工信息失败: id={}, 错误信息: {}", id, e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    /**
     *编辑员工信息
     * @param employeeDTO
     * @return
     */
    @PutMapping
    @Operation(summary = "编辑员工信息", description = "编辑员工信息")
    @OperationLog(value = "编辑员工信息", operationType = "edit", operationModule = "员工管理")
    public Result update(@RequestBody EmployeeDTO employeeDTO, HttpServletRequest request){
        log.info("编辑员工信息: {}, idType={}", employeeDTO, 
                (employeeDTO.getId() != null ? employeeDTO.getId().getClass().getName() : "null"));
        
        // 确保ID不为空
        if (employeeDTO.getId() == null) {
            log.error("编辑员工信息失败: ID参数为空");
            return Result.error("员工ID不能为空");
        }
        
        // 权限检查
        Result permissionResult = checkOperationPermission(request, employeeDTO.getId());
        if (permissionResult != null) {
            return permissionResult;
        }
        
        // 获取当前操作者权限级别
        Long operatorId = getCurrentOperatorId(request);
        Integer permissionLevel = employeeService.getPermissionLevel(operatorId);
        
        // 权限级别提升检查
        if (employeeDTO.getPermissionLevel() != null) {
            // 获取目标员工当前权限级别
            Employee targetEmployee = employeeService.getById(employeeDTO.getId());
            if (targetEmployee != null && targetEmployee.getPermissionLevel() != null) {
                // 检查是否在尝试提升权限
                if (employeeDTO.getPermissionLevel() < targetEmployee.getPermissionLevel()) {
                    // 只有超级管理员可以提升权限
                    if (permissionLevel != null && permissionLevel > 0) {
                        log.error("权限不足,只有超级管理员可以提升员工权限");
                        return Result.error("权限不足,只有超级管理员可以提升员工权限");
                    }
                }
                
                // 普通管理员不能设置超级管理员
                if (permissionLevel != null && permissionLevel > 0 && 
                    employeeDTO.getPermissionLevel() == 0) {
                    log.error("权限不足,不能设置为超级管理员");
                    return Result.error("权限不足,不能设置为超级管理员");
                }
            }
        }
        
        try {
            employeeService.update(employeeDTO);
            return Result.success();
        } catch (Exception e) {
            log.error("编辑员工信息失败: id={}, 错误信息: {}", employeeDTO.getId(), e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    /**
     * 删除员工
     * @param id
     * @return
     */
    @DeleteMapping("/{id}")
    @Operation(summary = "删除员工", description = "删除员工")
    @OperationLog(value = "删除员工", operationType = "delete", operationModule = "员工管理")
    public Result deleteEmployee(@PathVariable Long id, HttpServletRequest request) {
        log.info("删除员工: id={}, idType={}", id, (id != null ? id.getClass().getName() : "null"));
        
        // 确保ID不为空
        if (id == null) {
            log.error("删除员工失败: ID参数为空");
            return Result.error("员工ID不能为空");
        }
        
        // 权限检查
        Result permissionResult = checkOperationPermission(request, id);
        if (permissionResult != null) {
            return permissionResult;
        }
        
        try {
            employeeService.delete(id);
            return Result.success();
        } catch (Exception e) {
            log.error("删除员工失败: id={}, 错误信息: {}", id, e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }
    
    /**
     * 重置员工密码
     * @param id
     * @param password
     * @return
     */
    @PostMapping("/resetPassword")
    @Operation(summary = "重置员工密码", description = "重置员工密码")
    @OperationLog(value = "重置员工密码", operationType = "edit", operationModule = "员工管理")
    public Result resetPassword(@RequestParam Long id, @RequestParam String password, HttpServletRequest request) {
        log.info("重置员工密码: id={}, idType={}", id, (id != null ? id.getClass().getName() : "null"));
        
        // 确保ID不为空
        if (id == null) {
            log.error("重置员工密码失败: ID参数为空");
            return Result.error("员工ID不能为空");
        }
        
        // 权限检查
        Result permissionResult = checkOperationPermission(request, id);
        if (permissionResult != null) {
            return permissionResult;
        }
        
        // 确保密码不为空
        if (StringUtils.isEmpty(password)) {
            log.error("重置员工密码失败: 密码为空");
            return Result.error("新密码不能为空");
        }
        
        try {
            employeeService.resetPassword(id, password);
            return Result.success();
        } catch (Exception e) {
            log.error("重置员工密码失败: id={}, 错误信息: {}", id, e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }
    
    /**
     * 获取当前用户的权限级别
     * @return
     */
    @GetMapping("/permission-level")
    @Operation(summary = "获取当前用户的权限级别", description = "获取当前用户的权限级别")
    @OperationLog(value = "获取权限级别", operationType = "query", operationModule = "员工管理")
    public Result<Integer> getPermissionLevel(HttpServletRequest request) {
        Long operatorId = getCurrentOperatorId(request);
        if (operatorId == null) {
            log.error("获取当前操作者信息失败");
            return Result.error("获取当前操作者信息失败");
        }
        
        try {
            Integer permissionLevel = employeeService.getPermissionLevel(operatorId);
            log.info("获取权限级别成功: operatorId={}, permissionLevel={}", operatorId, permissionLevel);
            return Result.success(permissionLevel);
        } catch (Exception e) {
            log.error("获取权限级别失败: operatorId={}, 错误信息={}", operatorId, e.getMessage(), e);
            return Result.error("获取权限级别失败: " + e.getMessage());
        }
    }
}
