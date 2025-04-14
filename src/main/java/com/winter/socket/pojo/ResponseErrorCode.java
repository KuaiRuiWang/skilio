package com.winter.socket.pojo;

public enum ResponseErrorCode {
    SUCCESS("SUCCESS","成功"),
    FAIL("FAIL","失败");

    private final String type;
    private final String msg;

    ResponseErrorCode(String type, String msg){
        this.type = type;
        this.msg = msg;
    }

    public String getType() {
        return this.type;
    }
    public String getMsg(){
        return this.msg;
    }
}
