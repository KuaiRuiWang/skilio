package com.hnuit.skilio.server.web.controller.common;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.common.utils.MinIOUtils;
import com.hnuit.skilio.common.utils.uuid.UUID;
import com.hnuit.skilio.server.web.service.CommonService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.Resource;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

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
}