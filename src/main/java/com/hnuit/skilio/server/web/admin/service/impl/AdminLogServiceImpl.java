package com.hnuit.skilio.server.web.admin.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.web.admin.mapper.AdminLogMapper;
import com.hnuit.skilio.server.web.admin.pojo.dto.LogQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.entity.AdminOperationLog;
import com.hnuit.skilio.server.web.admin.pojo.vo.AdminOperationLogVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.LogStatisticsVO;
import com.hnuit.skilio.server.web.admin.service.AdminLogService;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.BeanUtils;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletResponse;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ThreadLocalRandom;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 管理员操作日志Service实现类
 */
@Slf4j
@Service
public class AdminLogServiceImpl extends ServiceImpl<AdminLogMapper, AdminOperationLog> implements AdminLogService {

    // 雪花算法参数
    private static final long EPOCH = 1609459200000L; // 2021-01-01 00:00:00 作为起始时间戳
    private static final long WORKER_ID_BITS = 5L;
    private static final long DATACENTER_ID_BITS = 5L;
    private static final long SEQUENCE_BITS = 12L;
    
    private static final long MAX_WORKER_ID = ~(-1L << WORKER_ID_BITS);
    private static final long MAX_DATACENTER_ID = ~(-1L << DATACENTER_ID_BITS);
    private static final long MAX_SEQUENCE = ~(-1L << SEQUENCE_BITS);
    
    private static final long WORKER_ID_SHIFT = SEQUENCE_BITS;
    private static final long DATACENTER_ID_SHIFT = SEQUENCE_BITS + WORKER_ID_BITS;
    private static final long TIMESTAMP_SHIFT = SEQUENCE_BITS + WORKER_ID_BITS + DATACENTER_ID_BITS;
    
    private final long workerId;
    private final long datacenterId;
    private long sequence = 0L;
    private long lastTimestamp = -1L;
    
    // 操作缓存，存储最近操作的签名和时间戳
    private static final Map<String, Long> lastOperationCache = new ConcurrentHashMap<>(100);
    
    /**
     * 构造函数，初始化workerId和datacenterId
     */
    public AdminLogServiceImpl() {
        this.workerId = getWorkerId();
        this.datacenterId = getDatacenterId();
    }
    
    /**
     * 异步记录操作日志
     */
    @Async
    @Override
    public void recordLog(Long adminId, String adminName, String adminAvatar, 
                         String operationType, String operationModule, String operationContent, 
                         String ipAddress, String requestParams, String responseResult) {
        try {
            // 生成操作的唯一签名，用于判断是否短期内重复操作
            String operationSignature = adminId + ":" + operationType + ":" + operationModule + ":" + operationContent;
            
            // 使用lastOperationCache Map存储最近的操作签名和时间
            if (lastOperationCache.containsKey(operationSignature)) {
                long lastTime = lastOperationCache.get(operationSignature);
                long currentTime = System.currentTimeMillis();
                
                // 如果同一操作在3秒内重复，则跳过记录
                if (currentTime - lastTime < 3000) {
                    log.info("跳过重复操作记录(内存): {}", operationSignature);
                    return;
                }
            }
            
            // 检查数据库中是否已存在相似记录
            Integer count = this.baseMapper.checkDuplicateLog(adminId, operationType, operationModule, operationContent);
            if (count != null && count > 0) {
                log.info("跳过重复操作记录(数据库): {}", operationSignature);
                return;
            }
            
            // 更新操作缓存
            lastOperationCache.put(operationSignature, System.currentTimeMillis());
            
            // 清理过期缓存条目
            cleanExpiredCacheEntries();
            
            // 原有记录逻辑继续执行
            AdminOperationLog logEntity = new AdminOperationLog();
            logEntity.setId(generateId());
            logEntity.setAdminId(adminId);
            logEntity.setAdminName(adminName);
            logEntity.setAdminAvatar(adminAvatar);
            logEntity.setOperationType(operationType);
            logEntity.setTypeName(getTypeName(operationType));
            logEntity.setOperationModule(operationModule);
            logEntity.setOperationContent(operationContent);
            logEntity.setIpAddress(ipAddress);
            logEntity.setOperationTime(LocalDateTime.now());
            logEntity.setRequestParams(requestParams);
            logEntity.setResponseResult(responseResult);
            this.save(logEntity);
        } catch (Exception e) {
            log.error("记录操作日志失败", e);
        }
    }

