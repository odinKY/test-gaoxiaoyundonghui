package com.example.sports.repository;

import com.example.sports.entity.Score;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 成绩数据访问接口
 */
@Repository
public interface ScoreRepository extends JpaRepository<Score, Integer> {

    /**
     * 根据报名 ID 查询成绩
     */
    List<Score> findByEnrollmentId(Integer enrollmentId);

    /**
     * 根据项目 ID 查询成绩
     */
    List<Score> findBySportItemId(Integer itemId);

    /**
     * 根据项目 ID 和阶段查询成绩
     */
    List<Score> findBySportItemIdAndStage(Integer itemId, Integer stage);

    /**
     * 根据学生 ID 查询成绩
     */
    @Query("SELECT s FROM Score s JOIN s.enrollment e WHERE e.student.id = :studentId")
    List<Score> findByStudentId(@Param("studentId") Integer studentId);

    /**
     * 根据项目 ID 查询成绩（带关联信息）
     */
    @Query("SELECT s FROM Score s JOIN FETCH s.enrollment e JOIN FETCH e.student st WHERE s.sportItem.id = :itemId")
    List<Score> findWithDetailsByItemId(@Param("itemId") Integer itemId);

    /**
     * 根据项目 ID 和阶段查询成绩（带关联信息）
     */
    @Query("SELECT s FROM Score s JOIN FETCH s.enrollment e JOIN FETCH e.student st WHERE s.sportItem.id = :itemId AND s.stage = :stage")
    List<Score> findWithDetailsByItemIdAndStage(@Param("itemId") Integer itemId, @Param("stage") Integer stage);

    /**
     * 查询学生的所有成绩（带关联信息）
     */
    @Query("SELECT s FROM Score s JOIN FETCH s.enrollment e JOIN FETCH e.sportItem si WHERE e.student.id = :studentId")
    List<Score> findWithDetailsByStudentId(@Param("studentId") Integer studentId);

    /**
     * 按分数排序查询项目成绩
     */
    @Query("SELECT s FROM Score s WHERE s.sportItem.id = :itemId ORDER BY s.scoreValue ASC")
    List<Score> findByItemIdOrderByScoreValue(@Param("itemId") Integer itemId);

    /**
     * 按排名排序查询项目成绩
     */
    List<Score> findBySportItemIdOrderByRank(Integer itemId);

    /**
     * 根据报名ID列表查询成绩
     */
    List<Score> findByEnrollmentIdIn(List<Integer> enrollmentIds);

    List<Score> findByEnrollmentIdAndStage(Integer enrollmentId, Integer stage);

    boolean existsByEnrollmentIdAndStage(Integer enrollmentId, Integer stage);

    /**
     * 根据项目ID列表查询成绩
     */
    List<Score> findBySportItemIdIn(List<Integer> itemIds);
}
