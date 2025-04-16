package com.hnuit.skilio.server.web.admin.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.server.web.admin.mapper.SkillCourseMapper;
import com.hnuit.skilio.server.web.admin.pojo.dto.SkillBatchOperationDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.SkillCourseDTO;
import com.hnuit.skilio.server.web.admin.pojo.dto.SkillCoursePageQueryDTO;
import com.hnuit.skilio.server.web.admin.pojo.entity.SkillCourse;
import com.hnuit.skilio.server.web.admin.pojo.vo.SkillCourseVO;
import com.hnuit.skilio.server.web.admin.pojo.vo.SkillStatsVO;
import com.hnuit.skilio.server.web.admin.service.SkillCourseService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * 技能课程Service实现类
 */
@Service
@Slf4j
public class SkillCourseServiceImpl extends ServiceImpl<SkillCourseMapper, SkillCourse> implements SkillCourseService {

    @Override
    public Page<SkillCourseVO> pageSkillCourses(SkillCoursePageQueryDTO queryDTO) {
        Page<SkillCourseVO> page = new Page<>(queryDTO.getPage(), queryDTO.getPageSize());
        
        // 转换status和type为对应的数据库值
        String skillType = queryDTO.getSkillType();
        String skillStatus = queryDTO.getSkillStatus();
        
        IPage<SkillCourseVO> iPage = baseMapper.selectSkillCoursePage(
                page,
                queryDTO.getSearchQuery(),
                skillType,
                queryDTO.getCategoryId(),
                skillStatus,
                queryDTO.getStartDate(),
                queryDTO.getEndDate(),
                queryDTO.getMinPrice(),
                queryDTO.getMaxPrice()
        );
        
        page.setRecords(iPage.getRecords());
        page.setTotal(iPage.getTotal());
        
        return page;
    }

