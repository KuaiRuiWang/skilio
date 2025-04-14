package com.winter.socket.pojo;

public enum ResponseType {
    CONNECT_SUCCESS("CONNECT_SUCCESS","连接成功"),
    OFFER("OFFER",""),
    ANSWER("ANSWER", ""),
    CANDIDATE("CANDIDATE", "");

    private final String type;
    private final String msg;

    ResponseType(String type, String msg){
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
