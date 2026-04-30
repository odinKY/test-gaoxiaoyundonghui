package com.example.sports.service.impl;

import com.example.sports.dto.UserDTO;
import com.example.sports.entity.Department;
import com.example.sports.entity.Enrollment;
import com.example.sports.entity.RefereeSportsMeet;
import com.example.sports.entity.Role;
import com.example.sports.entity.Score;
import com.example.sports.entity.User;
import com.example.sports.repository.DepartmentRepository;
import com.example.sports.repository.EnrollmentRepository;
import com.example.sports.repository.RefereeSportsMeetRepository;
import com.example.sports.repository.RoleRepository;
import com.example.sports.repository.ScoreRepository;
import com.example.sports.repository.UserRepository;
import com.example.sports.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 用户服务实现类
 */
@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private ScoreRepository scoreRepository;

    @Autowired
    private RefereeSportsMeetRepository refereeSportsMeetRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public List<UserDTO> getAllUsers() {
        List<User> users = userRepository.findAll();
        return users.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public UserDTO getUserById(Integer id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        return convertToDTO(user);
    }

    @Override
    @Transactional
    public UserDTO createUser(UserDTO userDTO) {
        // 检查用户名是否存在
        if (userRepository.existsByUsername(userDTO.getUsername())) {
            throw new RuntimeException("用户名已存在");
        }

        User user = new User();
        user.setUsername(userDTO.getUsername());
        user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
        user.setRealName(userDTO.getRealName());
        user.setGender(userDTO.getGender());
        user.setPhone(userDTO.getPhone());
        user.setEmail(userDTO.getEmail());
        user.setStudentId(userDTO.getStudentId());
        user.setStatus(userDTO.getStatus() != null ? userDTO.getStatus() : 1);

        // 设置角色
        if (userDTO.getRoleId() != null) {
            Role role = roleRepository.findById(userDTO.getRoleId())
                    .orElseThrow(() -> new RuntimeException("角色不存在"));
            user.setRole(role);
        }

        // 设置院系
        if (userDTO.getDeptId() != null) {
            Department dept = departmentRepository.findById(userDTO.getDeptId())
                    .orElseThrow(() -> new RuntimeException("院系不存在"));
            user.setDepartment(dept);
        }

        User savedUser = userRepository.save(user);
        return convertToDTO(savedUser);
    }

    @Override
    @Transactional
    public UserDTO updateUser(Integer id, UserDTO userDTO) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 更新用户信息
        user.setRealName(userDTO.getRealName());
        user.setGender(userDTO.getGender());
        user.setPhone(userDTO.getPhone());
        user.setEmail(userDTO.getEmail());

        // 更新密码
        if (userDTO.getPassword() != null && !userDTO.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
        }

        // 更新角色
        if (userDTO.getRoleId() != null) {
            Role role = roleRepository.findById(userDTO.getRoleId())
                    .orElseThrow(() -> new RuntimeException("角色不存在"));
            user.setRole(role);
        }

        // 更新院系
        if (userDTO.getDeptId() != null) {
            Department dept = departmentRepository.findById(userDTO.getDeptId())
                    .orElseThrow(() -> new RuntimeException("院系不存在"));
            user.setDepartment(dept);
        }

        // 更新状态
        if (userDTO.getStatus() != null) {
            user.setStatus(userDTO.getStatus());
        }

        User updatedUser = userRepository.save(user);
        return convertToDTO(updatedUser);
    }

    @Override
    @Transactional
    public void deleteUser(Integer id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("用户不存在");
        }

        List<RefereeSportsMeet> refereeMeets = refereeSportsMeetRepository.findByUserId(id);
        if (!refereeMeets.isEmpty()) {
            refereeSportsMeetRepository.deleteAll(refereeMeets);
        }

        List<Enrollment> enrollments = enrollmentRepository.findByStudentId(id);
        if (!enrollments.isEmpty()) {
            for (Enrollment enrollment : enrollments) {
                List<Score> scores = scoreRepository.findByEnrollmentId(enrollment.getId());
                if (!scores.isEmpty()) {
                    scoreRepository.deleteAll(scores);
                }
            }
            enrollmentRepository.deleteAll(enrollments);
        }

        List<Score> scores = scoreRepository.findByStudentId(id);
        if (!scores.isEmpty()) {
            scoreRepository.deleteAll(scores);
        }

        userRepository.deleteById(id);
    }

    @Override
    @Transactional
    public void resetPassword(Integer id, String newPassword) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    @Override
    public List<UserDTO> searchUsers(String keyword) {
        List<User> users = userRepository.searchUsers(keyword);
        return users.stream().map(this::convertToDTO).collect(Collectors.toList());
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

    @Override
    public UserDTO getCurrentUser() {
        // 从安全上下文获取当前用户名
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new RuntimeException("用户未登录或登录状态异常");
        }
        
        String username = authentication.getName();
        
        // 根据用户名查询用户
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        
        return convertToDTO(user);
    }

    @Override
    @Transactional
    public UserDTO updateProfile(UserDTO userDTO) {
        // 从安全上下文获取当前用户名
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new RuntimeException("用户未登录或登录状态异常");
        }
        
        String username = authentication.getName();
        
        // 根据用户名查询用户
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        
        // 更新用户信息
        user.setRealName(userDTO.getRealName());
        user.setGender(userDTO.getGender());
        user.setPhone(userDTO.getPhone());
        user.setEmail(userDTO.getEmail());
        user.setStudentId(userDTO.getStudentId());
        
        User updatedUser = userRepository.save(user);
        return convertToDTO(updatedUser);
    }
    
    @Override
    @Transactional
    public void changePassword(String oldPassword, String newPassword) {
        // 从安全上下文获取当前用户名
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new RuntimeException("用户未登录或登录状态异常");
        }
        
        String username = authentication.getName();
        
        // 根据用户名查询用户
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        
        // 验证旧密码是否正确
        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new RuntimeException("旧密码错误");
        }
        
        // 更新密码
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }
}
