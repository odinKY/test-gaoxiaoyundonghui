package com.example.sports.controller;

import com.example.sports.dto.EnrollmentDTO;
import com.example.sports.dto.Result;
import com.example.sports.entity.User;
import com.example.sports.repository.UserRepository;
import com.example.sports.service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 报名控制器
 */
@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    @Autowired
    private EnrollmentService enrollmentService;

    @Autowired
    private UserRepository userRepository;

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
    }

    /**
     * 获取所有报名（管理员和裁判员）
     */
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<List<EnrollmentDTO>> getAllEnrollments(
            @RequestParam(required = false) Integer sportsMeetId,
            @RequestParam(required = false) Integer sportItemId) {
        List<EnrollmentDTO> enrollments = enrollmentService.getAllEnrollments(sportsMeetId, sportItemId);
        return Result.success(enrollments);
    }

    /**
     * 获取当前用户的报名（学生本人或管理员）
     */
    @GetMapping("/my")
    public Result<List<EnrollmentDTO>> getMyEnrollments() {
        User currentUser = getCurrentUser();
        List<EnrollmentDTO> enrollments = enrollmentService.getMyEnrollments(currentUser.getId());
        return Result.success(enrollments);
    }

    /**
     * 获取项目的报名列表（管理员或裁判员）
     */
    @GetMapping("/item/{itemId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<List<EnrollmentDTO>> getEnrollmentsByItemId(@PathVariable Integer itemId) {
        List<EnrollmentDTO> enrollments = enrollmentService.getEnrollmentsByItemId(itemId);
        return Result.success(enrollments);
    }

    /**
     * 学生报名（仅学生本人）
     */
    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public Result<EnrollmentDTO> enroll(@RequestBody EnrollmentDTO enrollmentDTO) {
        User currentUser = getCurrentUser();
        // 防止学生替他人报名（IDOR 防护）
        enrollmentDTO.setStudentId(currentUser.getId());
        EnrollmentDTO created = enrollmentService.enroll(
                enrollmentDTO.getStudentId(),
                enrollmentDTO.getItemId(),
                enrollmentDTO.getTeamId()
        );
        return Result.success("报名成功", created);
    }

    /**
     * 审核报名（仅管理员）
     */
    @PutMapping("/{id}/audit")
    @PreAuthorize("hasRole('ADMIN')")
    public Result<EnrollmentDTO> auditEnrollment(
            @PathVariable Integer id,
            @RequestParam Integer status,
            @RequestParam(required = false) String remark) {
        EnrollmentDTO updated = enrollmentService.auditEnrollment(id, status, remark);
        return Result.success("审核成功", updated);
    }

    /**
     * 取消报名（管理员或本人）
     */
    @DeleteMapping("/{id}")
    public Result<Void> cancelEnrollment(@PathVariable Integer id) {
        User currentUser = getCurrentUser();
        // IDOR 防护：学生只能取消自己的报名，管理员可以取消任意报名
        enrollmentService.cancelEnrollment(id, currentUser);
        return Result.success("取消成功", null);
    }
}
