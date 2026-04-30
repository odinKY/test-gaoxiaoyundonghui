package com.example.sports.repository;

import com.example.sports.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 报名数据访问接口
 */
@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Integer> {

    /**
     * 根据学生 ID 和项目 ID 查找报名记录
     */
    Optional<Enrollment> findByStudentIdAndSportItemId(Integer studentId, Integer itemId);

    /**
     * 查询学生的所有报名
     */
    List<Enrollment> findByStudentId(Integer studentId);

    /**
     * 查询项目的所有报名
     */
    List<Enrollment> findBySportItemId(Integer itemId);

    /**
     * 查询学生的所有报名（带关联信息）
     */
    @Query("SELECT e FROM Enrollment e JOIN FETCH e.student s JOIN FETCH e.sportItem si WHERE e.student.id = :studentId")
    List<Enrollment> findWithDetailsByStudentId(@Param("studentId") Integer studentId);

    /**
     * 查询项目的所有报名（带关联信息）
     */
    @Query("SELECT e FROM Enrollment e JOIN FETCH e.student s JOIN FETCH e.sportItem si WHERE e.sportItem.id = :itemId")
    List<Enrollment> findWithDetailsByItemId(@Param("itemId") Integer itemId);

    /**
     * 根据审核状态查询报名
     */
    List<Enrollment> findByAuditStatus(Integer auditStatus);

    /**
     * 统计项目的报名人数
     */
    int countBySportItemId(Integer itemId);

    /**
     * 统计某学生的报名数量
     */
    int countByStudentId(Integer studentId);

    /**
     * 根据项目 ID 列表查询报名
     */
    List<Enrollment> findBySportItemIdIn(List<Integer> itemIds);

    /**
     * 根据项目 ID 删除报名
     */
    void deleteBySportItemId(Integer itemId);

    List<Enrollment> findByTeamId(Integer teamId);

    @Query("SELECT e FROM Enrollment e JOIN FETCH e.student s JOIN FETCH e.sportItem si LEFT JOIN FETCH e.team t WHERE e.sportItem.id = :itemId")
    List<Enrollment> findWithTeamByItemId(@Param("itemId") Integer itemId);

    List<Enrollment> findByStatus(Integer status);

    @Query("SELECT e FROM Enrollment e JOIN FETCH e.student s JOIN FETCH e.sportItem si LEFT JOIN FETCH e.team t WHERE e.status = 1")
    List<Enrollment> findAllActiveEnrollments();

    List<Enrollment> findBySportItemIdAndStatus(Integer sportItemId, Integer status);

    List<Enrollment> findBySportItemIdInAndStatus(List<Integer> sportItemIds, Integer status);
}
