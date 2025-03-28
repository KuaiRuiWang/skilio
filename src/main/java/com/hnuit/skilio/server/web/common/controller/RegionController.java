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
import org.springframework.cache.annotation.Cacheable;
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
    @Cacheable(value = "regionCache", key = "'allProvinces'")
    public Result<RegionVO> getAllProvinces() {
        List<Province> provinces = provinceService.list();
        RegionVO regionVO = new RegionVO();
        List<Integer> regionList= new ArrayList<>();
        List<String> textList= new ArrayList<>();
        for (Province province : provinces) {
            regionList.add(province.getId());
            textList.add(province.getName());
        }
        regionVO.setRegion(regionList);
        regionVO.setLabel(textList);
        return Result.success(regionVO);
    }

    /**
     * 根据省份ID获取城市列表
     */
    @Operation(summary = "获取城市列表", description = "根据省份ID获取城市列表")
    @GetMapping("/cities/{provinceId}")
    @Cacheable(value = "regionCache", key = "'citiesByProvinceId:' + #provinceId")
    public Result<RegionVO> getCitiesByProvinceId(
            @Parameter(description = "省份ID") @PathVariable Integer provinceId) {
        List<City> cities = cityService.listByProvinceId(provinceId);
        RegionVO regionVO = new RegionVO();
        List<Integer> regionList= new ArrayList<>();
        List<String> textList= new ArrayList<>();
        for (City city : cities) {
            regionList.add(city.getId());
            textList.add(city.getName());
        }
        regionVO.setRegion(regionList);
        regionVO.setLabel(textList);
        return Result.success(regionVO);
    }

    /**
     * 根据城市ID获取区域列表
     */
    @Operation(summary = "获取区域列表", description = "根据城市ID获取区域列表")
    @GetMapping("/areas/{cityId}")
    @Cacheable(value = "regionCache", key = "'areasByCityId:' + #cityId")
    public Result<RegionVO> getAreasByCityId(
            @Parameter(description = "城市ID") @PathVariable Integer cityId) {
        List<Area> areas = areaService.listByCityId(cityId);
        RegionVO regionVO = new RegionVO();
        List<Integer> regionList= new ArrayList<>();
        List<String> textList= new ArrayList<>();
        for (Area area : areas) {
            regionList.add(area.getId());
            textList.add(area.getName());
        }
        regionVO.setRegion(regionList);
        regionVO.setLabel(textList);
        return Result.success(regionVO);
    }

    /**
     * 根据区域ID获取街道列表
     */
    @Operation(summary = "获取街道列表", description = "根据区域ID获取街道列表")
    @GetMapping("/streets/{areaId}")
    @Cacheable(value = "regionCache", key = "'streetsByAreaId:' + #areaId")
    public Result<RegionVO> getStreetsByAreaId(
            @Parameter(description = "区域ID") @PathVariable Integer areaId) {
        List<Street> streets = streetService.listByAreaId(areaId);
        RegionVO regionVO = new RegionVO();
        List<Integer> regionList= new ArrayList<>();
        List<String> textList= new ArrayList<>();
        for (Street street : streets){
            regionList.add(street.getId());
            textList.add(street.getName());
        }
        regionVO.setRegion(regionList);
        regionVO.setLabel(textList);
        return Result.success(regionVO);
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
        return Result.success(result);
    }
} 