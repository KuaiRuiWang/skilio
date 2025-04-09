package com.hnuit.skilio.server.web.common.service.impl;

import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.exception.FileException;
import com.hnuit.skilio.common.utils.MinIOUtils;
import com.hnuit.skilio.server.web.common.service.FolderService;
import io.minio.Result;
import io.minio.messages.Item;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 文件夹操作服务实现类
 */
@Service
@Slf4j
public class FolderServiceImpl implements FolderService {

    @Override
    public boolean createFolder(String folderPath) {
        try {
            // 确保路径以"/"结尾
            if (!folderPath.endsWith("/")) {
                folderPath = folderPath + "/";
            }
            
            // 检查路径是否已存在
            if (MinIOUtils.isFolderExist(MinIOUtils.bucketName, folderPath)) {
                log.info("文件夹已存在: {}", folderPath);
                return true;
            }
            
            // 创建目录
            MinIOUtils.createDir(MinIOUtils.bucketName, folderPath);
            log.info("成功创建文件夹: {}", folderPath);
            return true;
        } catch (Exception e) {
            log.error("创建文件夹失败: {}", folderPath, e);
            throw new FileException(MessageConstant.CREATE_FOLDER_FAILED);
        }
    }

    @Override
    public List<Map<String, Object>> listFolderContents(String folderPath) {
        try {
            // 确保路径以"/"结尾
            if (!folderPath.endsWith("/") && !folderPath.isEmpty()) {
                folderPath = folderPath + "/";
            }
            
            List<Map<String, Object>> result = new ArrayList<>();
            
            // 获取对象列表
            Iterable<Result<Item>> objects = MinIOUtils.listObjects(MinIOUtils.bucketName, folderPath, false);
            
            for (Result<Item> objectResult : objects) {
                Item item = objectResult.get();
                String objectName = item.objectName();
                
                // 跳过当前文件夹本身
                if (objectName.equals(folderPath)) {
                    continue;
                }
                
                Map<String, Object> objectInfo = new HashMap<>();
                objectInfo.put("name", getNameFromPath(objectName));
                objectInfo.put("path", objectName);
                objectInfo.put("isDirectory", item.isDir());
                objectInfo.put("size", item.size());
                
                if (!item.isDir()) {
                    try {
                        // 获取文件URL（有效期1小时）
                        String url = MinIOUtils.getPresignedObjectUrl(MinIOUtils.bucketName, objectName, 3600);
                        objectInfo.put("url", url);
                    } catch (Exception e) {
                        log.error("获取文件URL失败: {}", objectName, e);
                    }
                }
                
                result.add(objectInfo);
            }
            
            return result;
        } catch (Exception e) {
            log.error("获取文件夹内容失败: {}", folderPath, e);
            throw new FileException(MessageConstant.LIST_FOLDER_FAILED);
        }
    }

    @Override
    public String uploadFileToFolder(MultipartFile file, String folderPath, String fileName) {
        try {
            // 确保路径以"/"结尾
            if (!folderPath.endsWith("/")) {
                folderPath = folderPath + "/";
            }
            
            // 检查路径是否存在，如果不存在则创建
            if (!MinIOUtils.isFolderExist(MinIOUtils.bucketName, folderPath)) {
                MinIOUtils.createDir(MinIOUtils.bucketName, folderPath);
                log.info("创建目标文件夹: {}", folderPath);
            }
            
            // 处理文件名
            if (fileName == null || fileName.trim().isEmpty()) {
                // 如果用户未提供文件名，使用原始文件名
                fileName = file.getOriginalFilename();
            } else {
                // 检查文件名是否包含扩展名，如果没有，则从原始文件名中获取
                if (!fileName.contains(".") && file.getOriginalFilename() != null && file.getOriginalFilename().contains(".")) {
                    String extension = file.getOriginalFilename().substring(file.getOriginalFilename().lastIndexOf("."));
                    fileName = fileName + extension;
                }
            }
            
            // 生成完整的文件路径
            String fullPath = folderPath + fileName;
            log.info("文件上传路径: {}", fullPath);
            
            // 上传文件到 MinIO
            MinIOUtils.uploadFile(MinIOUtils.bucketName, file, fullPath, file.getContentType());
            
            // 生成访问URL
            return MinIOUtils.getPresignedObjectUrl(MinIOUtils.bucketName, fullPath);
        } catch (Exception e) {
            log.error("上传文件到指定文件夹失败: 文件夹={}, 文件名={}", folderPath, fileName, e);
            throw new FileException(MessageConstant.UPLOAD_TO_FOLDER_FAILED);
        }
    }
    
