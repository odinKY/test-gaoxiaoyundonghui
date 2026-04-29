package com.example.sports.service;

import com.example.sports.dto.EnrollmentDTO;

import java.util.List;

/**
 * 报名服务接口
 */
public interface EnrollmentService {

    /**
     * 学生报名
     */
    EnrollmentDTO enroll(Integer studentId, Integer itemId, Integer teamId);

    /**
     * 获取我的报名
     */
    List<EnrollmentDTO> getMyEnrollments(Integer studentId);

    /**
     * 获取所有报名
     */
    List<EnrollmentDTO> getAllEnrollments();

    /**
     * 按条件获取报名
     */
    List<EnrollmentDTO> getAllEnrollments(Integer sportsMeetId, Integer sportItemId);

    /**
     * 获取项目的报名列表
     */
    List<EnrollmentDTO> getEnrollmentsByItemId(Integer itemId);

    /**
     * 审核报名
     */
    EnrollmentDTO auditEnrollment(Integer id, Integer status, String remark);

    /**
     * 取消报名
     */
    void cancelEnrollment(Integer id);
}
