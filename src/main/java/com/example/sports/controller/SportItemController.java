package com.example.sports.controller;

import com.example.sports.dto.Result;
import com.example.sports.entity.SportItem;
import com.example.sports.service.SportItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 运动项目控制器
 */
@RestController
@RequestMapping("/api/sport-items")
public class SportItemController {

    @Autowired
    private SportItemService sportItemService;

    /**
     * 获取所有项目（所有登录用户）
     */
    @GetMapping
    public Result<List<SportItem>> getAllItems() {
        List<SportItem> items = sportItemService.getAllItems();
        return Result.success(items);
    }

    /**
     * 根据运动会 ID 获取项目（所有登录用户）
     */
    @GetMapping("/meet/{meetId}")
    public Result<List<SportItem>> getItemsByMeetId(@PathVariable Integer meetId) {
        List<SportItem> items = sportItemService.getItemsByMeetId(meetId);
        return Result.success(items);
    }

    /**
     * 根据 ID 获取项目（所有登录用户）
     */
    @GetMapping("/{id}")
    public Result<SportItem> getItemById(@PathVariable Integer id) {
        SportItem item = sportItemService.getItemById(id);
        return Result.success(item);
    }

    /**
     * 创建项目（管理员或裁判员）
     */
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<SportItem> createItem(@RequestBody SportItem item) {
        SportItem created = sportItemService.createItem(item);
        return Result.success("创建成功", created);
    }

    /**
     * 更新项目（管理员或裁判员）
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<SportItem> updateItem(@PathVariable Integer id, @RequestBody SportItem item) {
        SportItem updated = sportItemService.updateItem(id, item);
        return Result.success("更新成功", updated);
    }

    /**
     * 删除项目（仅管理员）
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Result<Void> deleteItem(@PathVariable Integer id) {
        sportItemService.deleteItem(id);
        return Result.success("删除成功", null);
    }
}
