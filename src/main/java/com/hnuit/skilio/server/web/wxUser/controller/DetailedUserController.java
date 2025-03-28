package com.hnuit.skilio.server.web.wxUser.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.infra.basic.entity.DetailedUser;
import com.hnuit.skilio.server.infra.basic.service.IDetailedUserService;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.DetailedUserVO;
import com.hnuit.skilio.server.web.wxUser.service.DetailedUserDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;

@Slf4j
@Tag(name = "微信用户详细信息管理", description = "微信用户详细信息相关接口")
@RestController("wxDetailedUserController")
@RequestMapping("/wxUser/detailedUser")
public class DetailedUserController {
    @Resource
    private DetailedUserDomainService detailedUserDomainService;

    @Operation(summary = "获取微信用户详细信息", description = "获取微信用户详细信息")
    @GetMapping
    public Result<DetailedUserVO> getDetailedUser() {
        DetailedUserVO detailedUserVO = new DetailedUserVO();
        DetailedUser detailedUser = detailedUserDomainService.getDetailedUser();
        return Result.success(detailedUserVO);
    }
}
