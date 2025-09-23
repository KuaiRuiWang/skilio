package com.hnuit.skilio.common.context;

public class BaseContext {

    public static ThreadLocal<Long> threadLocal = new ThreadLocal<>();

    public static ThreadLocal<String> threadLocalToken = new ThreadLocal<>();

    public static void setThreadLocalToken(String token) {
        threadLocalToken.set(token);
    }

    public static String getThreadLocalToken() {
        return threadLocalToken.get();
    }

    public static void removeThreadLocalToken() {
        threadLocalToken.remove();
    }

    public static void setCurrentId(Long id) {
        threadLocal.set(id);
    }

    public static Long getCurrentId() {
        return threadLocal.get();
    }

    public static void removeCurrentId() {
        threadLocal.remove();
    }

}
