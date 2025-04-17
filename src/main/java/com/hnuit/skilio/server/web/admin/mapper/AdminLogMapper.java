package com.hnuit.skilio.server.web.admin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.server.web.admin.pojo.entity.AdminOperationLog;
import com.hnuit.skilio.server.web.admin.pojo.vo.AdminOperationLogVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;
import java.util.Map;

/**
 * 管理员操作日志Mapper接口
 */
@Mapper
public interface AdminLogMapper extends BaseMapper<AdminOperationLog> {

    /**
     * 分页查询日志列表
     * @param page 分页参数
     * @param params 查询参数
     * @return 日志列表
     */
    IPage<AdminOperationLogVO> selectLogsPage(Page<AdminOperationLogVO> page, @Param("params") Map<String, Object> params);
    
    /**
     * 获取今日操作次数
     * @return 操作次数
     */
    Integer getTodayCount();
    
    /**
     * 获取昨日操作次数
     * @return 操作次数
     */
    Integer getYesterdayCount();
    
    /**
     * 获取本周操作次数
     * @return 操作次数
     */
    Integer getWeekCount();
    
    /**
     * 获取上周操作次数
     * @return 操作次数
     */
    Integer getLastWeekCount();
    
    /**
     * 获取最活跃管理员及操作次数
     * @return 统计结果
     */
    Map<String, Object> getMostActiveAdmin();
    
    /**
     * 获取最频繁操作及次数
     * @return 统计结果
     */
    Map<String, Object> getMostFrequentOperation();
    
    /**
     * 清除指定日期之前的日志
     * @param date 日期
     * @return 删除数量
     */
    Integer clearLogsBefore(@Param("date") String date);
    
    /**
     * 检查是否存在重复的日志记录
     * @param adminId 管理员ID
     * @param operationType 操作类型
     * @param operationModule 操作模块
     * @param operationContent 操作内容
     * @return 存在的记录数
     */
    Integer checkDuplicateLog(@Param("adminId") Long adminId,
                             @Param("operationType") String operationType,
                             @Param("operationModule") String operationModule,
                             @Param("operationContent") String operationContent);
} 