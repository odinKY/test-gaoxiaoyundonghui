package com.example.sports.service;

import com.example.sports.entity.Department;

import java.util.List;

/**
 * 院系服务接口
 */
public interface DepartmentService {

    /**
     * 获取所有院系
     */
    List<Department> getAllDepartments();

    /**
     * 根据 ID 获取院系
     */
    Department getDepartmentById(Integer id);

    /**
     * 创建院系
     */
    Department createDepartment(Department department);

    /**
     * 更新院系
     */
    Department updateDepartment(Integer id, Department department);

    /**
     * 删除院系
     */
    void deleteDepartment(Integer id);
}
