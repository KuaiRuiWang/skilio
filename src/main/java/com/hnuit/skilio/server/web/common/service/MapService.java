package com.hnuit.skilio.server.web.common.service;

import com.hnuit.skilio.server.web.common.pojo.dto.LocationDTO;

import java.io.IOException;

public interface MapService {
    String getLocationByLatitudeAndLongitude(LocationDTO locationDTO) throws Exception;
}
