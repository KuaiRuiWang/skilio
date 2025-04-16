package com.hnuit.skilio.server.web.admin.service;

import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.server.web.admin.pojo.dto.CategoryDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.CategoryPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.vo.CategoryVO;

import java.util.List;

/**
 * 分类服务接口
 */
public interface CategoryService {
    
    /**
     * 分页查询分类
     * @param categoryPageQueryDTO 查询条件
     * @return 分页结果
     */
    PageResult pageQuery(CategoryPageQueryDTO categoryPageQueryDTO);
    
    /**
     * 根据ID查询分类详情
     * @param id 分类ID
     * @return 分类详情
     */
    CategoryVO getById(Long id);
    
    /**
     * 新增分类
     * @param categoryDTO 分类信息
     */
    void save(CategoryDTO categoryDTO);
    
    /**
     * 修改分类
     * @param categoryDTO 分类信息
     */
    void update(CategoryDTO categoryDTO);
    
    /**
     * 启用/禁用分类
     * @param id 分类ID
     * @param status 状态
     */
    void updateStatus(Long id, Integer status);
    
    /**
     * 删除分类
     * @param id 分类ID
     */
    void delete(Long id);

    /**
     * 获取所有分类列表
     * @return 所有可用的分类列表
     */
    List<CategoryVO> listAllCategories();
} 