package com.winter.config;

import com.winter.common.pojo.Response;
import com.winter.common.pojo.ResponseType;
import com.winter.common.pojo.ServiceException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import org.springframework.web.servlet.NoHandlerFoundException;

import javax.servlet.http.HttpServletRequest;

/**
 * 全局控制器异常处理
 * 统一处理应用中所有可能出现的异常，返回规范化的错误响应
 * 确保前端收到友好的错误信息，同时保证异常日志被正确记录
 */
@Slf4j
@ControllerAdvice
public class GlobalControllerAdvice {
    /**
     * 处理所有未明确捕获的异常
     * 作为最后的安全网，确保所有异常都会被捕获并返回通用服务器错误响应
     * 
     * @param ex 捕获到的异常
     * @param request HTTP请求对象
     * @return 统一格式的错误响应
     */
    @ResponseBody
    @ExceptionHandler(value = Exception.class)
    public Response errorHandler(Exception ex, HttpServletRequest request) {
        String uri = request.getRequestURI();
        log.error(uri, ex.getMessage(), ex);
        return Response.failed(ResponseType.SERVER_ERROR);
    }

    /**
     * 处理业务逻辑异常
     * 业务逻辑异常通常是预期内的错误情况，返回服务器错误响应
     *
     * @param e 业务逻辑异常
     * @return 统一格式的错误响应
     */
    @ResponseBody
    @ExceptionHandler(value = ServiceException.class)
    public Response serviceErrorHandler(ServiceException e){
        log.error(e.getMessage());
        return Response.failed(ResponseType.SERVER_ERROR);
    }

    /**
     * 处理HTTP请求方法不支持异常
     * 当客户端使用了不支持的HTTP方法（如GET, POST, PUT等）时触发
     * 
     * @return 方法不支持的错误响应
     */
    @ResponseBody
    @ExceptionHandler(value = HttpRequestMethodNotSupportedException.class)
    public Response notSupported(){
        return Response.failed(ResponseType.NOT_SUPPORTED);
    }

    /**
     * 处理HTTP消息无法读取的异常
     * 通常在请求体格式不正确或者JSON解析失败时触发
     * 
     * @param ex HTTP消息无法读取异常
     * @return 请求格式错误的响应
     */
    @ResponseBody
    @ExceptionHandler(value = HttpMessageNotReadableException.class)
    public Response notReadable(HttpMessageNotReadableException ex){
        log.error(ex.getMessage());
        return Response.failed(ResponseType.NOT_READABLE);
    }

    /**
     * 处理404错误
     * 当请求的资源不存在时触发
     * 
     * @param ex 未找到处理器异常
     * @return 资源未找到的错误响应
     */
    @ResponseBody
    @ExceptionHandler(value = NoHandlerFoundException.class)
    public Response handleNotFound(NoHandlerFoundException ex){
        return Response.failed(ResponseType.NOT_FOUND);
    }

    /**
     * 处理参数校验不通过的异常
     * 当请求参数不符合验证规则（如@Valid注解验证失败）时触发
     * 返回具体的验证错误信息
     * 
     * @param ex 方法参数验证异常
     * @return 包含具体验证错误信息的响应
     */
    @ResponseBody
    @ExceptionHandler(value = MethodArgumentNotValidException.class)
    public Response validateExceptionHandler(MethodArgumentNotValidException ex) {
        String errorMsg = ex.getBindingResult().getFieldError().getDefaultMessage();
//        log.error(errorMsg, ex);
        return Response.failed(errorMsg);
    }

    /**
     * 处理缺少必要请求参数的异常
     * 当请求中缺少必需的参数时触发
     * 
     * @param ex 缺少请求参数异常
     * @return 包含错误信息的响应
     */
    @ResponseBody
    @ExceptionHandler(value = MissingServletRequestParameterException.class)
    public Response validateExceptionHandler(MissingServletRequestParameterException ex) {
        String message = ex.getMessage();
        return Response.failed(message);
    }


    /**
     * 处理参数非法的异常
     * 当提供的参数不符合方法的预期（类型错误或值非法）时触发
     * 
     * @param ex 非法参数异常
     * @return 参数错误的响应
     */
    @ResponseBody
    @ExceptionHandler(value = IllegalArgumentException.class)
    public Response paramsExceptionHandler(IllegalArgumentException ex) {
        String errorMsg = ex.getMessage();
        log.error(errorMsg, ex);
        return Response.failed(ResponseType.PARAMS_ERROR);
    }

    /**
     * 处理文件上传大小超限的异常
     * 当上传的文件大小超过配置的最大值时触发
     * 
     * @param ex 上传大小超限异常
     * @return 文件大小错误的响应
     */
    @ResponseBody
    @ExceptionHandler(value = MaxUploadSizeExceededException.class)
    public Response maxUploadExceptionHandler(MaxUploadSizeExceededException ex) {
        String errorMsg = ex.getMessage();
        log.error(errorMsg, ex);
        return Response.failed("上传文件大小超过3M");
    }
}
