package com.example.sports.controller;

import com.example.sports.dto.Result;
import com.example.sports.entity.Department;
import com.example.sports.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 院系控制器
 */
@RestController
@RequestMapping("/api/departments")
public class DepartmentController {

    @Autowired
    private DepartmentService departmentService;

    /**
     * 获取所有院系（所有登录用户）
     */
    @GetMapping
    public Result<List<Department>> getAllDepartments() {
        List<Department> departments = departmentService.getAllDepartments();
        return Result.success(departments);
    }

    /**
     * 根据 ID 获取院系（所有登录用户）
     */
    @GetMapping("/{id}")
    public Result<Department> getDepartmentById(@PathVariable Integer id) {
        Department department = departmentService.getDepartmentById(id);
        return Result.success(department);
    }

    /**
     * 创建院系（仅管理员）
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Result<Department> createDepartment(@RequestBody Department department) {
        Department created = departmentService.createDepartment(department);
        return Result.success("创建成功", created);
    }

    /**
     * 更新院系（仅管理员）
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Result<Department> updateDepartment(@PathVariable Integer id, @RequestBody Department department) {
        Department updated = departmentService.updateDepartment(id, department);
        return Result.success("更新成功", updated);
    }

    /**
     * 删除院系（仅管理员）
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Result<Void> deleteDepartment(@PathVariable Integer id) {
        departmentService.deleteDepartment(id);
        return Result.success("删除成功", null);
    }
}
