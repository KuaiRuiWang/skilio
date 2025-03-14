package com.hnuit.skilio.server.infra.basic.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hnuit.skilio.common.enumeration.EmployeeStatus;
import com.hnuit.skilio.common.enumeration.PermissionLevelEnum;
import com.hnuit.skilio.common.exception.EmployeeException;
import com.hnuit.skilio.common.utils.PasswordEncryption;
import com.hnuit.skilio.pojo.dto.EmployeeSignInDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignUpDTO;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.infra.basic.mapper.EmployeeMapper;
import com.hnuit.skilio.server.infra.basic.service.EmployeeService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * 员工服务实现类，实现员工相关的业务逻辑
 */
@Service
public class EmployeeServiceImpl extends ServiceImpl<EmployeeMapper, Employee> implements EmployeeService {

}