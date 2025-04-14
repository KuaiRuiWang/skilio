package com.winter.socket.pojo;

import com.alibaba.fastjson.JSON;
import lombok.Data;

@Data
public class Response {
    private ResponseType type;
    private ResponseErrorCode errcode;
    private String msg;
    private Object data;

    private Response(){
        super();
    }

    public Response success(ResponseType type, Object data){
        this.type = type;
        this.data = data;
        return this;
    }

    public Response success(ResponseType type){
        this.type = type;
        return this;
    }

    public Response fail(ResponseErrorCode errcode, String msg){
        this.errcode = errcode;
        this.msg = msg;
        return this;
    }

    public String toString(){
        return JSON.toJSONString(this);
    }
}
