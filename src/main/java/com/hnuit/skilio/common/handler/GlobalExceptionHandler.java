package com.hnuit.skilio.common.handler;

import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.exception.TokenInvalidException;
import com.hnuit.skilio.common.exception.base.BaseException;
import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.common.service.EmailService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import javax.annotation.Resource;
import java.sql.SQLIntegrityConstraintViolationException;

@RestControllerAdvice
@Slf4j
public class GlobalExceptionHandler {

    @Resource
    private EmailService emailService;

    @Value("${skilio.exceptionEmail}")
    private String exceptionEmail;


    /**
     * 捕获业务异常
     * @param ex
     * @return
     */
    @ExceptionHandler
    public Result exceptionHandler(BaseException ex){
        log.error("异常信息：{}", ex.getDefaultMessage());
        return Result.error(ex.getDefaultMessage());
    }

    @ExceptionHandler
    public Result exceptionHandler(RuntimeException ex){
        log.error("异常信息：{}", ex.getMessage());
        //发送异常邮件
        emailService.sendExceptionEmail(exceptionEmail, ex.getMessage());
        return Result.error(MessageConstant.UNKNOWN_ERROR);
    }


    /**
     * 处理Token无效异常
     * @param ex
     * @return
     */
    @ExceptionHandler
    @ResponseStatus(HttpStatus.UNAUTHORIZED)
    public Result exceptionHandler(TokenInvalidException ex){
        log.error("Token无效异常：{}", ex.getDefaultMessage());
        return Result.error(ex.getDefaultMessage());
    }

    /**
     * 处理SQL异常
     * @param ex
     * @return
     */
    @ExceptionHandler
    public Result exceptionHandler(SQLIntegrityConstraintViolationException ex) {
        String message = ex.getMessage();
        if(message.contains("Duplicate entry")){
            String [] split = message.split(" ");
            String username= split[2];
            String ResMsg=username + MessageConstant.ALREADY_EXISTS;
            return Result.error(ResMsg);
        }else {
            return Result.error(MessageConstant.UNKNOWN_ERROR);
        }
    }
}
