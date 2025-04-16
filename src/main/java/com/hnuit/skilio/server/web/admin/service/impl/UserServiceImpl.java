package com.hnuit.skilio.server.web.admin.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.server.infra.basic.entity.User;
import com.hnuit.skilio.server.infra.basic.entity.UserAchievements;
import com.hnuit.skilio.server.infra.basic.mapper.UserMapper;
import com.hnuit.skilio.server.infra.basic.service.impl.UserAchievementsServiceImpl;
import com.hnuit.skilio.server.infra.basic.service.impl.SkillcoinBalancesServiceImpl;
import com.hnuit.skilio.server.web.admin.pojo.dto.UserPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserAchievementVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserStatsVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.UserVO;
import com.hnuit.skilio.server.web.admin.service.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.Resource;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 用户服务实现类
 */
@Service("adminUserServiceImpl")
@Slf4j
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

    @Resource
    private com.hnuit.skilio.server.web.admin.mapper.UserMapper adminUserMapper;
    
    @Resource
    private UserAchievementsServiceImpl userAchievementsService;
    
    @Resource
    private SkillcoinBalancesServiceImpl skillcoinBalancesService;

    /**
     * 获取用户统计信息
     *
     * @return 用户统计信息
     */
    @Override
    public UserStatsVO getUserStats() {
        // 获取用户总数
        Long totalUsers = adminUserMapper.getUserTotalCount();
        
        // 获取活跃用户数（状态为active的用户）
        Long activeUsers = this.count(new LambdaQueryWrapper<User>()
                .eq(User::getStatus, "active"));
        
        // 获取今日新增用户数
        Long newUsersToday = adminUserMapper.getTodayNewUserCount();
        
        // 获取本周新增用户数
        LocalDate today = LocalDate.now();
        LocalDate startOfWeek = today.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        LocalDate endOfWeek = today.with(TemporalAdjusters.nextOrSame(DayOfWeek.SUNDAY));
        
        Long newUsersWeek = this.count(new LambdaQueryWrapper<User>()
                .ge(User::getCreateTime, startOfWeek.atStartOfDay())
                .le(User::getCreateTime, endOfWeek.atTime(23, 59, 59))
                .ne(User::getStatus, "deleted"));
        
        return UserStatsVO.builder()
                .totalUsers(totalUsers)
                .activeUsers(activeUsers)
                .newUsersToday(newUsersToday)
                .newUsersWeek(newUsersWeek)
                .build();
    }

    /**
     * 分页查询用户
     *
     * @param userPageQueryDTO 查询条件
     * @return 用户分页结果
     */
    @Override
    public PageResult pageUsers(UserPageQueryDTO userPageQueryDTO) {
        Page<UserVO> page = new Page<>(
                userPageQueryDTO.getPage(),
                userPageQueryDTO.getPageSize()
        );
        
        IPage<UserVO> userPage = adminUserMapper.pageUsers(page, userPageQueryDTO);
        
<<<<<<< HEAD
        return new PageResult(
                (int)userPageQueryDTO.getPage(),
                (int)userPageQueryDTO.getPageSize(),
=======
        // 封装PageResult对象
        return new PageResult(
                (int) userPage.getCurrent(), // 添加页码并转换类型
                (int) userPage.getSize(),    // 添加页面大小并转换类型
>>>>>>> 40e29b160a221435004ff37154f107f2c57e17b2
                userPage.getTotal(),
                userPage.getRecords()
        );
    }

    /**
     * 根据ID查询用户详情
     *
     * @param id 用户ID
     * @return 用户详情
     */
    @Override
    public UserVO getUserById(Long id) {
        UserVO userVO = adminUserMapper.getUserById(id);
        if (userVO == null) {
            throw new BusinessException("用户不存在");
        }
        
        // 查询用户成就
        List<UserAchievements> userAchievements = userAchievementsService.list(
                new LambdaQueryWrapper<UserAchievements>()
                        .eq(UserAchievements::getUserId, id)
        );
        
        if (userAchievements != null && !userAchievements.isEmpty()) {
            List<UserAchievementVO> achievementVOList = userAchievements.stream().map(ua -> {
                UserAchievementVO vo = new UserAchievementVO();
                BeanUtils.copyProperties(ua, vo);
                return vo;
            }).collect(Collectors.toList());
            
            userVO.setAchievements(achievementVOList);
        } else {
            userVO.setAchievements(new ArrayList<>());
        }
        
        return userVO;
    }

    /**
     * 更新用户信息
     *
     * @param user 用户信息
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void updateUser(User user) {
        // 检查用户是否存在
        User existUser = this.getById(user.getId());
        if (existUser == null || "deleted".equals(existUser.getStatus())) {
            throw new BusinessException("用户不存在");
        }
        
        // 设置更新时间
        user.setUpdateTime(LocalDateTime.now());
        
        // 更新用户信息
        this.updateById(user);
    }

    /**
     * 删除用户
     *
     * @param id 用户ID
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void deleteUser(Long id) {
        // 检查用户是否存在
        User user = this.getById(id);
        if (user == null || "deleted".equals(user.getStatus())) {
            throw new BusinessException("用户不存在");
        }
        
        // 逻辑删除用户（将状态设置为deleted）
        user.setStatus("deleted");
        user.setUpdateTime(LocalDateTime.now());
        this.updateById(user);
    }

    /**
     * 批量删除用户
     *
     * @param ids 用户ID列表
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void batchDeleteUsers(List<Long> ids) {
        if (ids == null || ids.isEmpty()) {
            return;
        }
        
        // 执行批量逻辑删除
        adminUserMapper.batchDeleteUsers(ids);
    }

    /**
     * 修改用户状态
     *
     * @param id     用户ID
     * @param status 状态
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void updateUserStatus(Long id, String status) {
        // 检查用户是否存在
        User user = this.getById(id);
        if (user == null || "deleted".equals(user.getStatus())) {
            throw new BusinessException("用户不存在");
        }
        
        // 检查状态值是否合法
        if (!status.equals("active") && !status.equals("pending_deletion") 
                && !status.equals("disabled") && !status.equals("inactive")) {
            throw new BusinessException("状态值不合法");
        }
        
        // 更新用户状态
        user.setStatus(status);
        user.setUpdateTime(LocalDateTime.now());
        this.updateById(user);
    }

    /**
     * 批量修改用户状态
     *
     * @param ids    用户ID列表
     * @param status 状态
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void batchUpdateUsersStatus(List<Long> ids, String status) {
        if (ids == null || ids.isEmpty()) {
            return;
        }
        
        // 检查状态值是否合法
        if (!status.equals("active") && !status.equals("pending_deletion") 
                && !status.equals("disabled") && !status.equals("inactive")) {
            throw new BusinessException("状态值不合法");
        }
        
        // 批量更新用户状态
        List<User> users = this.listByIds(ids);
        if (users == null || users.isEmpty()) {
            throw new BusinessException("未找到有效用户");
        }
        
        LocalDateTime now = LocalDateTime.now();
        users.forEach(user -> {
            if (!"deleted".equals(user.getStatus())) {
                user.setStatus(status);
                user.setUpdateTime(now);
            }
        });
        
        this.updateBatchById(users);
    }
} 