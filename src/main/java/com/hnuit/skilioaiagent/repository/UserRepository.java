package com.hnuit.YOUR_JWT_SECRETaiagent.repository;

import com.baomidou.mybatisplus.extension.repository.CrudRepository;
import com.hnuit.YOUR_JWT_SECRETaiagent.entity.pojo.User;
import com.hnuit.YOUR_JWT_SECRETaiagent.mapper.UserMapper;
import org.springframework.stereotype.Component;

@Component
public class UserRepository extends CrudRepository<UserMapper, User> {
} 