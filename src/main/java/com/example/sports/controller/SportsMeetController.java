package com.example.sports.controller;

import com.example.sports.dto.Result;
import com.example.sports.entity.SportsMeet;
import com.example.sports.service.SportsMeetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 运动会控制器
 */
@RestController
@RequestMapping("/api/sports-meets")
public class SportsMeetController {

    @Autowired
    private SportsMeetService sportsMeetService;

    /**
     * 获取所有运动会（所有登录用户）
     */
    @GetMapping
    public Result<List<SportsMeet>> getAllMeets() {
        List<SportsMeet> meets = sportsMeetService.getAllMeets();
        return Result.success(meets);
    }

    /**
     * 根据 ID 获取运动会（所有登录用户）
     */
    @GetMapping("/{id}")
    public Result<SportsMeet> getMeetById(@PathVariable Integer id) {
        SportsMeet meet = sportsMeetService.getMeetById(id);
        return Result.success(meet);
    }

    /**
     * 创建运动会（仅管理员）
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Result<SportsMeet> createMeet(@RequestBody SportsMeet meet) {
        SportsMeet created = sportsMeetService.createMeet(meet);
        return Result.success("创建成功", created);
    }

    /**
     * 更新运动会（仅管理员）
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Result<SportsMeet> updateMeet(@PathVariable Integer id, @RequestBody SportsMeet meet) {
        SportsMeet updated = sportsMeetService.updateMeet(id, meet);
        return Result.success("更新成功", updated);
    }

    /**
     * 删除运动会（仅管理员）
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Result<Void> deleteMeet(@PathVariable Integer id) {
        sportsMeetService.deleteMeet(id);
        return Result.success("删除成功", null);
    }

    /**
     * 设置为当前届（仅管理员）
     */
    @PutMapping("/{id}/current")
    @PreAuthorize("hasRole('ADMIN')")
    public Result<SportsMeet> setCurrentMeet(@PathVariable Integer id) {
        SportsMeet meet = sportsMeetService.setCurrentMeet(id);
        return Result.success("设置成功", meet);
    }

    /**
     * 获取当前届运动会（所有登录用户）
     */
    @GetMapping("/current")
    public Result<SportsMeet> getCurrentMeet() {
        SportsMeet meet = sportsMeetService.getCurrentMeet();
        return meet != null ? Result.success(meet) : Result.error(404, "未找到当前届运动会");
    }
}
