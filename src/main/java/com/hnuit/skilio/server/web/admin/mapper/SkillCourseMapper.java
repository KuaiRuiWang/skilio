package com.hnuit.skilio.server.web.admin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.server.web.admin.pojo.entity.SkillCourse;
import com.hnuit.skilio.server.web.admin.pojo.vo.SkillCourseVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.SkillStatsVO;
import org.apache.ibatis.annotations.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/**
 * 技能课程Mapper接口
 */
@Repository
public interface SkillCourseMapper extends BaseMapper<SkillCourse> {

    /**
     * 分页查询技能列表（包含用户和分类信息）
     * @param page 分页参数
     * @param searchQuery 搜索关键词
     * @param skillType 技能类型
     * @param categoryId 分类ID
     * @param skillStatus 技能状态
     * @param startDate 开始日期
     * @param endDate 结束日期
     * @param minPrice 最低价格
     * @param maxPrice 最高价格
     * @return 分页结果
     */
    IPage<SkillCourseVO> selectSkillCoursePage(
            Page<SkillCourseVO> page,
            @Param("searchQuery") String searchQuery,
            @Param("skillType") String skillType,
            @Param("categoryId") Long categoryId,
            @Param("skillStatus") String skillStatus,
            @Param("startDate") String startDate,
            @Param("endDate") String endDate,
            @Param("minPrice") Integer minPrice,
            @Param("maxPrice") Integer maxPrice
    );

    /**
     * 根据ID查询技能详情（包含用户和分类信息）
     * @param id 技能ID
     * @return 技能详情
     */
    SkillCourseVO selectSkillCourseById(@Param("id") Long id);

    /**
     * 批量更新技能状态
     * @param ids 技能ID列表
     * @param status 状态值
     * @return 更新行数
     */
    int batchUpdateStatus(@Param("ids") List<Long> ids, @Param("status") Integer status);

    /**
     * 批量更新技能分类
     * @param ids 技能ID列表
     * @param categoryId 分类ID
     * @return 更新行数
     */
    int batchUpdateCategory(@Param("ids") List<Long> ids, @Param("categoryId") Long categoryId);

    /**
     * 批量更新技能价格（固定值）
     * @param ids 技能ID列表
     * @param price 价格值
     * @return 更新行数
     */
    int batchUpdatePriceFixed(@Param("ids") List<Long> ids, @Param("price") BigDecimal price);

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
    List<Map<String, Object>> getTopCategories(@Param("limit") Integer limit);

    /**
     * 获取所有分类选项
     * @return 所有分类列表
     */
    List<Map<String, Object>> getAllCategories();
} 