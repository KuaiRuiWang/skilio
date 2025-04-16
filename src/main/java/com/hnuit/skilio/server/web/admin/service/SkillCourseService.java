package com.hnuit.skilio.server.web.admin.service;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.IService;
import com.hnuit.skilio.server.web.admin.pojo.dto.SkillBatchOperationDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.SkillCourseDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.SkillCoursePageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.entity.SkillCourse;
import com.hnuit.skilio.server.web.admin.pojo.vo.SkillCourseVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.SkillStatsVO;

import java.util.List;
import java.util.Map;

/**
 * 技能课程Service接口
 */
public interface SkillCourseService extends IService<SkillCourse> {

    /**
     * 分页查询技能列表
     * @param queryDTO 查询条件
     * @return 分页结果
     */
    Page<SkillCourseVO> pageSkillCourses(SkillCoursePageQueryDTO queryDTO);

    /**
     * 获取技能详情
     * @param id 技能ID
     * @return 技能详情
     */
    SkillCourseVO getSkillCourseById(Long id);

    /**
     * 添加技能
     * @param skillCourseDTO 技能信息
     * @return 是否成功
     */
    boolean addSkillCourse(SkillCourseDTO skillCourseDTO);

    /**
     * 更新技能
     * @param skillCourseDTO 技能信息
     * @return 是否成功
     */
    boolean updateSkillCourse(SkillCourseDTO skillCourseDTO);

    /**
     * 删除技能
     * @param id 技能ID
     * @return 是否成功
     */
    boolean deleteSkillCourse(Long id);

    /**
     * 更新技能状态（审核）
     * @param id 技能ID
     * @param status 状态值
     * @param rejectReason 拒绝理由（仅拒绝时需要）
     * @return 是否成功
     */
    boolean updateSkillStatus(Long id, String status, String rejectReason);

    /**
     * 批量操作技能
     * @param batchDTO 批量操作参数
     * @return 是否成功
     */
    boolean batchOperateSkill(SkillBatchOperationDTO batchDTO);

    /**
     * 获取技能统计数据
     * @return 统计数据
     */
    SkillStatsVO getSkillStats();

    /**
     * 获取热门分类统计
     * @param limit 限制数量
     * @return 热门分类列表
     */
    List<Map<String, Object>> getTopCategories(Integer limit);

    /**
     * 获取所有分类选项
     * @return 所有分类列表
     */
    List<Map<String, Object>> getAllCategories();
} 