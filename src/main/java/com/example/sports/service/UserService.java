package com.example.sports.service;

import com.example.sports.dto.UserDTO;

import java.util.List;

/**
 * 用户服务接口
 */
public interface UserService {

    /**
     * 获取所有用户
     */
    List<UserDTO> getAllUsers();

    /**
     * 根据 ID 获取用户
     */
    UserDTO getUserById(Integer id);

    /**
     * 创建用户
     */
    UserDTO createUser(UserDTO userDTO);

    /**
     * 更新用户
     */
    UserDTO updateUser(Integer id, UserDTO userDTO);

    /**
     * 删除用户
     */
    void deleteUser(Integer id);

    /**
     * 重置密码
     */
    void resetPassword(Integer id, String newPassword);

    /**
     * 搜索用户
     */
    List<UserDTO> searchUsers(String keyword);

    /**
     * 获取当前登录用户信息
     */
    UserDTO getCurrentUser();

    /**
     * 更新个人信息
     */
    UserDTO updateProfile(UserDTO userDTO);
    
    /**
     * 修改密码
     */
    void changePassword(String oldPassword, String newPassword);
}
