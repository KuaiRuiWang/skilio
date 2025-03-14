package com.hnuit.skilio.server.web.service;

import org.springframework.web.multipart.MultipartFile;

public interface CommonService {
    String uploadImage(MultipartFile file);

    String uploadVideo(MultipartFile file);

}
