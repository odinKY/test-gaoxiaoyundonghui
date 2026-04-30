package com.example.sports.service.impl;

import com.example.sports.entity.Department;
import com.example.sports.repository.DepartmentRepository;
import com.example.sports.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 院系服务实现类
 */
@Service
public class DepartmentServiceImpl implements DepartmentService {

    @Autowired
    private DepartmentRepository departmentRepository;

    @Override
    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    @Override
    public Department getDepartmentById(Integer id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("院系不存在"));
    }

    @Override
    @Transactional
    public Department createDepartment(Department department) {
        if (departmentRepository.existsByDeptCode(department.getDeptCode())) {
            throw new RuntimeException("院系代码已存在");
        }
        return departmentRepository.save(department);
    }

    @Override
    @Transactional
    public Department updateDepartment(Integer id, Department department) {
        Department existing = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("院系不存在"));

        existing.setDeptName(department.getDeptName());
        existing.setDescription(department.getDescription());
        // 院系代码不允许修改
        return departmentRepository.save(existing);
    }

    @Override
    @Transactional
    public void deleteDepartment(Integer id) {
        if (!departmentRepository.existsById(id)) {
            throw new RuntimeException("院系不存在");
        }
        departmentRepository.deleteById(id);
    }
}
