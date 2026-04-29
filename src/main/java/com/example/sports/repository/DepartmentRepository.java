package com.example.sports.repository;

import com.example.sports.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * 院系数据访问接口
 */
@Repository
public interface DepartmentRepository extends JpaRepository<Department, Integer> {

    /**
     * 根据院系代码查找院系
     */
    Optional<Department> findByDeptCode(String deptCode);

    /**
     * 检查院系代码是否存在
     */
    boolean existsByDeptCode(String deptCode);
}
