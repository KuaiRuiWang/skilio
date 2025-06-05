package com.hnuit.skilio.server.web.user.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.user.pojo.vo.CoinRecordsVO;
import com.hnuit.skilio.server.web.user.service.SkillcoinRecordsDomainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;
import java.util.List;
/**
 * 技能币控制器，处理与课程相关的HTTP请求
 */
@Slf4j
@Tag(name = "网页端技能币管理", description = "网页端技能币相关接口")
@RestController("webSkillcoinRecordsController")
@RequestMapping("/skillcoin/skillcoin")
public class CoinRecordController {


    /**
     * 注入技能币记录领域服务实例，用于调用技能币记录相关的业务逻辑
     */
    @Resource
    private SkillcoinRecordsDomainService skillcoinRecordsDomainService;


    /**
     * 根据用户id查询技能币记录
     *
     * @return
     */
    @Operation(summary = "查询技能币记录", description = "根据用户id查询技能币记录")
    @GetMapping("/myCoinRecords")
    public Result<List<CoinRecordsVO>> getCoinRecordsById() {
        List<CoinRecordsVO> leaningCoursesById = skillcoinRecordsDomainService.getCoinRecordsByUserId();
        return Result.success(leaningCoursesById);
    }
}
