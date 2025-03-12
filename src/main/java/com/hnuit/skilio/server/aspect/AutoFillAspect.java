package com.hnuit.skilio.server.aspect;


import com.hnuit.skilio.server.annotation.AutoFill;
import com.hnuit.skilio.common.constant.AutoFillConstant;
import com.hnuit.skilio.common.context.BaseContext;
import com.hnuit.skilio.common.enumeration.OperationType;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.stereotype.Component;

import java.lang.reflect.Method;
import java.time.LocalDateTime;

/**
 * 自定义切面
 * 实现公共字段填充
 */
@Aspect //切面类
@Component //交给IOC容器进行管理
@Slf4j
public class AutoFillAspect {
    /**
     * 切入点
     */
    @Pointcut("execution(* com.hnuit.skilio.server.mapper.*.*(..)) && @annotation(com.hnuit.skilio.server.annotation.AutoFill)")
    public void autoFillPointCut(){}

    /**
     * 前置通知给公共参数赋值
     */
    @Before("autoFillPointCut()")
    public void autoFill(JoinPoint joinPoint){
        log.info("公共字段开始自动填充");

        //获得当前操作类型
        MethodSignature signature = (MethodSignature) joinPoint.getSignature(); //获得方法签名对象
        AutoFill autoFill = signature.getMethod().getAnnotation(AutoFill.class); //获得方法上的注解对象
        OperationType operationType = autoFill.value(); //获得数据库的操作类型

        //获得被拦截到方法的参数--实体对象
        Object[] args = joinPoint.getArgs();
        if(args==null&&args.length==0){
            return;
        }
        Object Entity = args[0];

        //准备数据
        LocalDateTime now = LocalDateTime.now();
        Long currentId = BaseContext.getCurrentId();

        //根据不同操作类型进行反射
        if(operationType == OperationType.INSERT){
            //为四个公共字段赋值
            try {
                Method setCreateTime = Entity.getClass().getDeclaredMethod(AutoFillConstant.SET_CREATE_TIME, LocalDateTime.class);
                Method setCreateUser = Entity.getClass().getDeclaredMethod(AutoFillConstant.SET_CREATE_USER, Long.class);
                Method setUpdateTime = Entity.getClass().getDeclaredMethod(AutoFillConstant.SET_UPDATE_TIME, LocalDateTime.class);
                Method setUpdateUser = Entity.getClass().getDeclaredMethod(AutoFillConstant.SET_UPDATE_USER, Long.class);
                //通过反射进行设置值
                setCreateTime.invoke(Entity,now);
                setCreateUser.invoke(Entity,currentId);
                setUpdateTime.invoke(Entity,now);
                setUpdateUser.invoke(Entity,currentId);
            } catch (Exception e) {
                e.printStackTrace();
            }
        }else if(operationType == OperationType.UPDATE){
            //为两个公共字段赋值
            try {
                Method setUpdateTime = Entity.getClass().getDeclaredMethod(AutoFillConstant.SET_UPDATE_TIME, LocalDateTime.class);
                Method setUpdateUser = Entity.getClass().getDeclaredMethod(AutoFillConstant.SET_UPDATE_USER, Long.class);
                setUpdateTime.invoke(Entity,now);
                setUpdateUser.invoke(Entity,currentId);
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }

}
