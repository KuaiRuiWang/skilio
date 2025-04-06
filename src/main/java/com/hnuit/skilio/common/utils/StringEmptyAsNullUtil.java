package com.hnuit.skilio.common.utils;

import org.springframework.beans.BeanWrapper;
import org.springframework.beans.BeanWrapperImpl;

import java.beans.PropertyDescriptor;
import java.util.HashSet;
import java.util.Set;

/**
 * 处理空字符串转换为null的工具类
 */
public class StringEmptyAsNullUtil {

    /**
     * 将对象中的空字符串字段处理为null
     * @param source 需要处理的对象
     */
    public static void convertEmptyStringsToNull(Object source) {
        if (source == null) {
            return;
        }

        final BeanWrapper src = new BeanWrapperImpl(source);
        PropertyDescriptor[] pds = src.getPropertyDescriptors();

        for (PropertyDescriptor pd : pds) {
            Object value = src.getPropertyValue(pd.getName());
            if (value instanceof String && "".equals(value)) {
                src.setPropertyValue(pd.getName(), null);
            }
        }
    }

    /**
     * 获取对象中空字符串字段的名称
     * @param source 需要处理的对象
     * @return 空字符串字段名数组
     */
    public static String[] getEmptyStringPropertyNames(Object source) {
        final BeanWrapper src = new BeanWrapperImpl(source);
        PropertyDescriptor[] pds = src.getPropertyDescriptors();

        Set<String> emptyNames = new HashSet<>();
        for (PropertyDescriptor pd : pds) {
            Object value = src.getPropertyValue(pd.getName());
            if (value instanceof String && "".equals(value)) {
                emptyNames.add(pd.getName());
            }
        }

        String[] result = new String[emptyNames.size()];
        return emptyNames.toArray(result);
    }
} 