    /**
     * 分页查询日志列表
     */
    @Override
    public IPage<AdminOperationLogVO> getLogsPage(LogQueryDTO queryDTO) {
        Page<AdminOperationLogVO> page = new Page<>(queryDTO.getPage(), queryDTO.getPageSize());
        
        // 构建查询参数
        Map<String, Object> params = new HashMap<>();
        params.put("searchQuery", queryDTO.getSearchQuery());
        params.put("operationType", queryDTO.getOperationType());
        params.put("module", queryDTO.getModule());
        params.put("operator", queryDTO.getOperator());
        params.put("ipAddress", queryDTO.getIpAddress());
        params.put("startDate", queryDTO.getStartDate());
        params.put("endDate", queryDTO.getEndDate());
        
        return this.baseMapper.selectLogsPage(page, params);
    }

    /**
     * 获取日志统计数据
     */
    @Override
    public LogStatisticsVO getLogStatistics() {
        // 获取统计数据
        Integer todayCount = this.baseMapper.getTodayCount();
        Integer yesterdayCount = this.baseMapper.getYesterdayCount();
        Integer weekCount = this.baseMapper.getWeekCount();
        Integer lastWeekCount = this.baseMapper.getLastWeekCount();
        
        // 计算增长率
        int todayIncrease = 0;
        if (yesterdayCount != null && yesterdayCount > 0) {
            todayIncrease = (int) ((todayCount - yesterdayCount) * 100.0 / yesterdayCount);
        }
        
        int weekIncrease = 0;
        if (lastWeekCount != null && lastWeekCount > 0) {
            weekIncrease = (int) ((weekCount - lastWeekCount) * 100.0 / lastWeekCount);
        }
        
        // 获取最活跃管理员
        Map<String, Object> mostActiveAdmin = this.baseMapper.getMostActiveAdmin();
        String adminName = mostActiveAdmin != null ? (String) mostActiveAdmin.get("adminName") : "无";
        Integer adminCount = mostActiveAdmin != null ? ((Long) mostActiveAdmin.get("operationCount")).intValue() : 0;
        
        // 获取最频繁操作
        Map<String, Object> mostFrequentOp = this.baseMapper.getMostFrequentOperation();
        String operationModule = mostFrequentOp != null ? (String) mostFrequentOp.get("operationModule") : "无";
        Integer operationCount = mostFrequentOp != null ? ((Long) mostFrequentOp.get("operationCount")).intValue() : 0;
        
        // 构建返回对象
        return LogStatisticsVO.builder()
                .todayCount(todayCount)
                .todayIncrease(todayIncrease)
                .weekCount(weekCount)
                .weekIncrease(weekIncrease)
                .mostActiveAdmin(adminName)
                .mostActiveCount(adminCount)
                .mostFrequentOperation(operationModule)
                .mostFrequentCount(operationCount)
                .build();
    }

