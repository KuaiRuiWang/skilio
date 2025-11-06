package com.hnuit.YOUR_JWT_SECRETaiagent.interceptor;


import com.hnuit.YOUR_JWT_SECRETaiagent.constant.JwtClaimsConstant;
import com.hnuit.YOUR_JWT_SECRETaiagent.context.BaseContext;
import com.hnuit.YOUR_JWT_SECRETaiagent.properties.JwtProperties;
import com.hnuit.YOUR_JWT_SECRETaiagent.util.JwtUtil;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.method.HandlerMethod;
import org.springframework.web.servlet.HandlerInterceptor;


/**
 * jwt令牌校验的拦截器
 */
@Component
@Slf4j
public class JwtTokenUseInterceptor implements HandlerInterceptor {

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
    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws Exception {

        log.info("JwtTokenUseInterceptor拦截请求: {}", request.getRequestURI());

        // 判断当前拦截到的是Controller的方法还是其他资源
        if (!(handler instanceof HandlerMethod)) {
            // 当前拦截到的不是动态方法，直接放行
            log.info("不是Controller方法，直接放行");
            return true;
        }

        // 1、从请求头中获取令牌（尝试多种可能的请求头名称）
        String userTokenName = jwtProperties.getWxTokenName();
        log.info("配置的用户token名称: {}", userTokenName);

        String token = request.getHeader(userTokenName);
        log.info("从请求头[{}]中获取token: {}", userTokenName, token);

        // 如果没有找到，尝试其他可能的请求头名称
        if (token == null || token.isEmpty()) {
            token = request.getHeader("Authorization");
            log.info("从Authorization头中获取token: {}", token);
            // 可能带有Bearer前缀，去掉
            if (token != null && token.startsWith("Bearer ")) {
                token = token.substring(7);
                log.info("去除Bearer前缀后的token: {}", token);
            }
        }

        // 如果没有找到，尝试其他常用头名称
        if (token == null || token.isEmpty()) {
            token = request.getHeader("token");
            log.info("从token头中获取token: {}", token);
        }

        // 如果还是没找到，尝试从请求参数获取
        if (token == null || token.isEmpty()) {
            token = request.getParameter("token");
            log.info("从请求参数中获取token: {}", token);
        }

        // 如果还是没找到，尝试从Cookie中获取
        if (token == null || token.isEmpty()) {
            Cookie[] cookies = request.getCookies();
            if (cookies != null) {
                log.info("开始从Cookie中查找token");
                for (Cookie cookie : cookies) {
                    log.info("检查Cookie: {}={}", cookie.getName(), cookie.getValue());
                    if ("token".equals(cookie.getName()) || "authentication".equals(cookie.getName())) {
                        token = cookie.getValue();
                        log.info("从Cookie[{}]中获取到token: {}", cookie.getName(), token);
                        break;
                    }
                }
            } else {
                log.info("请求中没有Cookie");
            }
        }

        // 如果token仍然为空，返回401
        if (token == null || token.isEmpty()) {
            log.error("未找到有效的token");
            response.setStatus(401);
            return false;
        }

        // 2、校验令牌
        try {
            log.info("开始校验jwt token: {}", token);
            Claims claims = JwtUtil.parseJWT(jwtProperties.getUserSecretKey(), token);
            Long userId = Long.valueOf(claims.get(JwtClaimsConstant.USER_ID).toString());
            log.info("JWT校验成功，当前用户id：{}", userId);
            // 设置线程变量
            BaseContext.setCurrentId(userId);
            // 3、通过，放行
            return true;
        } catch (Exception ex) {
            log.error("JWT验证失败: {}", ex.getMessage(), ex);
            // 4、不通过，响应401状态码
            response.setStatus(401);
            return false;
        }
    }
}
