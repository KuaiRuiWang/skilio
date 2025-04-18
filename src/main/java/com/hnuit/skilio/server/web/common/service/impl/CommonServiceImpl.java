package com.hnuit.skilio.server.web.common.service.impl;

import com.hnuit.skilio.common.utils.MinIOUtils;
import com.hnuit.skilio.common.utils.uuid.UUID;
import com.hnuit.skilio.server.web.common.pojo.vo.DateVO;
import com.hnuit.skilio.server.web.common.service.CommonService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.exception.FileException;

@Service
@Slf4j
public class CommonServiceImpl implements CommonService {

    // 图片 MIME 类型白名单
    private static final String[] IMAGE_TYPE = new String[]{
            "image/jpeg",
            "image/png",
            "image/gif",
            "image/webp"
    };

    // 视频 MIME 类型白名单（根据需求扩展）
    private static final String[] VIDEO_TYPE = new String[]{
            "video/mp4",
            "video/quicktime", // mov
            "video/x-msvideo", // avi
            "video/x-matroska" // mkv
    };

    @Value("${skilio.minio.endpoint}")
    private String minioEndpoint;

    @Value("${skilio.minio.bucketName}")
    private String minioBucketName;

    @Override
    public String uploadImage(MultipartFile file) {

        try {
            // 1. 校验文件类型
            if (!isValidType(file.getContentType(), IMAGE_TYPE)) {
                throw new FileException(MessageConstant.ILLEGAL_FILE_TYPE);
            }

            // 2. 构建文件名和存储路径
            String originalFilename = file.getOriginalFilename();
            String suffix = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                suffix = originalFilename.substring(originalFilename.lastIndexOf("."));
            }

            String fileName = UUID.randomUUID() + suffix;
            String imagerPath = "image/" + fileName;

            // 3. 确保avatar目录存在
            if (!MinIOUtils.isFolderExist(MinIOUtils.bucketName, "image/")) {
                MinIOUtils.createDir(MinIOUtils.bucketName, "image/");
            }

            // 4. 上传文件到MinIO
            MinIOUtils.uploadFile(MinIOUtils.bucketName, file, imagerPath, file.getContentType());

            // 5. 生成访问URL - 使用配置文件中的参数构建URL
            // 4. 生成访问URL
            return minioEndpoint + "/" + minioBucketName + "/" + imagerPath;
        } catch (Exception e) {
            e.printStackTrace();
            throw new FileException(MessageConstant.UPLOAD_FAILED);
        }
    }

    @Override
    public String uploadVideo(MultipartFile file) {
        try {
            // 1. 校验视频类型
            if (!isValidType(file.getContentType(), VIDEO_TYPE)) {
                throw new FileException(MessageConstant.ILLEGAL_VIDEO_FORMAT);
            }
            // 2. 构建存储路径（使用video根目录）
            String filePath = buildFilePath(file.getOriginalFilename(), "video/");
            // 3. 上传到MinIO（可单独配置视频存储策略）
            MinIOUtils.uploadFile(MinIOUtils.bucketName, file, filePath, file.getContentType());
            // 4. 生成访问URL
            return MinIOUtils.getPresignedObjectUrl(MinIOUtils.bucketName, filePath);
        } catch (Exception e) {
            e.printStackTrace();
            throw new FileException(MessageConstant.VIDEO_UPLOAD_FAILED + ": " + e.getMessage());
        }
    }

    @Override
    public DateVO getTodayDate() {
        try {
            LocalDate today = LocalDate.now();
            int monthValue = today.getMonthValue();
            int dayValue = today.getDayOfMonth();
            return new DateVO(monthValue, dayValue);
        } catch (Exception e) {
            e.printStackTrace();
            throw new FileException(MessageConstant.GET_DATE_FAILED);
        }
    }

    /**
     * 校验文件类型
     */
    private boolean isValidType(String contentType,String[] types) {
        if (contentType == null) return false;
        for (String type : types) {
            if (type.equals(contentType)) {
                return true;
            }
        }
        return false;
    }

    /**
     * 构建文件存储路径
     */
    private String buildFilePath(String originalFilename,String rootDir) throws Exception {
        // 1. 确保根目录存在
        if (!MinIOUtils.isFolderExist(MinIOUtils.bucketName, rootDir)) {
            MinIOUtils.createDir(MinIOUtils.bucketName, rootDir);
        }

        // 2. 创建日期目录
        String dateDir = LocalDate.now()
                .format(DateTimeFormatter.ofPattern("yyyy-MM-dd")) + "/";
        String fullDirPath = rootDir + dateDir;
        if (!MinIOUtils.isFolderExist(MinIOUtils.bucketName, fullDirPath)) {
            MinIOUtils.createDir(MinIOUtils.bucketName, fullDirPath);
        }

        // 3. 生成随机文件名
        String suffix = "";
        if (originalFilename != null && originalFilename.contains(".")) {
            suffix = originalFilename.substring(originalFilename.lastIndexOf("."));
        }
        return fullDirPath + UUID.randomUUID() + suffix;
    }
}
