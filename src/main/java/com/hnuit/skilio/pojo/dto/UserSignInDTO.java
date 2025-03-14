package com.hnuit.skilio.pojo.dto;

import lombok.Data;

import java.io.Serializable;

@Data
public class UserSignInDTO implements Serializable {
    private String username;
    private String password;
    private String name;
    private String phone;
    private String email;
    private String sex;
    private String idNumber;
    private String avatar;
}
