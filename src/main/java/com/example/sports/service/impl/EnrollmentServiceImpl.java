package com.example.sports.service.impl;

import com.example.sports.dto.EnrollmentDTO;
import com.example.sports.entity.Enrollment;
import com.example.sports.entity.Score;
import com.example.sports.entity.SportItem;
import com.example.sports.entity.Team;
import com.example.sports.entity.User;
import com.example.sports.exception.BusinessException;
import com.example.sports.repository.EnrollmentRepository;
import com.example.sports.repository.ScoreRepository;
import com.example.sports.repository.SportItemRepository;
import com.example.sports.repository.TeamRepository;
import com.example.sports.repository.UserRepository;
import com.example.sports.service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 报名服务实现类
 */
@Service
public class EnrollmentServiceImpl implements EnrollmentService {

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SportItemRepository sportItemRepository;

    @Autowired
    private ScoreRepository scoreRepository;

    @Autowired
    private TeamRepository teamRepository;

    @Override
    @Transactional
    public EnrollmentDTO enroll(Integer studentId, Integer itemId, Integer teamId) {
        // 检查学生是否存在
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("学生不存在"));

        // 检查项目是否存在
        SportItem item = sportItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("项目不存在"));

        if (item.getStatus() != null && item.getStatus() == 0) {
            throw new RuntimeException("该项目已禁用，无法报名");
        }

        if (item.getSportsMeet() != null) {
            if (item.getSportsMeet().getStatus() == 3) {
                throw new RuntimeException("该运动会已结束，无法报名");
            }
        }

        if (item.getGenderLimit() != null && item.getGenderLimit() != 0) {
            Integer studentGender = student.getGender();
            if (studentGender == null || !studentGender.equals(item.getGenderLimit())) {
                throw new RuntimeException("该项目有性别限制，您不符合报名条件");
            }
        }

        if (item.getMaxParticipants() != null && item.getMaxParticipants() > 0) {
            long currentCount = enrollmentRepository.findBySportItemId(itemId).stream()
                    .filter(e -> e.getStatus() != null && e.getStatus() == 1)
                    .count();
            if (currentCount >= item.getMaxParticipants()) {
                throw new RuntimeException("该项目报名人数已达上限");
            }
        }

        if (enrollmentRepository.findByStudentIdAndSportItemId(studentId, itemId).isPresent()) {
            throw new RuntimeException("您已经报名过该项目");
        }

        // 创建报名记录
        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setSportItem(item);
        enrollment.setAuditStatus(0);
        enrollment.setStatus(1);

        if (item.getItemType() == 2) {
            if (teamId == null) {
                throw new RuntimeException("团体项目必须选择队伍");
            }
            Team team = teamRepository.findById(teamId)
                    .orElseThrow(() -> new RuntimeException("队伍不存在"));
            if (!team.getSportItem().getId().equals(itemId)) {
                throw new RuntimeException("队伍不属于该项目");
            }
            if (item.getTeamSize() != null && item.getTeamSize() > 0) {
                long teamMemberCount = enrollmentRepository.findByTeamId(teamId).stream()
                        .filter(e -> e.getStatus() != null && e.getStatus() == 1)
                        .count();
                if (teamMemberCount >= item.getTeamSize()) {
                    throw new RuntimeException("该队伍人数已达上限(" + item.getTeamSize() + "人)");
                }
            }
            enrollment.setTeam(team);
        }

        Enrollment saved = enrollmentRepository.save(enrollment);
        return convertToDTO(saved);
    }

    @Override
    public List<EnrollmentDTO> getMyEnrollments(Integer studentId) {
        List<Enrollment> enrollments = enrollmentRepository.findByStudentId(studentId);
        return enrollments.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<EnrollmentDTO> getAllEnrollments() {
        List<Enrollment> enrollments = enrollmentRepository.findAllActiveEnrollments();
        return enrollments.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<EnrollmentDTO> getAllEnrollments(Integer sportsMeetId, Integer sportItemId) {
        List<Enrollment> enrollments;
        if (sportItemId != null) {
            SportItem item = sportItemRepository.findById(sportItemId).orElse(null);
            if (item == null || (sportsMeetId != null && !item.getSportsMeet().getId().equals(sportsMeetId))) {
                return new ArrayList<>();
            }
            enrollments = enrollmentRepository.findBySportItemIdAndStatus(sportItemId, 1);
        } else if (sportsMeetId != null) {
            List<SportItem> items = sportItemRepository.findBySportsMeetId(sportsMeetId);
            List<Integer> itemIds = items.stream().map(SportItem::getId).collect(Collectors.toList());
            if (itemIds.isEmpty()) {
                return new ArrayList<>();
            }
            enrollments = enrollmentRepository.findBySportItemIdInAndStatus(itemIds, 1);
        } else {
            enrollments = enrollmentRepository.findAllActiveEnrollments();
        }
        return enrollments.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    public List<EnrollmentDTO> getEnrollmentsByItemId(Integer itemId) {
        List<Enrollment> enrollments = enrollmentRepository.findBySportItemId(itemId);
        return enrollments.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public EnrollmentDTO auditEnrollment(Integer id, Integer status, String remark) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("报名记录不存在"));

        enrollment.setAuditStatus(status);
        enrollment.setAuditRemark(remark);
        enrollment.setAuditTime(LocalDateTime.now());

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.isAuthenticated()) {
            String username = authentication.getName();
            userRepository.findByUsername(username).ifPresent(enrollment::setAuditUser);
        }
        
        Enrollment updated = enrollmentRepository.save(enrollment);
        return convertToDTO(updated);
    }

    @Override
    @Transactional
    public void cancelEnrollment(Integer id, User currentUser) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("报名记录不存在"));

        // IDOR 防护：学生只能取消自己的报名
        boolean isAdmin = currentUser.getRole() != null && "ROLE_ADMIN".equals(currentUser.getRole().getRoleCode());
        if (!isAdmin && !enrollment.getStudent().getId().equals(currentUser.getId())) {
            throw new BusinessException("无权限取消该报名");
        }

        List<Score> scores = scoreRepository.findByEnrollmentId(id);
        if (!scores.isEmpty()) {
            throw new RuntimeException("请先删除相关的成绩记录");
        }

        enrollmentRepository.delete(enrollment);
    }

    /**
     * 转换为 DTO
     */
    private EnrollmentDTO convertToDTO(Enrollment enrollment) {
        EnrollmentDTO dto = new EnrollmentDTO();
        dto.setId(enrollment.getId());
        dto.setAuditStatus(enrollment.getAuditStatus());
        dto.setAuditRemark(enrollment.getAuditRemark());
        dto.setCompetitionNumber(enrollment.getCompetitionNumber());
        dto.setStatus(enrollment.getStatus());
        dto.setEnrollmentTime(enrollment.getEnrollTime());

        if (enrollment.getTeam() != null) {
            dto.setTeamId(enrollment.getTeam().getId());
            dto.setTeamName(enrollment.getTeam().getTeamName());
        }

        if (enrollment.getStudent() != null) {
            dto.setStudentId(enrollment.getStudent().getId());
            dto.setStudentName(enrollment.getStudent().getRealName());
            dto.setStudentNumber(enrollment.getStudent().getStudentId());
        }

        if (enrollment.getSportItem() != null) {
            dto.setItemId(enrollment.getSportItem().getId());
            dto.setItemName(enrollment.getSportItem().getItemName());
            dto.setItemType(enrollment.getSportItem().getItemType());
            if (enrollment.getSportItem().getSportsMeet() != null) {
                    dto.setSportsMeetId(enrollment.getSportItem().getSportsMeet().getId());
                    dto.setSportsMeetName(enrollment.getSportItem().getSportsMeet().getMeetName());
                }
        }

        dto.setAuditTime(enrollment.getAuditTime());
        if (enrollment.getAuditUser() != null) {
            dto.setAuditUserName(enrollment.getAuditUser().getRealName());
        }

        List<Score> scores = scoreRepository.findByEnrollmentId(enrollment.getId());
        dto.setHasScore(!scores.isEmpty());

        return dto;
    }
}
