package com.hnuit.skilio.common.enumeration;

public enum EmployeeStatus {
    ENABLED("启用",1),
    DISABLED("禁用",0);

    private String description;
    private Integer value;

    EmployeeStatus(String description, Integer value) {
        this.description = description;
        this.value = value;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getValue() {
        return value;
    }

    public void setValue(Integer value) {
        this.value = value;
    }
}
