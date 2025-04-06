package com.hnuit.skilio.common.utils;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeanWrapper;
import org.springframework.beans.BeanWrapperImpl;
import org.springframework.util.CollectionUtils;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 增强型Bean拷贝工具类
 * 扩展Spring的BeanUtils，支持在各种对象类型之间拷贝属性，
 * 包括处理数组、集合和嵌套对象。
 * 
 * 功能说明:
 * 1. 单个对象之间的属性拷贝: copyProperties、copyPropertiesIgnoreNull
 * 2. 列表集合的属性拷贝: copyListProperties、copyListPropertiesIgnoreNull
 * 3. 数组的属性拷贝: copyArrayProperties
 * 4. Map的属性拷贝: copyMapProperties
 */
public class BeanCopyUtils {

    /**
     * 从源对象拷贝属性到目标对象，忽略源对象中的null值属性
     * 适用于: 单个对象的属性拷贝，忽略null值属性
     *
     * @param source 源对象 (任意JavaBean对象)
     * @param target 目标对象 (任意JavaBean对象)
     */
    public static void copyPropertiesIgnoreNull(Object source, Object target) {
        BeanUtils.copyProperties(source, target, getNullPropertyNames(source));
    }

    /**
     * 获取源对象中值为null的属性名数组
     *
     * @param source 源对象
     * @return 包含null值的属性名数组
     */
    private static String[] getNullPropertyNames(Object source) {
        final BeanWrapper src = new BeanWrapperImpl(source);
        java.beans.PropertyDescriptor[] pds = src.getPropertyDescriptors();

        Set<String> emptyNames = new HashSet<>();
        for (java.beans.PropertyDescriptor pd : pds) {
            Object srcValue = src.getPropertyValue(pd.getName());
            if (srcValue == null) {
                emptyNames.add(pd.getName());
            }
        }

        String[] result = new String[emptyNames.size()];
        return emptyNames.toArray(result);
    }

    /**
     * 从源对象拷贝属性到目标类的新实例
     * 适用于: 单个对象的属性拷贝，自动创建目标类实例
     *
     * @param source 源对象 (任意JavaBean对象)
     * @param targetClass 目标类 (必须有无参构造函数)
     * @param <T> 目标类型
     * @return 拷贝属性后的目标类新实例
     */
    public static <T> T copyProperties(Object source, Class<T> targetClass) {
        if (source == null) {
            return null;
        }
        
        try {
            T target = targetClass.getDeclaredConstructor().newInstance();
            BeanUtils.copyProperties(source, target);
            return target;
        } catch (Exception e) {
            throw new RuntimeException("属性拷贝失败", e);
        }
    }

    /**
     * 从源对象拷贝属性到目标类的新实例，忽略源对象中的null值属性
     * 适用于: 单个对象的属性拷贝，自动创建目标类实例，忽略null值属性
     *
     * @param source 源对象 (任意JavaBean对象)
     * @param targetClass 目标类 (必须有无参构造函数)
     * @param <T> 目标类型
     * @return 拷贝属性后的目标类新实例
     */
    public static <T> T copyPropertiesIgnoreNull(Object source, Class<T> targetClass) {
        if (source == null) {
            return null;
        }
        
        try {
            T target = targetClass.getDeclaredConstructor().newInstance();
            copyPropertiesIgnoreNull(source, target);
            return target;
        } catch (Exception e) {
            throw new RuntimeException("属性拷贝失败", e);
        }
    }

    /**
     * 将源对象列表拷贝为目标类型对象列表
     * 适用于: List集合的批量拷贝，自动创建目标类实例列表
     * 示例: List<UserDTO> dtoList = copyListProperties(userList, UserDTO.class);
     *
     * @param sourceList 源对象列表 (List<任意JavaBean>)
     * @param targetClass 目标类 (必须有无参构造函数)
     * @param <S> 源类型
     * @param <T> 目标类型
     * @return 拷贝属性后的目标类型对象列表
     */
    public static <S, T> List<T> copyListProperties(List<S> sourceList, Class<T> targetClass) {
        if (CollectionUtils.isEmpty(sourceList)) {
            return new ArrayList<>();
        }
        
        return sourceList.stream()
                .map(source -> copyProperties(source, targetClass))
                .collect(Collectors.toList());
    }

