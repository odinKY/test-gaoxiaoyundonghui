package com.example.sports.service;

import com.example.sports.dto.JwtAuthenticationResponse;
import com.example.sports.dto.LoginRequest;
import com.example.sports.dto.RegisterRequest;
import com.example.sports.dto.UserDTO;

/**
 * 认证服务接口
 */
public interface AuthService {

    /**
     * 用户登录
     */
    JwtAuthenticationResponse login(LoginRequest request);

    /**
     * 用户注册
     */
    UserDTO register(RegisterRequest request);

    /**
     * 获取当前登录用户信息
     */
    UserDTO getCurrentUser();

    /**
     * 登出
     */
    void logout();
}
