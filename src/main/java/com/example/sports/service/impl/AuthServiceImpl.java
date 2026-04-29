package com.example.sports.service.impl;

import com.example.sports.dto.JwtAuthenticationResponse;
import com.example.sports.dto.LoginRequest;
import com.example.sports.dto.RegisterRequest;
import com.example.sports.dto.UserDTO;
import com.example.sports.entity.Role;
import com.example.sports.entity.User;
import com.example.sports.repository.RoleRepository;
import com.example.sports.repository.UserRepository;
import com.example.sports.security.JwtTokenProvider;
import com.example.sports.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * 认证服务实现类
 */
@Service
public class AuthServiceImpl implements AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public JwtAuthenticationResponse login(LoginRequest request) {
        // 验证用户名密码
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        // 设置认证信息到安全上下文
        SecurityContextHolder.getContext().setAuthentication(authentication);

        // 生成 JWT token
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String token = jwtTokenProvider.generateToken(userDetails);

        // 获取用户信息
        User user = userRepository.findByUsername(request.getUsername()).orElseThrow(
                () -> new RuntimeException("用户不存在")
        );

        if (user.getRole() == null) {
            throw new RuntimeException("用户角色未设置");
        }

        // 返回认证响应
        JwtAuthenticationResponse response = new JwtAuthenticationResponse(
                token,
                user.getUsername(),
                user.getId(),
                user.getRole().getRoleCode(),
                user.getRole().getRoleName()
        );
        response.setRealName(user.getRealName());
        response.setStudentId(user.getStudentId());
        response.setEmail(user.getEmail());
        response.setPhone(user.getPhone());
        return response;
    }

    @Override
    public UserDTO register(RegisterRequest request) {
        // 检查用户名是否已存在
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("用户名已存在");
        }

        // 检查学号是否已存在（如果有）
        if (request.getStudentId() != null && userRepository.existsByStudentId(request.getStudentId())) {
            throw new RuntimeException("学号已存在");
        }

        // 创建用户
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRealName(request.getRealName());
        user.setGender(request.getGender());
        user.setPhone(request.getPhone());
        user.setEmail(request.getEmail());
        user.setStudentId(request.getStudentId());
        user.setStatus(1);

        // 强制设置为学生角色，防止通过注册接口创建管理员
        Role studentRole = roleRepository.findByRoleCode("ROLE_STUDENT")
                .orElseThrow(() -> new RuntimeException("学生角色不存在"));
        user.setRole(studentRole);

        // 保存用户
        User savedUser = userRepository.save(user);

        // 转换为 DTO
        return convertToDTO(savedUser);
    }

    @Override
    public UserDTO getCurrentUser() {
        // 从安全上下文获取当前用户名
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();

        // 查询用户
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        return convertToDTO(user);
    }

    @Override
    public void logout() {
        // 清除安全上下文
        SecurityContextHolder.clearContext();
    }

    /**
     * 将 User 实体转换为 UserDTO
     */
    private UserDTO convertToDTO(User user) {
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setRealName(user.getRealName());
        dto.setGender(user.getGender());
        dto.setPhone(user.getPhone());
        dto.setEmail(user.getEmail());
        dto.setStudentId(user.getStudentId());
        dto.setStatus(user.getStatus());
        dto.setCreateTime(user.getCreateTime());
        dto.setUpdateTime(user.getUpdateTime());

        if (user.getRole() != null) {
            dto.setRoleId(user.getRole().getId());
            dto.setRoleName(user.getRole().getRoleName());
            dto.setRoleCode(user.getRole().getRoleCode());
        }

        if (user.getDepartment() != null) {
            dto.setDeptId(user.getDepartment().getId());
            dto.setDeptName(user.getDepartment().getDeptName());
        }

        return dto;
    }
}
