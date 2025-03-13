package com.hnuit.skilio.common.enumeration;

/**
 * 权限等级枚举类
 */
public enum PermissionLevelEnum {
    SUPER_ADMIN(0, "超级管理员"),
    ADMIN(1, "管理员"),
    EMPLOYEE(2, "员工"),
    USER(3, "用户");

    private final int level;
    private final String description;

    PermissionLevelEnum(int level, String description) {
        this.level = level;
        this.description = description;
    }

    public int getLevel() {
        return level;
    }

    public String getDescription() {
        return description;
    }

    /**
     * 根据权限等级获取对应的枚举值
     * @param level 权限等级
     * @return 对应的枚举值
     */
    public static PermissionLevelEnum getByLevel(int level) {
        for (PermissionLevelEnum permissionLevel : PermissionLevelEnum.values()) {
            if (permissionLevel.getLevel() == level) {
                return permissionLevel;
            }
        }
        return null;
    }
}