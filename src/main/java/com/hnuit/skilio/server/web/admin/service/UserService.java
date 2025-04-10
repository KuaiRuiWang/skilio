package com.hnuit.skilio.server.web.admin.service;

import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.web.admin.pojo.dto.UserPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserStatsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserVO;

import java.util.List;

/**
 * 用户服务接口
 */
public interface UserService {

    /**
     * 获取用户统计信息
     * @return 用户统计信息
     */
    UserStatsVO getUserStats();

    /**
     * 分页查询用户
     * @param userPageQueryDTO 查询条件
     * @return 用户分页结果
     */
    PageResult pageUsers(UserPageQueryDTO userPageQueryDTO);

    /**
     * 根据ID查询用户详情
     * @param id 用户ID
     * @return 用户详情
     */
    UserVO getUserById(Long id);

    /**
     * 更新用户信息
     * @param user 用户信息
     */
    void updateUser(User user);

    /**
     * 删除用户
     * @param id 用户ID
     */
    void deleteUser(Long id);

    /**
     * 批量删除用户
     * @param ids 用户ID列表
     */
    void batchDeleteUsers(List<Long> ids);

    /**
     * 修改用户状态
     * @param id 用户ID
     * @param status 状态
     */
    void updateUserStatus(Long id, String status);

    /**
     * 批量修改用户状态
     * @param ids 用户ID列表
     * @param status 状态
     */
    void batchUpdateUsersStatus(List<Long> ids, String status);
} 