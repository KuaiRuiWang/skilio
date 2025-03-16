package com.hnuit.skilio.server.web.common.service.impl;

import com.hnuit.skilio.common.utils.HttpClientUtil;
import com.hnuit.skilio.server.web.common.pojo.dto.LocationDTO;
import com.hnuit.skilio.server.web.common.service.MapService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.util.UriUtils;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLConnection;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
@Slf4j
public class MapServiceImpl implements MapService {
    /**
     * 百度 AK
     */
    @Value("${skilio.baidu.map.ak}")
    private String AK;

    /**
     * 地理编码 URL
     */
    @Value("${skilio.baidu.map.url}")
    private String ADDRESS_TO_LONGITUDEA_URL;

    /**
     * 逆地理编码 URL
     */
    @Value("${skilio.baidu.map.rurl}")
    private String LONGITUDE_TO_ADDRESS_URL;

    private String URL="https://api.map.baidu.com/reverse_geocoding/v3?";
    @Override
    public String getLocationByLatitudeAndLongitude(LocationDTO locationDTO) throws Exception {
        String lng = locationDTO.getLongitude().toString();
        String lat = locationDTO.getLatitude().toString();
        log.info("经度："+lng+"纬度："+lat);
        Map params = new LinkedHashMap<String, String>();
        params.put("ak", AK);
        params.put("output", "json");
        params.put("coordtype", "wgs84ll");
        params.put("extensions_poi", "1");
        params.put("location",lat+","+lng);
        requestGetAK(URL, params);
        return null;
    }
    /**
     * 默认ak
     * 选择了ak，使用IP白名单校验：
     * 根据您选择的AK已为您生成调用代码
     * 检测到您当前的ak设置了IP白名单校验
     * 您的IP白名单中的IP非公网IP，请设置为公网IP，否则将请求失败
     * 请在IP地址为xxxxxxx的计算发起请求，否则将请求失败
     */
    public void requestGetAK(String strUrl, Map<String, String> param) throws Exception {
        if (strUrl == null || strUrl.length() <= 0 || param == null || param.size() <= 0) {
            return;
        }

        StringBuffer queryString = new StringBuffer();
        queryString.append(strUrl);
        for (Map.Entry<?, ?> pair : param.entrySet()) {
            queryString.append(pair.getKey() + "=");
            //    第一种方式使用的 jdk 自带的转码方式  第二种方式使用的 spring 的转码方法 两种均可
            //    queryString.append(URLEncoder.encode((String) pair.getValue(), "UTF-8").replace("+", "%20") + "&");
            queryString.append(UriUtils.encode((String) pair.getValue(), "UTF-8") + "&");
        }

        if (queryString.length() > 0) {
            queryString.deleteCharAt(queryString.length() - 1);
        }

        java.net.URL url = new URL(queryString.toString());
        System.out.println(queryString.toString());
        URLConnection httpConnection = (HttpURLConnection) url.openConnection();
        httpConnection.connect();

        InputStreamReader isr = new InputStreamReader(httpConnection.getInputStream());
        BufferedReader reader = new BufferedReader(isr);
        StringBuffer buffer = new StringBuffer();
        String line;
        while ((line = reader.readLine()) != null) {
            buffer.append(line);
        }
        reader.close();
        isr.close();
        System.out.println("AK: " + buffer.toString());
    }
}
