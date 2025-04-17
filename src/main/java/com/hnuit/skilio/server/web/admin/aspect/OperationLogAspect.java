package com.hnuit.skilio.server.web.admin.aspect;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.web.admin.annotation.OperationLog;
import com.hnuit.skilio.server.web.admin.service.AdminLogService;
import com.hnuit.skilio.server.web.admin.service.EmployeeDomainService;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.lang.reflect.Method;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 操作日志切面
 */
@Slf4j
@Aspect
@Component
@Order(1)
public class OperationLogAspect {

    @Autowired
    private AdminLogService adminLogService;
    
    @Autowired
    private ObjectMapper objectMapper;
    
    @Autowired
    private JwtProperties jwtProperties;
    
    @Autowired
    private EmployeeDomainService employeeService;
    
    /**
     * 定义切点
     */
    @Pointcut("@annotation(com.hnuit.skilio.server.web.admin.annotation.OperationLog)")
    public void operationLogPointcut() {}
    
    /**
     * 处理完请求后记录日志
     */
    @AfterReturning(value = "operationLogPointcut()", returning = "result")
    public void doAfterReturning(JoinPoint joinPoint, Object result) {
        try {
            // 获取请求信息
            ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
            if (attributes == null) {
                log.warn("未获取到请求信息，无法记录操作日志");
                return;
            }
            
            HttpServletRequest request = attributes.getRequest();
            
            // 获取注解信息
            MethodSignature signature = (MethodSignature) joinPoint.getSignature();
            Method method = signature.getMethod();
            OperationLog annotation = method.getAnnotation(OperationLog.class);
            
            // 获取操作类型和模块
            String operationType = annotation.operationType();
            String operationModule = annotation.operationModule();
            String operationContent = annotation.value();
            
            // 跳过查询操作的日志记录，减少不必要的查询日志
            if ("query".equals(operationType)) {
                log.debug("查询操作不记录日志: {}", operationContent);
                return;
            }
            
            // 检查是否已经处理过相同请求
            String requestSignature = getRequestSignature(request);
            if (isRequestAlreadyProcessed(requestSignature)) {
                log.debug("重复请求，跳过日志记录: {}", requestSignature);
                return;
            }
            
            // 获取IP地址
            String ipAddress = getIpAddress(request);
            
            // 从请求头获取JWT令牌
            String token = request.getHeader("token");
            
            // 获取管理员信息
            AdminInfo adminInfo = getAdminInfoFromToken(token);
            
            if (adminInfo == null) {
                log.warn("无法获取管理员信息，使用默认值记录日志");
                adminInfo = new AdminInfo(1L, "系统管理员", "");
            }
            
            // 请求参数
            String requestParams = getRequestParams(joinPoint);
            
            // 响应结果，响应内容可能比较大，只保留部分
            String responseResult = result != null ? objectMapper.writeValueAsString(result) : null;
            if (responseResult != null && responseResult.length() > 1000) {
                responseResult = responseResult.substring(0, 1000) + "...";
            }
            
            // 记录日志
            adminLogService.recordLog(
                    adminInfo.getId(), 
                    adminInfo.getName(), 
                    adminInfo.getAvatar(),
                    operationType, 
                    operationModule, 
                    operationContent, 
                    ipAddress, 
                    requestParams, 
                    responseResult
            );
            
            log.info("成功记录操作日志: 管理员={}, 操作={}, 类型={}, 模块={}", 
                  adminInfo.getName(), operationContent, operationType, operationModule);
        } catch (Exception e) {
            log.error("记录操作日志异常", e);
        }
    }
    
    // 请求缓存，用于防止同一请求被重复处理
    private static final Map<String, Long> processedRequests = new ConcurrentHashMap<>(100);
    
    /**
     * 获取请求的唯一标识
     */
    private String getRequestSignature(HttpServletRequest request) {
        String uri = request.getRequestURI();
        String method = request.getMethod();
        String queryString = request.getQueryString();
        String token = request.getHeader("token");
        
        return method + ":" + uri + ":" + (queryString != null ? queryString : "") + ":" + (token != null ? token : "");
    }
    
    /**
     * 检查请求是否已经处理过
     */
    private boolean isRequestAlreadyProcessed(String requestSignature) {
        long currentTime = System.currentTimeMillis();
        
        // 清理过期的请求记录
        processedRequests.entrySet().removeIf(entry -> currentTime - entry.getValue() > 5000);
        
        // 检查是否是重复请求
        if (processedRequests.containsKey(requestSignature)) {
            return true;
        }
        
        // 记录当前请求
        processedRequests.put(requestSignature, currentTime);
        return false;
    }
    
    /**
     * 从JWT令牌中获取管理员信息
     * @param token JWT令牌
     * @return 管理员信息对象
     */
    private AdminInfo getAdminInfoFromToken(String token) {
        if (StringUtils.isEmpty(token)) {
            return null;
        }
        
        try {
            // 解析JWT令牌
            Object idObj = JwtUtil.parseJWT(jwtProperties.getAdminSecretKey(), token)
                    .get(JwtClaimsConstant.EMP_ID);
            
            if (idObj == null) {
                log.error("JWT中不包含员工ID");
                return null;
            }
            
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
                log.debug("从JWT获取到管理员信息: id={}, name={}", employee.getId(), employee.getName());
                return new AdminInfo(employee.getId(), employee.getName(), "");
            }
        } catch (Exception e) {
            log.error("解析JWT令牌失败", e);
        }
        
        return null;
    }
    
    /**
     * 管理员信息类
     */
    private static class AdminInfo {
        private final Long id;
        private final String name;
        private final String avatar;
        
        public AdminInfo(Long id, String name, String avatar) {
            this.id = id;
            this.name = name;
            this.avatar = avatar;
        }
        
        public Long getId() {
            return id;
        }
        
        public String getName() {
            return name;
        }
        
        public String getAvatar() {
            return avatar;
        }
    }
    
    /**
     * 获取请求参数
     */
    private String getRequestParams(JoinPoint joinPoint) {
        try {
            String params = "";
            if (joinPoint.getArgs() != null && joinPoint.getArgs().length > 0) {
                for (Object arg : joinPoint.getArgs()) {
                    if (arg != null && !(arg instanceof HttpServletRequest) && !(arg instanceof HttpServletResponse)) {
                        params += objectMapper.writeValueAsString(arg) + ";";
                    }
                }
            }
            
            if (params.length() > 1000) {
                params = params.substring(0, 1000) + "...";
            }
            
            return params;
        } catch (Exception e) {
            log.error("获取请求参数异常", e);
            return "获取参数异常: " + e.getMessage();
        }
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
} 