package com.hnuit.YOUR_JWT_SECRETaiagent.repository;

import com.baomidou.mybatisplus.extension.repository.CrudRepository;
import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.SkillCourses;
import com.hnuit.YOUR_JWT_SECRETaiagent.mapper.SkillCoursesMapper;
import org.springframework.stereotype.Component;

@Component
public class SkillCoursesRepository extends CrudRepository<SkillCoursesMapper, SkillCourses> {
} 