package com.hnuit.skilio.server.web.admin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.admin.pojo.dto.UserPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserVO;
import org.apache.ibatis.annotations.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 用户Mapper接口
 */
@Repository("adminUserMapper")
public interface UserMapper extends BaseMapper<User> {

    /**
     * 获取用户总数
     * @return 用户总数
     */
    Long getUserTotalCount();

    /**
     * 获取今日新增用户数
     * @return 今日新增用户数
     */
    Long getTodayNewUserCount();

    /**
     * 分页查询用户
     * @param page MyBatis Plus分页对象
     * @param userPageQueryDTO 查询条件
     * @return 用户分页结果
     */
    IPage<UserVO> pageUsers(Page<UserVO> page, @Param("dto") UserPageQueryDTO userPageQueryDTO);
    
    /**
     * 根据ID获取用户详细信息(包含技能币余额)
     * @param id 用户ID
     * @return 用户详细信息
     */
    UserVO getUserById(@Param("id") Long id);
    
    /**
     * 批量删除用户
     * @param ids 用户ID列表
     * @return 影响行数
     */
    Integer batchDeleteUsers(@Param("ids") List<Long> ids);
} 