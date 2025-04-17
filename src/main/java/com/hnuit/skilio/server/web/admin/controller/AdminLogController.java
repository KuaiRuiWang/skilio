package com.hnuit.skilio.server.web.admin.controller;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import com.hnuit.skilio.server.web.admin.pojo.dto.LogQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.AdminOperationLogVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.LogStatisticsVO;
import com.hnuit.skilio.server.web.admin.service.AdminLogService;
import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.web.admin.service.EmployeeDomainService;
import org.apache.commons.lang3.StringUtils;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.HashMap;
import java.util.Map;

/**
 * 管理员操作日志Controller
 * 为了简化开发，暂时不要求认证即可访问日志接口
 */
@Slf4j
@RestController
@RequestMapping("/admin/logs")
public class AdminLogController {

    @Autowired
    private AdminLogService adminLogService;
    
    @Autowired
    private JwtProperties jwtProperties;
    
    @Autowired
    private EmployeeDomainService employeeService;
    
    /**
     * 分页查询日志列表
     */
    @PostMapping("/list")
    @OperationLog(value = "查询操作日志列表", operationType = "query", operationModule = "日志管理")
    public Map<String, Object> getLogsList(@RequestBody(required = false) LogQueryDTO queryDTO, HttpServletRequest request) {
        // 设置管理员信息，实际项目中应从登录token中获取
        setAdminInfo(request);
        
        // 如果queryDTO为null，初始化一个新的对象
        if (queryDTO == null) {
            queryDTO = new LogQueryDTO();
            queryDTO.setPage(1);
            queryDTO.setPageSize(10);
        }
        
        IPage<AdminOperationLogVO> page = adminLogService.getLogsPage(queryDTO);
        
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("message", "操作成功");
        result.put("data", page);
        return result;
    }
    
    /**
     * 获取日志统计数据
     */
    @GetMapping("/statistics")
    @OperationLog(value = "获取日志统计数据", operationType = "query", operationModule = "日志管理")
    public Map<String, Object> getLogStatistics(HttpServletRequest request) {
        // 设置管理员信息，实际项目中应从登录token中获取
        setAdminInfo(request);
        
        LogStatisticsVO statistics = adminLogService.getLogStatistics();
        
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("message", "操作成功");
        result.put("data", statistics);
        return result;
    }
    
    /**
     * 获取日志详情
     */
    @GetMapping("/{id}")
    @OperationLog(value = "查看日志详情", operationType = "query", operationModule = "日志管理")
    public Map<String, Object> getLogDetail(@PathVariable Long id, HttpServletRequest request) {
        // 设置管理员信息，实际项目中应从登录token中获取
        setAdminInfo(request);
        
        AdminOperationLogVO logDetail = adminLogService.getLogDetail(id);
        
        Map<String, Object> result = new HashMap<>();
        if (logDetail == null) {
            result.put("code", 500);
            result.put("message", "日志不存在");
        } else {
            result.put("code", 200);
            result.put("message", "操作成功");
            result.put("data", logDetail);
        }
        return result;
    }
    
    /**
     * 导出日志
     */
    @PostMapping("/export")
    @OperationLog(value = "导出操作日志", operationType = "export", operationModule = "日志管理")
    public void exportLogs(@RequestBody(required = false) LogQueryDTO queryDTO, HttpServletResponse response, HttpServletRequest request) {
        // 设置管理员信息，实际项目中应从登录token中获取
        setAdminInfo(request);
        
        // 如果queryDTO为null，初始化一个新的对象
        if (queryDTO == null) {
            queryDTO = new LogQueryDTO();
        }
        
        adminLogService.exportLogs(queryDTO, response);
    }
    
    /**
     * 清除30天前的日志
     */
    @PostMapping("/clear")
    @OperationLog(value = "清除30天前的日志", operationType = "delete", operationModule = "日志管理")
    public Map<String, Object> clearOldLogs(HttpServletRequest request) {
        // 设置管理员信息，实际项目中应从登录token中获取
        setAdminInfo(request);
        
        int count = adminLogService.clearOldLogs(30);
        
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("message", "操作成功");
        result.put("data", count);
        return result;
    }
    
    /**
     * 清除指定天数前的日志
     */
    @PostMapping("/clearBefore")
    @OperationLog(value = "清除指定天数前的日志", operationType = "delete", operationModule = "日志管理")
    public Map<String, Object> clearBeforeLogs(@RequestBody Map<String, Integer> params, HttpServletRequest request) {
        // 设置管理员信息
        setAdminInfo(request);
        
        Integer days = params.get("days");
        if (days == null || days < 0) {
            days = 1; // 默认清除1天前的日志
        }
        
        log.info("清除{}天前的日志", days);
        int count = adminLogService.clearOldLogs(days);
        
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("message", "操作成功");
        result.put("data", count);
        return result;
    }
    
    /**
     * 设置管理员信息到请求属性中，供切面使用
     */
    private void setAdminInfo(HttpServletRequest request) {
        // 从JWT令牌中获取管理员信息
        String token = request.getHeader("token");
        if (StringUtils.isNotEmpty(token)) {
            try {
                // 解析JWT令牌
                Object idObj = JwtUtil.parseJWT(jwtProperties.getAdminSecretKey(), token)
                        .get(JwtClaimsConstant.EMP_ID);
                
                if (idObj != null) {
                    // 转换为Long类型的ID
                    Long empId;
                    if (idObj instanceof Integer) {
                        empId = ((Integer) idObj).longValue();
                    } else if (idObj instanceof Long) {
                        empId = (Long) idObj;
                    } else {
                        empId = Long.parseLong(String.valueOf(idObj));
                    }
                    
                    // 获取员工信息
                    Employee employee = employeeService.getById(empId);
                    if (employee != null) {
                        request.setAttribute("adminId", employee.getId());
                        request.setAttribute("adminName", employee.getName());
                        // 员工类没有头像字段，此处使用默认空字符串
                        request.setAttribute("adminAvatar", "");
                        log.info("从JWT获取到管理员信息: id={}, name={}", employee.getId(), employee.getName());
                        return;
                    }
                }
            } catch (Exception e) {
                log.error("解析JWT令牌失败", e);
            }
        }
        
        // 如果获取失败，则使用默认值
        log.warn("未能从JWT获取管理员信息，使用默认值");
        request.setAttribute("adminId", 1L);
        request.setAttribute("adminName", "系统管理员");
        request.setAttribute("adminAvatar", "");
    }
} 