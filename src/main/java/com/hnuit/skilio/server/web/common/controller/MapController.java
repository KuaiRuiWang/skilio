package com.hnuit.skilio.server.web.common.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.common.pojo.dto.LocationDTO;
import com.hnuit.skilio.server.web.common.service.MapService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.io.IOException;

@Slf4j
@Tag(name = "地图接口",description = "地图接口")
@RestController
@RequestMapping("/map")
public class MapController {

    @Resource
    private MapService mapService;

    @PostMapping("/getLocationByLatitudeAndLongitude")
    @Operation(summary = "根据经纬度获取地址信息", description = "根据经纬度获取地址信息")
    public Result<String> getLocationByLatitudeAndLongitude(@Parameter(name = "locationDTO", description = "经纬度信息") @RequestBody LocationDTO locationDTO) throws Exception {
        return Result.success(mapService.getLocationByLatitudeAndLongitude(locationDTO));
    }
}
