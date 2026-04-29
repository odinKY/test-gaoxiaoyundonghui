package com.example.sports.repository;

import com.example.sports.entity.SportsMeet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 运动会数据访问接口
 */
@Repository
public interface SportsMeetRepository extends JpaRepository<SportsMeet, Integer> {

    /**
     * 查找当前届运动会
     */
    Optional<SportsMeet> findByIsCurrent(Integer isCurrent);

    /**
     * 获取所有当前届运动会（应该只有一个）
     */
    List<SportsMeet> findAllByIsCurrent(Integer isCurrent);

    /**
     * 根据状态查询运动会列表
     */
    List<SportsMeet> findByStatus(Integer status);
}
