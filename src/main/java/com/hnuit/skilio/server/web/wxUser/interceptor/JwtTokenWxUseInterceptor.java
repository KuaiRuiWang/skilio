package com.hnuit.skilio.server.web.wxUser.interceptor;

import com.hnuit.skilio.common.constant.JwtClaimsConstant;
import com.hnuit.skilio.common.constant.MessageConstant;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.exception.TokenInvalidException;
import com.hnuit.skilio.common.properties.JwtProperties;
import com.hnuit.skilio.common.utils.JwtUtil;
import io.jsonwebtoken.Claims;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.method.HandlerMethod;
import org.springframework.web.servlet.HandlerInterceptor;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

/**
 * jwt令牌校验的拦截器
 */
@Component
@Slf4j
public class JwtTokenWxUseInterceptor implements HandlerInterceptor {

    @Autowired
    private JwtProperties jwtProperties;

    /**
     * 校验jwt
     *
     * @param request
     * @param response
     * @param handler
     * @return
     * @throws Exception
     */
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {

        //System.out.println("当前线程ID为："+Thread.currentThread().getId());

        //判断当前拦截到的是Controller的方法还是其他资源
        if (!(handler instanceof HandlerMethod)) {
            //当前拦截到的不是动态方法，直接放行
            return true;
        }

        //1、从请求头中获取令牌
        String token = request.getHeader(jwtProperties.getWxTokenName());
        log.info("获取请求的url：{}", request.getRequestURI());
        //校验token是否为空
        if (!StringUtils.hasLength(token)) {
            log.info("Token为空");
            throw new TokenInvalidException(MessageConstant.TOKEN_INVALID);
        }

        //2、校验令牌
        try {
            log.info("jwt校验:{}", token);
            Claims claims = JwtUtil.parseJWT(jwtProperties.getWxSecretKey(), token);
            Long userId = Long.valueOf(claims.get(JwtClaimsConstant.USER_ID).toString());
            log.info("当前用户id：{}", userId);
            //设置线程变量
            BaseContext.setCurrentId(userId);
            //3、通过，放行
            return true;
        } catch (Exception ex) {
            //4、不通过，抛出自定义异常
            log.error("Token校验失败: {}", ex.getMessage());
            throw new TokenInvalidException(MessageConstant.TOKEN_INVALID);
        }
    }
}
