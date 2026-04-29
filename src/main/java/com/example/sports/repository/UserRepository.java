package com.example.sports.repository;

import com.example.sports.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 用户数据访问接口
 */
@Repository
public interface UserRepository extends JpaRepository<User, Integer> {

    /**
     * 根据用户名查找用户
     */
    Optional<User> findByUsername(String username);

    /**
     * 根据学号查找学生
     */
    Optional<User> findByStudentId(String studentId);

    /**
     * 检查用户名是否存在
     */
    boolean existsByUsername(String username);

    /**
     * 检查学号是否存在
     */
    boolean existsByStudentId(String studentId);

    /**
     * 根据角色 ID 查询用户列表
     */
    List<User> findByRoleId(Integer roleId);

    /**
     * 根据院系 ID 查询用户列表
     */
    List<User> findByDepartmentId(Integer deptId);

    /**
     * 搜索用户（根据用户名或真实姓名）
     */
    @Query("SELECT u FROM User u WHERE u.username LIKE %:keyword% OR u.realName LIKE %:keyword%")
    List<User> searchUsers(@Param("keyword") String keyword);

    /**
     * 根据角色编码查询用户列表
     */
    @Query("SELECT u FROM User u JOIN u.role r WHERE r.roleCode = :roleCode")
    List<User> findByRoleCode(@Param("roleCode") String roleCode);

    @Query("SELECT r.roleCode FROM User u JOIN u.role r WHERE u.id = :userId")
    String findRoleCodeByUserId(@Param("userId") Integer userId);
}
