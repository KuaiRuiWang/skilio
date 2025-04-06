package com.hnuit.skilio.server.web.admin.controller;

import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.result.PageResult;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.JwtUtil;
import com.hnuit.skilio.pojo.dto.EmployeeSignInDTO;
import com.hnuit.skilio.pojo.dto.EmployeeSignUpDTO;
import com.hnuit.skilio.pojo.vo.EmployeeSignInVO;
import com.hnuit.skilio.server.infra.basic.entity.Employee;
import com.hnuit.skilio.server.web.admin.pojo.dto.EmployeePageQueryDTO;
import com.hnuit.skilio.server.web.admin.service.EmployeeDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.HashMap;

/**
 * 员工管理
 */
@RestController("adminEmployeeController")
@RequestMapping("/admin/employee")
@Tag(name = "员工管理", description = "员工管理相关接口")
@Slf4j
public class EmployeeController {

    @Resource
    private EmployeeDomainService employeeService;

    @Resource
    private JwtProperties jwtProperties;

    @PostMapping("/signUp")
    @Operation(summary = "员工注册", description = "员工注册")
    public Result<String> signUp(@RequestBody EmployeeSignUpDTO employeeSignUpDTO) {
        log.info("员工注册{}", employeeSignUpDTO);
        employeeService.signUp(employeeSignUpDTO);
        return Result.success();
    }

    @PostMapping("/signIn")
    @Operation(summary = "员工登录", description = "员工登录")
    public Result<EmployeeSignInVO> signIn(@RequestBody EmployeeSignInDTO employeeSignInDTO){
        log.info("员工登入{}", employeeSignInDTO);
        Employee employee=employeeService.signIn(employeeSignInDTO);
        //生成jwt令牌
        HashMap<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.EMP_ID,employee.getId());
        String jwt = JwtUtil.createJWT(jwtProperties.getAdminSecretKey(), jwtProperties.getAdminTtl(), claims);
        EmployeeSignInVO employeeSignInVO=EmployeeSignInVO.builder()
                .id(employee.getId())
                .name(employee.getName())
                .token(jwt)
                .build();
        return Result.success(employeeSignInVO);
    }
    /**
     * 员工分页查询
     * @param employeePageQueryDTO
     * @return
     */
    @GetMapping("/page")
    @Operation(summary = "员工分页查询", description = "员工分页查询")
    public Result<PageResult> page(EmployeePageQueryDTO employeePageQueryDTO){
        log.info("员工分页查询,参数为：{}",employeePageQueryDTO);
        PageResult pageResult= employeeService.pageQuery(employeePageQueryDTO);
        return Result.success(pageResult);
    }
    /**
     * 员工退出
     * @return
     */
    @PostMapping("/logout")
    @Operation(summary = "员工退出", description = "员工退出")
    public Result<String> logout() {
        return Result.success();
    }
}
