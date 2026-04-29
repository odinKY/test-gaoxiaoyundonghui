package com.example.sports.repository;

import com.example.sports.entity.Permission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 权限数据访问接口
 */
@Repository
public interface PermissionRepository extends JpaRepository<Permission, Integer> {

    /**
     * 根据权限编码查找权限
     */
    Optional<Permission> findByPermCode(String permCode);

    /**
     * 检查权限编码是否存在
     */
    boolean existsByPermCode(String permCode);

    /**
     * 根据模块查询权限列表
     */
    List<Permission> findByModule(String module);
}
