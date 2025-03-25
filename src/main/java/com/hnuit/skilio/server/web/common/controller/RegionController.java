package com.hnuit.skilio.server.web.common.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.pojo.vo.RegionVO;
import com.hnuit.skilio.server.infra.basic.entity.Area;
import com.hnuit.skilio.server.infra.basic.entity.City;
import com.hnuit.skilio.server.infra.basic.entity.Province;
import com.hnuit.skilio.server.infra.basic.entity.Street;
import com.hnuit.skilio.server.infra.basic.service.AreaService;
import com.hnuit.skilio.server.infra.basic.service.CityService;
import com.hnuit.skilio.server.infra.basic.service.ProvinceService;
import com.hnuit.skilio.server.infra.basic.service.StreetService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 区域信息控制器
 */
@Slf4j
@RestController
@RequestMapping("/region")
@Tag(name = "区域信息接口", description = "区域信息相关接口")
public class RegionController {

    @Resource
    private ProvinceService provinceService;

    @Resource
    private CityService cityService;

    @Resource
    private AreaService areaService;

    @Resource
    private StreetService streetService;

    /**
     * 获取所有省份
     */
    @Operation(summary = "获取所有省份", description = "获取所有省份信息")
    @GetMapping("/provinces")
    public Result<List<RegionVO>> getAllProvinces() {
        List<Province> provinces = provinceService.list();
        List<RegionVO> regionVOS = provinces.stream()
                .map(province -> RegionVO.builder()
                        .value(province.getId())
                        .label(province.getName())
                        .build())
                .collect(Collectors.toList());
        return Result.success(regionVOS);
    }

    /**
     * 根据省份ID获取城市列表
     */
    @Operation(summary = "获取城市列表", description = "根据省份ID获取城市列表")
    @GetMapping("/cities/{provinceId}")
    public Result<List<RegionVO>> getCitiesByProvinceId(
            @Parameter(description = "省份ID") @PathVariable Integer provinceId) {
        List<City> cities = cityService.listByProvinceId(provinceId);
        List<RegionVO> regionVOS = cities.stream()
                .map(city -> RegionVO.builder()
                        .value(city.getId())
                        .label(city.getName())
                        .build())
                .collect(Collectors.toList());
        return Result.success(regionVOS);
    }

    /**
     * 根据城市ID获取区域列表
     */
    @Operation(summary = "获取区域列表", description = "根据城市ID获取区域列表")
    @GetMapping("/areas/{cityId}")
    public Result<List<RegionVO>> getAreasByCityId(
            @Parameter(description = "城市ID") @PathVariable Integer cityId) {
        List<Area> areas = areaService.listByCityId(cityId);
        List<RegionVO> regionVOS = areas.stream()
                .map(area -> RegionVO.builder()
                        .value(area.getId())
                        .label(area.getName())
                        .build())
                .collect(Collectors.toList());
        return Result.success(regionVOS);
    }

    /**
     * 根据区域ID获取街道列表
     */
    @Operation(summary = "获取街道列表", description = "根据区域ID获取街道列表")
    @GetMapping("/streets/{areaId}")
    public Result<List<RegionVO>> getStreetsByAreaId(
            @Parameter(description = "区域ID") @PathVariable Integer areaId) {
        List<Street> streets = streetService.listByAreaId(areaId);
        List<RegionVO> regionVOS = streets.stream()
                .map(street -> RegionVO.builder()
                        .value(street.getId())
                        .label(street.getName())
                        .build())
                .collect(Collectors.toList());
        return Result.success(regionVOS);
    }

    /**
     * 获取完整的省市区街道级联数据
     */
    @Operation(summary = "获取级联数据", description = "获取完整的省市区街道级联数据")
    @GetMapping("/cascade")
    public Result<List<RegionVO>> getCascadeRegions() {
        // 获取所有省份
        List<Province> provinces = provinceService.list();
        List<RegionVO> result = new ArrayList<>();
        
        // 构建省份级联数据
        for (Province province : provinces) {
            RegionVO provinceVO = RegionVO.builder()
                    .value(province.getId())
                    .label(province.getName())
                    .children(new ArrayList<>())
                    .build();
            
            // 获取该省份下的城市
            List<City> cities = cityService.listByProvinceId(province.getId());
            for (City city : cities) {
                RegionVO cityVO = RegionVO.builder()
                        .value(city.getId())
                        .label(city.getName())
                        .children(new ArrayList<>())
                        .build();
                
                // 获取该城市下的区域
                List<Area> areas = areaService.listByCityId(city.getId());
                for (Area area : areas) {
                    RegionVO areaVO = RegionVO.builder()
                            .value(area.getId())
                            .label(area.getName())
                            .children(new ArrayList<>())
                            .build();
                    
                    // 获取该区域下的街道
                    List<Street> streets = streetService.listByAreaId(area.getId());
                    for (Street street : streets) {
                        RegionVO streetVO = RegionVO.builder()
                                .value(street.getId())
                                .label(street.getName())
                                .build();
                        areaVO.getChildren().add(streetVO);
                    }
                    
                    cityVO.getChildren().add(areaVO);
                }
                
                provinceVO.getChildren().add(cityVO);
            }
            
            result.add(provinceVO);
        }
        
        return Result.success(result);
    }
} 