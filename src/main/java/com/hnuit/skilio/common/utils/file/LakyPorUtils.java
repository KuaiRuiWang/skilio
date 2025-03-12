package com.hnuit.skilio.common.utils.file;

import com.alibaba.fastjson2.JSONObject;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.apache.http.HttpEntity;
import org.apache.http.client.methods.CloseableHttpResponse;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.ContentType;
import org.apache.http.entity.StringEntity;
import org.apache.http.entity.mime.MultipartEntityBuilder;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.util.EntityUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;

@AllArgsConstructor
@Data
public class LakyPorUtils {

    private String host;

    private String port;

    private String email;

    private String password;

    // 创建HttpClient对象

    public String getToken() throws IOException {
        CloseableHttpClient httpClient = HttpClients.createDefault();
        // 创建HttpPost对象
        HttpPost post = new HttpPost("http://"+host+":"+port+"/api/v1/tokens");
        // 生成JSON格式数据
        JSONObject jsonObject = new JSONObject();
        jsonObject.put("email", email);
        jsonObject.put("password",password);
        // 生成请求体 传入数据 指定编码方式，数据格式
        StringEntity stringEntity = new StringEntity(jsonObject.toString());
        stringEntity.setContentEncoding("utf-8");
        stringEntity.setContentType("application/json");
        post.setEntity(stringEntity);
        // 调用HttpClient的execute方法发送请求
        CloseableHttpResponse response = httpClient.execute(post);
        // 获取服务端返回的数据
        HttpEntity responseEntity = response.getEntity();
        String body = EntityUtils.toString(responseEntity);
        //System.out.println(body);
        //提取body获得token
        JSONObject jsonObject1 = JSONObject.parseObject(body);
        JSONObject dataJson = jsonObject1.getJSONObject("data");
        String token = dataJson.getString("token");
        System.out.println("token: " + token);
        response.close();
        httpClient.close();
        return token;
    }



    // 在 upload 方法中
    public String upload(MultipartFile file) throws IOException {
        String token = getToken();
        // 创建临时文件
        File convFile = File.createTempFile("temp", file.getOriginalFilename());
        // 将 MultipartFile 内容写入临时文件
        file.transferTo(convFile);
        CloseableHttpClient httpClient = HttpClients.createDefault();
        HttpPost post = new HttpPost("http://" + host + ":" + port + "/api/v1/upload");
        MultipartEntityBuilder builder = MultipartEntityBuilder.create();
        builder.addBinaryBody("file", convFile, ContentType.DEFAULT_BINARY, convFile.getName());
        HttpEntity multipart = builder.build();
        post.setEntity(multipart);
        post.setHeader("Authorization", "Bearer " + token);
        post.setHeader("Accept", "application/json");
        post.setHeader("Content-Type", multipart.getContentType().getValue());

        CloseableHttpResponse response = httpClient.execute(post);
        HttpEntity responseEntity = response.getEntity();
        String body = EntityUtils.toString(responseEntity);
        JSONObject bodyJsonObject = JSONObject.parseObject(body);
        JSONObject dataJson = bodyJsonObject.getJSONObject("data");
        JSONObject linkJson = dataJson.getJSONObject("links");
        String url = linkJson.getString("url");
        System.out.println("Upload response: " + url);
        return url;
    }

}
