package com.hnuit.skilio.server.web.admin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.server.web.admin.pojo.entity.Category;
import com.hnuit.skilio.server.web.admin.pojo.vo.CategoryVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/**
 * 分类Mapper接口
 */
@Mapper
public interface CategoryMapper extends BaseMapper<Category> {
    
    /**
     * 分页查询分类列表（包含技能数量）
     * @param page 分页对象
     * @param name 分类名称关键字
     * @param status 状态
     * @return 分页结果
     */
    Page<CategoryVO> getCategoryPage(Page<CategoryVO> page, 
                                     @Param("name") String name, 
                                     @Param("status") Integer status);
    
    /**
     * 获取分类详情（包含技能数量）
     * @param id 分类ID
     * @return 分类详情
     */
    CategoryVO getCategoryById(@Param("id") Long id);
    
    /**
     * 查询分类下是否有技能课程
     * @param categoryId 分类ID
     * @return 技能数量
     */
    int countSkillsByCategoryId(@Param("categoryId") Long categoryId);
} 