    /**
     * 获取日志详情
     */
    @Override
    public AdminOperationLogVO getLogDetail(Long id) {
        AdminOperationLog logEntity = this.getById(id);
        if (logEntity == null) {
            return null;
        }
        
        AdminOperationLogVO vo = new AdminOperationLogVO();
        BeanUtils.copyProperties(logEntity, vo);
        
        // 特殊字段处理
        vo.setTime(logEntity.getOperationTime().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
        vo.setType(logEntity.getOperationType());
        vo.setModule(logEntity.getOperationModule());
        vo.setOperatorId(logEntity.getAdminId());
        vo.setOperatorName(logEntity.getAdminName());
        vo.setOperatorAvatar(logEntity.getAdminAvatar());
        vo.setContent(logEntity.getOperationContent());
        vo.setIp(logEntity.getIpAddress());
        
        return vo;
    }

    /**
     * 导出日志
     */
    @Override
    public void exportLogs(LogQueryDTO queryDTO, HttpServletResponse response) {
        // 实际项目中使用Excel导出工具类，这里简化处理
        log.info("导出日志，查询参数: {}", queryDTO);
        // TODO: 实现Excel导出功能
    }

    /**
     * 清除指定天数前的日志
     */
    @Override
    public int clearOldLogs(int days) {
        // 计算指定天数前的日期
        LocalDateTime date = LocalDateTime.now().minusDays(days);
        String dateStr = date.format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        
        return this.baseMapper.clearLogsBefore(dateStr);
    }
    
    /**
     * 获取操作类型名称
     * @param type 操作类型代码
     * @return 操作类型名称
     */
    private String getTypeName(String type) {
        if (StringUtils.isBlank(type)) {
            return "未知";
        }
        
        switch (type) {
            case "add":
                return "新增";
            case "edit":
                return "修改";
            case "delete":
                return "删除";
            case "login":
                return "登录";
            case "import":
                return "导入";
            case "export":
                return "导出";
            case "system":
                return "系统";
            case "query":
                return "查询";
            default:
                return type; // 直接返回原始类型值，避免未知
        }
    }
    
    /**
     * 生成雪花算法ID
     * @return 雪花算法生成的ID
     */
    private synchronized long generateId() {
        long timestamp = System.currentTimeMillis();
        
        // 如果当前时间小于上一次ID生成的时间戳，说明系统时钟回退过，抛出异常
        if (timestamp < lastTimestamp) {
            log.error("Clock moved backwards. Refusing to generate id for {} milliseconds", lastTimestamp - timestamp);
            throw new RuntimeException(String.format("Clock moved backwards. Refusing to generate id for %d milliseconds", lastTimestamp - timestamp));
        }
        
        // 如果是同一时间生成的，则进行毫秒内序列
        if (lastTimestamp == timestamp) {
            sequence = (sequence + 1) & MAX_SEQUENCE;
            // 毫秒内序列溢出
            if (sequence == 0) {
                // 阻塞到下一个毫秒，获得新的时间戳
                timestamp = tilNextMillis(lastTimestamp);
            }
        } else {
            // 时间戳改变，毫秒内序列重置
            sequence = 0L;
        }
        
        // 上次生成ID的时间戳
        lastTimestamp = timestamp;
        
        // 移位并通过或运算拼到一起组成64位的ID
        return ((timestamp - EPOCH) << TIMESTAMP_SHIFT)
                | (datacenterId << DATACENTER_ID_SHIFT)
                | (workerId << WORKER_ID_SHIFT)
                | sequence;
    }
    
    /**
     * 阻塞到下一个毫秒，直到获得新的时间戳
     * @param lastTimestamp 上次生成ID的时间戳
     * @return 新的时间戳
     */
    private long tilNextMillis(long lastTimestamp) {
        long timestamp = System.currentTimeMillis();
        while (timestamp <= lastTimestamp) {
            timestamp = System.currentTimeMillis();
        }
        return timestamp;
    }
    
    /**
     * 获取工作机器ID
     * @return 工作机器ID
     */
    private long getWorkerId() {
        try {
            InetAddress address = InetAddress.getLocalHost();
            NetworkInterface networkInterface = NetworkInterface.getByInetAddress(address);
            if (networkInterface != null) {
                byte[] mac = networkInterface.getHardwareAddress();
                if (mac != null) {
                    long id = ((0x000000FF & (long) mac[mac.length - 1]) | (0x0000FF00 & (((long) mac[mac.length - 2]) << 8))) >> 6;
                    return id % (MAX_WORKER_ID + 1);
                }
            }
        } catch (UnknownHostException | SocketException e) {
            log.warn("获取机器ID失败", e);
        }
        
        // 如果获取失败，则使用随机数
        return ThreadLocalRandom.current().nextLong(MAX_WORKER_ID + 1);
    }
    
    /**
     * 获取数据中心ID
     * @return 数据中心ID
     */
    private long getDatacenterId() {
        try {
            InetAddress address = InetAddress.getLocalHost();
            NetworkInterface networkInterface = NetworkInterface.getByInetAddress(address);
            if (networkInterface != null) {
                byte[] mac = networkInterface.getHardwareAddress();
                if (mac != null) {
                    long id = ((0x000000FF & (long) mac[0]) | (0x0000FF00 & (((long) mac[1]) << 8))) >> 6;
                    return id % (MAX_DATACENTER_ID + 1);
                }
            }
        } catch (UnknownHostException | SocketException e) {
            log.warn("获取数据中心ID失败", e);
        }
        
        // 如果获取失败，则使用随机数
        return ThreadLocalRandom.current().nextLong(MAX_DATACENTER_ID + 1);
    }
    
    // 清理过期的缓存条目
    private void cleanExpiredCacheEntries() {
        long currentTime = System.currentTimeMillis();
        // 清理超过10分钟的缓存条目
        lastOperationCache.entrySet().removeIf(entry -> currentTime - entry.getValue() > 600000);
    }
} 