    /**
     * 从路径中提取名称
     */
    private String getNameFromPath(String path) {
        if (path.endsWith("/")) {
            path = path.substring(0, path.length() - 1);
        }
        
        int lastSlashIndex = path.lastIndexOf("/");
        if (lastSlashIndex >= 0) {
            return path.substring(lastSlashIndex + 1);
        }
        
        return path;
    }

    @Override
    public boolean deleteFile(String path) {
        try {
            // 检查路径是否存在
            if (!MinIOUtils.isObjectExist(MinIOUtils.bucketName, path)) {
                log.info("文件不存在，无法删除: {}", path);
                return false;
            }
            
            // 如果是文件夹，需要递归删除内部内容
            if (path.endsWith("/")) {
                // 获取文件夹内所有对象
                List<Item> items = MinIOUtils.getAllObjectsByPrefix(MinIOUtils.bucketName, path, true);
                
                // 删除所有子对象
                for (Item item : items) {
                    MinIOUtils.removeFile(MinIOUtils.bucketName, item.objectName());
                    log.info("已删除子文件: {}", item.objectName());
                }
            }
            
            // 删除文件/文件夹本身
            MinIOUtils.removeFile(MinIOUtils.bucketName, path);
            log.info("成功删除: {}", path);
            return true;
        } catch (Exception e) {
            log.error("删除文件/文件夹失败: {}", path, e);
            throw new FileException("删除文件失败: " + e.getMessage());
        }
    }

    @Override
    public Map<String, Object> getFileInfo(String filePath) {
        try {
            Map<String, Object> fileInfo = new HashMap<>();
            
            // 检查路径是否存在
            if (!MinIOUtils.isObjectExist(MinIOUtils.bucketName, filePath)) {
                throw new FileException("文件不存在");
            }
            
            // 获取文件基本信息
            String fileName = getNameFromPath(filePath);
            boolean isDirectory = filePath.endsWith("/");
            
            fileInfo.put("name", fileName);
            fileInfo.put("path", filePath);
            fileInfo.put("isDirectory", isDirectory);
            
            if (!isDirectory) {
                // 获取详细信息
                String statusInfo = MinIOUtils.getFileStatusInfo(MinIOUtils.bucketName, filePath);
                
                // 获取访问URL
                String url = MinIOUtils.getPresignedObjectUrl(MinIOUtils.bucketName, filePath, 3600);
                fileInfo.put("url", url);
                fileInfo.put("statusInfo", statusInfo);
            }
            
            return fileInfo;
        } catch (Exception e) {
            log.error("获取文件信息失败: {}", filePath, e);
            throw new FileException("获取文件信息失败: " + e.getMessage());
        }
    }

    @Override
    public String moveFile(String sourcePath, String targetPath) {
        try {
            // 检查源文件是否存在
            if (!MinIOUtils.isObjectExist(MinIOUtils.bucketName, sourcePath)) {
                throw new FileException("源文件不存在");
            }
            
            // 确保目标路径的父文件夹存在
            String targetDir = targetPath.substring(0, targetPath.lastIndexOf("/") + 1);
            if (!MinIOUtils.isFolderExist(MinIOUtils.bucketName, targetDir)) {
                MinIOUtils.createDir(MinIOUtils.bucketName, targetDir);
                log.info("创建目标文件夹: {}", targetDir);
            }
            
            // 复制到新位置
            MinIOUtils.copyFile(MinIOUtils.bucketName, sourcePath, MinIOUtils.bucketName, targetPath);
            log.info("文件已复制: {} -> {}", sourcePath, targetPath);
            
            // 删除原文件
            MinIOUtils.removeFile(MinIOUtils.bucketName, sourcePath);
            log.info("已删除原文件: {}", sourcePath);
            
            // 返回新文件URL
            return MinIOUtils.getPresignedObjectUrl(MinIOUtils.bucketName, targetPath);
        } catch (Exception e) {
            log.error("移动文件失败: {} -> {}", sourcePath, targetPath, e);
            throw new FileException("移动文件失败: " + e.getMessage());
        }
    }

