package com.hnuit.skilio.server.web.common.service;

import com.hnuit.skilio.server.web.common.pojo.vo.DateVO;
import org.springframework.web.multipart.MultipartFile;

public interface CommonService {
    String uploadImage(MultipartFile file);

    String uploadVideo(MultipartFile file);

    DateVO getTodayDate();
}
