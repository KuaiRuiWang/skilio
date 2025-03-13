package com.hnuit.skilio.server.handler;

import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.exception.base.BaseException;
import com.hnuit.skilio.common.result.Result;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.sql.SQLIntegrityConstraintViolationException;

@RestControllerAdvice
@Slf4j
public class GlobalExceptionHandler {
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