    @Override
    public String copyFile(String sourcePath, String targetPath) {
        try {
            // 检查源文件是否存在
            if (!MinIOUtils.isObjectExist(MinIOUtils.bucketName, sourcePath)) {
                throw new FileException("源文件不存在");
            }
            
            // 确保目标路径的父文件夹存在
            String targetDir = targetPath.substring(0, targetPath.lastIndexOf("/") + 1);
            if (!MinIOUtils.isFolderExist(MinIOUtils.bucketName, targetDir)) {
                MinIOUtils.createDir(MinIOUtils.bucketName, targetDir);
                log.info("创建目标文件夹: {}", targetDir);
            }
            
            // 复制到新位置
            MinIOUtils.copyFile(MinIOUtils.bucketName, sourcePath, MinIOUtils.bucketName, targetPath);
            log.info("文件已复制: {} -> {}", sourcePath, targetPath);
            
            // 返回新文件URL
            return MinIOUtils.getPresignedObjectUrl(MinIOUtils.bucketName, targetPath);
        } catch (Exception e) {
            log.error("复制文件失败: {} -> {}", sourcePath, targetPath, e);
            throw new FileException("复制文件失败: " + e.getMessage());
        }
    }

    @Override
    public String renameFile(String filePath, String newName) {
        try {
            // 检查文件是否存在
            if (!MinIOUtils.isObjectExist(MinIOUtils.bucketName, filePath)) {
                throw new FileException(MessageConstant.FILE_NOT_FOUND);
            }
            
            boolean isDirectory = filePath.endsWith("/");
            String parentPath = "";
            
            // 获取父目录路径
            int lastSlashIndex = filePath.lastIndexOf("/");
            if (lastSlashIndex > 0) {
                parentPath = filePath.substring(0, lastSlashIndex + 1);
            }
            
            // 确保新名称格式正确
            if (isDirectory && !newName.endsWith("/")) {
                newName = newName + "/";
            } else if (!isDirectory && newName.endsWith("/")) {
                newName = newName.substring(0, newName.length() - 1);
            }
            
            // 构建新路径
            String newPath = parentPath + newName;
            
            // 对于文件夹，确保目标路径不存在
            if (MinIOUtils.isObjectExist(MinIOUtils.bucketName, newPath)) {
                throw new FileException("目标路径已存在，无法重命名");
            }
            
            if (isDirectory) {
                // 对于文件夹，需要递归处理所有子项
                List<Item> items = MinIOUtils.getAllObjectsByPrefix(MinIOUtils.bucketName, filePath, true);
                
                // 复制所有子项
                for (Item item : items) {
                    String itemName = item.objectName();
                    // 替换前缀路径
                    String newItemPath = itemName.replace(filePath, newPath);
                    // 复制文件到新位置
                    if (!item.isDir()) {
                        MinIOUtils.copyFile(MinIOUtils.bucketName, itemName, MinIOUtils.bucketName, newItemPath);
                        log.info("复制子文件: {} -> {}", itemName, newItemPath);
                    }
                }
                
                // 创建新文件夹
                MinIOUtils.createDir(MinIOUtils.bucketName, newPath);
                
                // 删除旧文件夹及所有内容
                for (Item item : items) {
                    MinIOUtils.removeFile(MinIOUtils.bucketName, item.objectName());
                }
                
                // 删除根文件夹
                MinIOUtils.removeFile(MinIOUtils.bucketName, filePath);
                
                return newPath;
            } else {
                // 对于文件，直接复制并删除
                MinIOUtils.copyFile(MinIOUtils.bucketName, filePath, MinIOUtils.bucketName, newPath);
                
                // 删除原文件
                MinIOUtils.removeFile(MinIOUtils.bucketName, filePath);
                
                // 返回新文件的URL
                return MinIOUtils.getPresignedObjectUrl(MinIOUtils.bucketName, newPath);
            }
        } catch (FileException e) {
            throw e;
        } catch (Exception e) {
            log.error("重命名文件失败: {} -> {}", filePath, newName, e);
            throw new FileException(MessageConstant.RENAME_FILE_FAILED + ": " + e.getMessage());
        }
    }

    @Override
    public String getFileDownloadUrl(String filePath, Integer expires) {
        try {
            // 检查文件是否存在
            if (!MinIOUtils.isObjectExist(MinIOUtils.bucketName, filePath)) {
                throw new FileException(MessageConstant.FILE_NOT_FOUND);
            }
            
            // 检查是否是文件夹
            if (filePath.endsWith("/")) {
                throw new FileException("不能下载文件夹");
            }
            
            // 如果未指定过期时间，使用默认值（1小时）
            if (expires == null || expires <= 0) {
                expires = 3600;
            }
            
            // 生成下载URL
            return MinIOUtils.getPresignedObjectUrl(MinIOUtils.bucketName, filePath, expires);
        } catch (FileException e) {
            throw e;
        } catch (Exception e) {
            log.error("获取文件下载URL失败: {}", filePath, e);
            throw new FileException(MessageConstant.GET_DOWNLOAD_URL_FAILED + ": " + e.getMessage());
        }
    }
} 