    /**
     * 将源对象列表拷贝为目标类型对象列表，忽略源对象中的null值属性
     * 适用于: List集合的批量拷贝，自动创建目标类实例列表，忽略null值属性
     * 示例: List<UserDTO> dtoList = copyListPropertiesIgnoreNull(userList, UserDTO.class);
     *
     * @param sourceList 源对象列表 (List<任意JavaBean>)
     * @param targetClass 目标类 (必须有无参构造函数)
     * @param <S> 源类型
     * @param <T> 目标类型
     * @return 拷贝属性后的目标类型对象列表
     */
    public static <S, T> List<T> copyListPropertiesIgnoreNull(List<S> sourceList, Class<T> targetClass) {
        if (CollectionUtils.isEmpty(sourceList)) {
            return new ArrayList<>();
        }
        
        return sourceList.stream()
                .map(source -> copyPropertiesIgnoreNull(source, targetClass))
                .collect(Collectors.toList());
    }

    /**
     * 将源对象数组拷贝为目标类型对象数组
     * 适用于: 数组的批量拷贝，自动创建目标类实例数组
     * 示例: UserDTO[] dtoArray = copyArrayProperties(userArray, UserDTO.class);
     *
     * @param sourceArray 源对象数组 (任意JavaBean数组)
     * @param targetClass 目标类 (必须有无参构造函数)
     * @param <S> 源类型
     * @param <T> 目标类型
     * @return 拷贝属性后的目标类型对象数组
     */
    @SuppressWarnings("unchecked")
    public static <S, T> T[] copyArrayProperties(S[] sourceArray, Class<T> targetClass) {
        if (sourceArray == null || sourceArray.length == 0) {
            return (T[]) java.lang.reflect.Array.newInstance(targetClass, 0);
        }
        
        List<T> resultList = Arrays.stream(sourceArray)
                .map(source -> copyProperties(source, targetClass))
                .collect(Collectors.toList());
        
        T[] resultArray = (T[]) java.lang.reflect.Array.newInstance(targetClass, resultList.size());
        return resultList.toArray(resultArray);
    }

    /**
     * 将源Map拷贝为目标类型的Map
     * 适用于: Map集合的批量拷贝，自动创建目标类实例Map
     * 示例: Map<KeyDTO, ValueDTO> dtoMap = copyMapProperties(map, KeyDTO.class, ValueDTO.class);
     *
     * @param sourceMap 源Map (Map<任意JavaBean, 任意JavaBean>)
     * @param keyClass 目标键类 (必须有无参构造函数)
     * @param valueClass 目标值类 (必须有无参构造函数)
     * @param <SK> 源键类型
     * @param <SV> 源值类型
     * @param <TK> 目标键类型
     * @param <TV> 目标值类型
     * @return 拷贝属性后的目标类型Map
     */
    public static <SK, SV, TK, TV> Map<TK, TV> copyMapProperties(
            Map<SK, SV> sourceMap, 
            Class<TK> keyClass, 
            Class<TV> valueClass) {
        if (sourceMap == null || sourceMap.isEmpty()) {
            return new HashMap<>();
        }
        
        Map<TK, TV> resultMap = new HashMap<>(sourceMap.size());
        sourceMap.forEach((key, value) -> {
            TK targetKey = key instanceof String ? (TK) key : copyProperties(key, keyClass);
            TV targetValue = copyProperties(value, valueClass);
            resultMap.put(targetKey, targetValue);
        });
        
        return resultMap;
    }
} 