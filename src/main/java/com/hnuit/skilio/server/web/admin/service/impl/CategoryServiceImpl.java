package com.hnuit.skilio.server.web.admin.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.hnuit.skilio.common.exception.BusinessException;
import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.server.web.admin.mapper.CategoryMapper;
import com.hnuit.skilio.server.web.admin.pojo.dto.CategoryDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.CategoryPageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.entity.Category;
import com.hnuit.skilio.server.web.admin.pojo.vo.CategoryVO;
import com.hnuit.skilio.server.web.admin.service.CategoryService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.Resource;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * 分类服务实现类
 */
@Service
@Slf4j
public class CategoryServiceImpl implements CategoryService {

    @Resource
    private CategoryMapper categoryMapper;

    /**
     * 分页查询分类
     */
    @Override
    public PageResult pageQuery(CategoryPageQueryDTO categoryPageQueryDTO) {
        log.info("分页查询分类：{}", categoryPageQueryDTO);
        
        // 创建分页对象
        Page<CategoryVO> page = new Page<>(
                categoryPageQueryDTO.getPage(),
                categoryPageQueryDTO.getPageSize()
        );
        
        // 执行分页查询
        Page<CategoryVO> pageResult = categoryMapper.getCategoryPage(
                page,
                categoryPageQueryDTO.getName(),
                categoryPageQueryDTO.getStatus()
        );
        
        // 返回分页结果
        return new PageResult(
<<<<<<< HEAD
                (int)categoryPageQueryDTO.getPage(),
                (int)categoryPageQueryDTO.getPageSize(),
=======
                (int) pageResult.getCurrent(),
                (int) pageResult.getSize(),
>>>>>>> 40e29b160a221435004ff37154f107f2c57e17b2
                pageResult.getTotal(),
                pageResult.getRecords()
        );
    }

    /**
     * 根据ID查询分类详情
     */
    @Override
    public CategoryVO getById(Long id) {
        log.info("根据ID查询分类详情：{}", id);
        return categoryMapper.getCategoryById(id);
    }

    /**
     * 新增分类
     */
    @Override
    @Transactional
    public void save(CategoryDTO categoryDTO) {
        log.info("新增分类：{}", categoryDTO);
        
        // 将DTO转换为实体类
        Category category = new Category();
        BeanUtils.copyProperties(categoryDTO, category);
        
        // 默认启用状态
        if (category.getStatus() == null) {
            category.setStatus(1); // 1表示启用
        }
        
        // MyBatis-Plus会自动使用雪花算法生成ID (通过@TableId注解)
        
        // 插入数据库
        categoryMapper.insert(category);
    }

    /**
     * 修改分类
     */
    @Override
    @Transactional
    public void update(CategoryDTO categoryDTO) {
        log.info("修改分类：{}", categoryDTO);
        
        // 检查分类是否存在
        Category existingCategory = categoryMapper.selectById(categoryDTO.getId());
        if (existingCategory == null) {
            throw new BusinessException("分类不存在");
        }
        
        // 将DTO转换为实体类
        Category category = new Category();
        BeanUtils.copyProperties(categoryDTO, category);
        
        // 更新数据库
        categoryMapper.updateById(category);
    }

    /**
     * 启用/禁用分类
     */
    @Override
    @Transactional
    public void updateStatus(Long id, Integer status) {
        log.info("更新分类状态：id={}, status={}", id, status);
        
        // 检查分类是否存在
        Category category = categoryMapper.selectById(id);
        if (category == null) {
            throw new BusinessException("分类不存在");
        }
        
        // 更新状态
        category.setStatus(status);
        categoryMapper.updateById(category);
    }

    /**
     * 删除分类
     */
    @Override
    @Transactional
    public void delete(Long id) {
        log.info("删除分类：{}", id);
        
        // 检查分类是否存在
        Category category = categoryMapper.selectById(id);
        if (category == null) {
            throw new BusinessException("分类不存在");
        }
        
        // 检查是否有关联技能课程
        int count = categoryMapper.countSkillsByCategoryId(id);
        if (count > 0) {
            throw new BusinessException("该分类下有关联的技能课程，无法删除");
        }
        
        // 删除分类
        categoryMapper.deleteById(id);
    }

    /**
     * 获取所有分类列表
     * @return 所有可用的分类列表
     */
    @Override
    public List<CategoryVO> listAllCategories() {
        log.info("获取所有分类列表");
        
        // 查询所有状态为启用的分类
        LambdaQueryWrapper<Category> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Category::getStatus, 1); // 1表示启用状态
        wrapper.orderByAsc(Category::getId);
        
        List<Category> categories = categoryMapper.selectList(wrapper);
        
        // 转换为VO对象
        List<CategoryVO> result = new ArrayList<>();
        for (Category category : categories) {
            CategoryVO vo = new CategoryVO();
            vo.setId(category.getId());
            vo.setName(category.getCategoryName());
            vo.setStatus(category.getStatus());
            vo.setCreateTime(category.getCreateTime());
            vo.setUpdateTime(category.getUpdateTime());
            
            // 可以在这里设置技能数量，但不是必须的
            // 如果需要技能数量，可以通过categoryMapper.countSkillsByCategoryId方法获取
            
            result.add(vo);
        }
        
        return result;
    }
} 