    @Override
    public SkillCourseVO getSkillCourseById(Long id) {
        return baseMapper.selectSkillCourseById(id);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public boolean addSkillCourse(SkillCourseDTO skillCourseDTO) {
        SkillCourse skillCourse = new SkillCourse();
        
        // 设置类型 (teach -> 1, learn -> 0)
        Integer type = "teach".equals(skillCourseDTO.getType()) ? 1 : 0;
        
        // 设置状态 (默认为待审核)
        Integer status = 0;
        if (skillCourseDTO.getStatus() != null) {
            switch (skillCourseDTO.getStatus()) {
                case "approved":
                    status = 1;
                    break;
                case "rejected":
                    status = 2;
                    break;
                default:
                    status = 0;
            }
        }
        
        // 设置属性值
        skillCourse.setCourseName(skillCourseDTO.getTitle());
        skillCourse.setImageUrl(skillCourseDTO.getCover());
        skillCourse.setType(type);
        skillCourse.setCategoryId(skillCourseDTO.getCategoryId());
        skillCourse.setSkillcoinPrice(skillCourseDTO.getPrice());
        skillCourse.setDescription(skillCourseDTO.getDescription());
        skillCourse.setStatus(status);
        skillCourse.setUserId(skillCourseDTO.getUserId());
        skillCourse.setViewCount(0);
        
        return save(skillCourse);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public boolean updateSkillCourse(SkillCourseDTO skillCourseDTO) {
        if (skillCourseDTO.getId() == null) {
            throw new IllegalArgumentException("技能ID不能为空");
        }
        
        SkillCourse skillCourse = getById(skillCourseDTO.getId());
        if (skillCourse == null) {
            return false;
        }
        
        // 设置类型 (teach -> 1, learn -> 0)
        if (skillCourseDTO.getType() != null) {
            Integer type = "teach".equals(skillCourseDTO.getType()) ? 1 : 0;
            skillCourse.setType(type);
        }
        
        // 设置状态
        if (skillCourseDTO.getStatus() != null) {
            Integer status;
            switch (skillCourseDTO.getStatus()) {
                case "approved":
                    status = 1;
                    break;
                case "rejected":
                    status = 2;
                    break;
                default:
                    status = 0;
            }
            skillCourse.setStatus(status);
        }
        
        // 更新其他字段
        if (skillCourseDTO.getTitle() != null) {
            skillCourse.setCourseName(skillCourseDTO.getTitle());
        }
        if (skillCourseDTO.getCover() != null) {
            skillCourse.setImageUrl(skillCourseDTO.getCover());
        }
        if (skillCourseDTO.getCategoryId() != null) {
            skillCourse.setCategoryId(skillCourseDTO.getCategoryId());
        }
        if (skillCourseDTO.getPrice() != null) {
            skillCourse.setSkillcoinPrice(skillCourseDTO.getPrice());
        }
        if (skillCourseDTO.getDescription() != null) {
            skillCourse.setDescription(skillCourseDTO.getDescription());
        }
        
        return updateById(skillCourse);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public boolean deleteSkillCourse(Long id) {
        return removeById(id);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public boolean updateSkillStatus(Long id, String status, String rejectReason) {
        SkillCourse skillCourse = getById(id);
        if (skillCourse == null) {
            return false;
        }
        
        // 转换状态
        Integer statusValue;
        switch (status) {
            case "approved":
                statusValue = 1;
                break;
            case "rejected":
                statusValue = 2;
                break;
            default:
                statusValue = 0;
        }
        
        skillCourse.setStatus(statusValue);
        
        // TODO: 如果是拒绝状态，可以记录拒绝理由到另一个表中
        
        return updateById(skillCourse);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public boolean batchOperateSkill(SkillBatchOperationDTO batchDTO) {
        if (batchDTO.getIds() == null || batchDTO.getIds().isEmpty()) {
            return false;
        }
        
        String operationType = batchDTO.getOperationType();
        List<Long> ids = batchDTO.getIds();
        
        switch (operationType) {
            case "approve":
                return baseMapper.batchUpdateStatus(ids, 1) > 0;
            case "reject":
                // TODO: 如果需要记录拒绝理由，可以在这里处理
                return baseMapper.batchUpdateStatus(ids, 2) > 0;
            case "delete":
                return removeByIds(ids);
            case "category":
                if (batchDTO.getCategoryId() == null) {
                    throw new IllegalArgumentException("分类ID不能为空");
                }
                return baseMapper.batchUpdateCategory(ids, batchDTO.getCategoryId()) > 0;
            case "price":
                if (batchDTO.getPriceAdjustValue() == null) {
                    throw new IllegalArgumentException("价格调整值不能为空");
                }
                
                if ("fixed".equals(batchDTO.getPriceAdjustMode())) {
                    // 固定值模式
                    return baseMapper.batchUpdatePriceFixed(ids, batchDTO.getPriceAdjustValue()) > 0;
                } else if ("percentage".equals(batchDTO.getPriceAdjustMode())) {
                    // 百分比模式需要先查询每个技能的价格，然后分别计算新价格
                    List<SkillCourse> courses = listByIds(ids);
                    List<SkillCourse> updatedCourses = new ArrayList<>();
                    
                    BigDecimal percentage = batchDTO.getPriceAdjustValue().divide(new BigDecimal("100"), 4, BigDecimal.ROUND_HALF_UP);
                    
                    for (SkillCourse course : courses) {
                        BigDecimal originalPrice = course.getSkillcoinPrice();
                        BigDecimal adjustment = originalPrice.multiply(percentage);
                        BigDecimal newPrice = originalPrice.add(adjustment);
                        
                        // 确保价格不小于0
                        if (newPrice.compareTo(BigDecimal.ZERO) < 0) {
                            newPrice = BigDecimal.ZERO;
                        }
                        
                        course.setSkillcoinPrice(newPrice);
                        updatedCourses.add(course);
                    }
                    
                    return updateBatchById(updatedCourses);
                } else {
                    throw new IllegalArgumentException("价格调整模式无效");
                }
            default:
                throw new IllegalArgumentException("操作类型无效");
        }
    }

    @Override
    public SkillStatsVO getSkillStats() {
        return baseMapper.getSkillStats();
    }

    @Override
    public List<Map<String, Object>> getTopCategories(Integer limit) {
        if (limit == null || limit <= 0) {
            limit = 3; // 默认返回前3名
        }
        return baseMapper.getTopCategories(limit);
    }

    /**
     * 获取所有分类选项
     */
    @Override
    public List<Map<String, Object>> getAllCategories() {
        // 确保返回的id为字符串类型，前端才能正确处理
        List<Map<String, Object>> categories = baseMapper.getAllCategories();
        
        // 将id转换为字符串，避免JavaScript处理时的精度丢失
        if (categories != null) {
            for (Map<String, Object> category : categories) {
                if (category.containsKey("id")) {
                    Object id = category.get("id");
                    // 将id转换为字符串
                    category.put("id", String.valueOf(id));
                }
            }
        }
        
        return categories;
    }
} 