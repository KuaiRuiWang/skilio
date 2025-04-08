package com.hnuit.skilio.server.web.common.controller;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.common.service.FolderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.Resource;
import java.util.List;
import java.util.Map;

@Slf4j
@Tag(name = "文件夹管理接口", description = "MinIO文件夹操作管理相关接口")
@RestController
@RequestMapping("/folder")
public class FolderController {

    @Resource
    private FolderService folderService;

    /**
     * 创建MinIO中的文件夹
     * @param folderPath 文件夹路径，如 "src/icon"
     * @return 创建结果
     */
    @PostMapping("/create")
    @Operation(summary = "创建文件夹", description = "在MinIO中创建指定路径的文件夹")
    public Result<Boolean> createFolder(@RequestParam String folderPath) {
        boolean result = folderService.createFolder(folderPath);
        return Result.success(result);
    }
    
    /**
     * 查看MinIO中的文件夹结构
     * @param folderPath 文件夹路径，不传则查看根目录
     * @return 文件夹内容列表
     */
    @GetMapping("/list")
    @Operation(summary = "查看文件夹结构", description = "查看MinIO中指定路径的文件夹结构")
    public Result<List<Map<String, Object>>> listFolderContents(@RequestParam(required = false, defaultValue = "") String folderPath) {
        List<Map<String, Object>> contents = folderService.listFolderContents(folderPath);
        return Result.success(contents);
    }
    
    /**
     * 上传文件到指定文件夹
     * @param file 要上传的文件
     * @param folderPath 目标文件夹路径，如 "src/icon"
     * @param fileName 自定义文件名（可选），如果不提供则使用原始文件名
     * @return 文件访问URL
     */
    @PostMapping("/upload")
    @Operation(summary = "上传文件到指定文件夹", description = "上传文件到MinIO中指定路径的文件夹，并可指定文件名")
    public Result<String> uploadFileToFolder(
            MultipartFile file,
            @RequestParam String folderPath,
            @RequestParam(required = false) String fileName) {
        String url = folderService.uploadFileToFolder(file, folderPath, fileName);
        return Result.success(url);
    }
    
    /**
     * 删除文件或文件夹
     * @param path 文件或文件夹路径
     * @return 是否删除成功
     */
    @DeleteMapping("/delete")
    @Operation(summary = "删除文件或文件夹", description = "删除MinIO中的文件或文件夹（文件夹会递归删除内部内容）")
    public Result<Boolean> deleteFile(@RequestParam String path) {
        boolean result = folderService.deleteFile(path);
        return Result.success(result);
    }
    
    /**
     * 获取文件信息
     * @param filePath 文件路径
     * @return 文件信息
     */
    @GetMapping("/info")
    @Operation(summary = "获取文件信息", description = "获取MinIO中文件的详细信息")
    public Result<Map<String, Object>> getFileInfo(@RequestParam String filePath) {
        Map<String, Object> fileInfo = folderService.getFileInfo(filePath);
        return Result.success(fileInfo);
    }
    
    /**
     * 移动文件
     * @param sourcePath 源文件路径
     * @param targetPath 目标文件路径
     * @return 新的文件URL
     */
    @PutMapping("/move")
    @Operation(summary = "移动文件", description = "将文件从一个位置移动到另一个位置")
    public Result<String> moveFile(
            @RequestParam String sourcePath,
            @RequestParam String targetPath) {
        String newUrl = folderService.moveFile(sourcePath, targetPath);
        return Result.success(newUrl);
    }
    
    /**
     * 复制文件
     * @param sourcePath 源文件路径
     * @param targetPath 目标文件路径
     * @return 新的文件URL
     */
    @PostMapping("/copy")
    @Operation(summary = "复制文件", description = "将文件从一个位置复制到另一个位置")
    public Result<String> copyFile(
            @RequestParam String sourcePath,
            @RequestParam String targetPath) {
        String newUrl = folderService.copyFile(sourcePath, targetPath);
        return Result.success(newUrl);
    }
    
    /**
     * 重命名文件或文件夹
     * @param filePath 源文件或文件夹路径
     * @param newName 新名称
     * @return 新路径或URL
     */
    @PutMapping("/rename")
    @Operation(summary = "重命名文件或文件夹", description = "对文件或文件夹进行重命名操作")
    public Result<String> renameFile(
            @RequestParam String filePath,
            @RequestParam String newName) {
        String result = folderService.renameFile(filePath, newName);
        return Result.success(result);
    }
    
    /**
     * 获取文件下载URL
     * @param filePath 文件路径
     * @param expires 过期时间（秒），默认3600秒
     * @return 直接下载链接
     */
    @GetMapping("/download")
    @Operation(summary = "获取文件下载URL", description = "获取文件的临时下载链接")
    public Result<String> getFileDownloadUrl(
            @RequestParam String filePath,
            @RequestParam(required = false) Integer expires) {
        String downloadUrl = folderService.getFileDownloadUrl(filePath, expires);
        return Result.success(downloadUrl);
    }
} 