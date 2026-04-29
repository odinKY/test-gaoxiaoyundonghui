package com.example.sports.controller;

import com.example.sports.dto.EnrollmentDTO;
import com.example.sports.dto.Result;
import com.example.sports.service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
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

    /**
     * 获取所有报名
     */
    @GetMapping
    public Result<List<EnrollmentDTO>> getAllEnrollments(
            @RequestParam(required = false) Integer sportsMeetId,
            @RequestParam(required = false) Integer sportItemId) {
        List<EnrollmentDTO> enrollments = enrollmentService.getAllEnrollments(sportsMeetId, sportItemId);
        return Result.success(enrollments);
    }

    /**
     * 获取我的报名
     */
    @GetMapping("/my")
    public Result<List<EnrollmentDTO>> getMyEnrollments(@RequestParam Integer studentId) {
        List<EnrollmentDTO> enrollments = enrollmentService.getMyEnrollments(studentId);
        return Result.success(enrollments);
    }

    /**
     * 获取项目的报名列表
     */
    @GetMapping("/item/{itemId}")
    public Result<List<EnrollmentDTO>> getEnrollmentsByItemId(@PathVariable Integer itemId) {
        List<EnrollmentDTO> enrollments = enrollmentService.getEnrollmentsByItemId(itemId);
        return Result.success(enrollments);
    }

    /**
     * 学生报名
     */
    @PostMapping
    public Result<EnrollmentDTO> enroll(@RequestBody EnrollmentDTO enrollmentDTO) {
        EnrollmentDTO created = enrollmentService.enroll(
                enrollmentDTO.getStudentId(),
                enrollmentDTO.getItemId(),
                enrollmentDTO.getTeamId()
        );
        return Result.success("报名成功", created);
    }

    /**
     * 审核报名
     */
    @PutMapping("/{id}/audit")
    public Result<EnrollmentDTO> auditEnrollment(
            @PathVariable Integer id,
            @RequestParam Integer status,
            @RequestParam(required = false) String remark) {
        EnrollmentDTO updated = enrollmentService.auditEnrollment(id, status, remark);
        return Result.success("审核成功", updated);
    }

    /**
     * 取消报名
     */
    @DeleteMapping("/{id}")
    public Result<Void> cancelEnrollment(@PathVariable Integer id) {
        enrollmentService.cancelEnrollment(id);
        return Result.success("取消成功", null);
    }
}
