package com.hnuit.skilio.server.web.wxUser.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.infra.basic.entity.SkillcoinRecords;
import com.hnuit.skilio.server.web.wxUser.service.SkillcoinDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;

/**
 * <p>
 * 技能币交易记录控制器
 * </p>
 *
 * @author Gemini
 * @since 2024-05-19
 */
@RestController
@RequestMapping("/wxUser/skillcoin")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "技能币接口", description = "用于客户端用户的技能币查询")
public class SkillcoinController {

    private final SkillcoinDomainService skillcoinDomainService;

    /**
     * 获取当前用户的技能币交易记录
     * @return 交易记录列表
     */
    @GetMapping("/records")
    @Operation(summary = "获取当前用户技能币交易记录", description = "查询当前登录用户的所有技能币收支明细")
    public Result<List<SkillcoinRecords>> getCurrentUserSkillcoinRecords() {
        log.info("请求获取当前用户技能币交易记录");
        List<SkillcoinRecords> records = skillcoinDomainService.getCurrentUserSkillcoinRecords();
        return Result.success(records);
    }

    /**
     * 获取当前用户的技能币余额
     * @return 技能币余额
     */
    @GetMapping("/balance")
    @Operation(summary = "获取当前用户技能币余额", description = "查询当前登录用户的实时技能币余额")
    public Result<BigDecimal> getCurrentUserSkillcoinBalance() {
        log.info("请求获取当前用户技能币余额");
        BigDecimal balance = skillcoinDomainService.getCurrentUserSkillcoinBalance();
        return Result.success(balance);
    }
} 