package com.hnuit.skilio.server.web.common.service;

import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.Map;

/**
 * 文件夹操作服务接口
 */
public interface FolderService {
    
    /**
     * 创建文件夹
     * @param folderPath 文件夹路径
     * @return 是否创建成功
     */
    boolean createFolder(String folderPath);
    
    /**
     * 获取文件夹内容列表
     * @param folderPath 文件夹路径
     * @return 文件夹内容列表
     */
    List<Map<String, Object>> listFolderContents(String folderPath);
    
    /**
     * 上传文件到指定文件夹
     * @param file 要上传的文件
     * @param folderPath 目标文件夹路径
     * @param fileName 自定义文件名（可选）
     * @return 文件访问URL
     */
    String uploadFileToFolder(MultipartFile file, String folderPath, String fileName);
    
    /**
     * 删除文件或文件夹
     * @param path 文件或文件夹路径
     * @return 是否删除成功
     */
    boolean deleteFile(String path);
    
    /**
     * 获取文件信息
     * @param filePath 文件路径
     * @return 文件信息
     */
    Map<String, Object> getFileInfo(String filePath);
    
    /**
     * 移动文件
     * @param sourcePath 源文件路径
     * @param targetPath 目标文件路径
     * @return 新的文件URL
     */
    String moveFile(String sourcePath, String targetPath);
    
    /**
     * 复制文件
     * @param sourcePath 源文件路径
     * @param targetPath 目标文件路径
     * @return 新的文件URL
     */
    String copyFile(String sourcePath, String targetPath);
    
    /**
     * 重命名文件或文件夹
     * @param filePath 文件或文件夹路径
     * @param newName 新名称
     * @return 如果是文件则返回新的URL，如果是文件夹则返回新路径
     */
    String renameFile(String filePath, String newName);
    
    /**
     * 获取文件下载URL
     * @param filePath 文件路径
     * @param expires 过期时间（秒）
     * @return 可直接下载的临时URL
     */
    String getFileDownloadUrl(String filePath, Integer expires);
} 