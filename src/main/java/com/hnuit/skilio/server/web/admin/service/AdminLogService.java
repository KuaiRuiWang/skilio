package com.hnuit.skilio.server.web.admin.service;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.service.IService;
import com.hnuit.skilio.server.web.admin.pojo.dto.LogQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.entity.AdminOperationLog;
import com.hnuit.skilio.server.web.admin.pojo.vo.AdminOperationLogVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.LogStatisticsVO;

import javax.servlet.http.HttpServletResponse;
import java.util.List;

/**
 * 管理员操作日志Service接口
 */
public interface AdminLogService extends IService<AdminOperationLog> {

    /**
     * 记录操作日志
     * @param adminId 管理员ID
     * @param adminName 管理员名称
     * @param adminAvatar 管理员头像
     * @param operationType 操作类型
     * @param operationModule 操作模块
     * @param operationContent 操作内容
     * @param ipAddress IP地址
     * @param requestParams 请求参数
     * @param responseResult 响应结果
     */
    void recordLog(Long adminId, String adminName, String adminAvatar, 
                   String operationType, String operationModule, String operationContent, 
                   String ipAddress, String requestParams, String responseResult);
    
    /**
     * 分页查询日志列表
     * @param queryDTO 查询参数
     * @return 分页日志列表
     */
    IPage<AdminOperationLogVO> getLogsPage(LogQueryDTO queryDTO);
    
    /**
     * 获取日志统计数据
     * @return 统计数据
     */
    LogStatisticsVO getLogStatistics();
    
    /**
     * 获取日志详情
     * @param id 日志ID
     * @return 日志详情
     */
    AdminOperationLogVO getLogDetail(Long id);
    
    /**
     * 导出日志
     * @param queryDTO 查询参数
     * @param response HTTP响应对象
     */
    void exportLogs(LogQueryDTO queryDTO, HttpServletResponse response);
    
    /**
     * 清除指定天数前的日志
     * @param days 天数
     * @return 清除数量
     */
    int clearOldLogs(int days);
} 