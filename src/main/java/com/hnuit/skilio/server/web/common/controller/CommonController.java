package com.hnuit.skilio.server.web.common.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.common.pojo.vo.DateVO;
import com.hnuit.skilio.server.web.common.service.CommonService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.Resource;
import java.io.IOException;

@Slf4j
@Tag(name = "公共接口",description = "公共接口")
@RestController
@RequestMapping("/common")
public class CommonController {

    @Resource
    private CommonService commonService;

    /**
     * 图片文件上传
     * @param file
     * @return
     */
    @PostMapping("/upload/image")
    @Operation(summary = "图片文件上传", description = "图片文件上传")
    public Result<String> uploadImage(MultipartFile file) throws IOException {
        String url =commonService.uploadImage(file);
        return Result.success(url);
    }

    /**
     * 视频文件上传
     * @param file
     * @return
     */
    @PostMapping("/upload/video")
    @Operation(summary = "视频文件上传", description = "视频文件上传")
    public Result<String> uploadVideo(MultipartFile file) throws IOException {
        String url =commonService.uploadVideo(file);
        return Result.success(url);
    }


    @GetMapping("/getTodayDate")
    @Operation(summary = "获取今日日期", description = "获取今日日期")
    public Result<DateVO> getTodayDate(){
        return Result.success(commonService.getTodayDate());
    }


}