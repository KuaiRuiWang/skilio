package com.hnuit.skilio.server.web.admin.pojo.dto;

import io.swagger.annotations.ApiModel;
import io.swagger.annotations.ApiModelProperty;
import lombok.Data;

@Data
@ApiModel(description = "员工DTO")
public class EmployeeDTO {
    @ApiModelProperty("ID")
    private Long id;

    @ApiModelProperty("用户名")
    private String username;

    @ApiModelProperty("姓名")
    private String name;

    @ApiModelProperty("密码")
    private String password;

    @ApiModelProperty("手机号")
    private String phone;

    @ApiModelProperty("性别")
    private String sex;

    @ApiModelProperty("邮箱")
    private String email;

    @ApiModelProperty("状态：1启用，0禁用")
    private Integer status;

    @ApiModelProperty("权限级别：0超级管理员，1普通管理员，2员工")
    private Integer permissionLevel;
}
