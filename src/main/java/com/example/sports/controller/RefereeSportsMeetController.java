package com.example.sports.controller;

import com.example.sports.dto.Result;
import com.example.sports.service.RefereeSportsMeetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * 裁判运动会关联控制器
 */
@RestController
@RequestMapping("/api/referee-sports-meets")
public class RefereeSportsMeetController {

    @Autowired
    private RefereeSportsMeetService refereeSportsMeetService;

    /**
     * 为裁判分配运动会权限（仅管理员）
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Result<?> assignSportsMeetToReferee(
            @RequestParam Integer userId,
            @RequestParam Integer sportsMeetId) {
        refereeSportsMeetService.assignSportsMeetToReferee(userId, sportsMeetId);
        return Result.success("分配成功");
    }

    /**
     * 移除裁判的运动会权限（仅管理员）
     */
    @DeleteMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Result<?> removeSportsMeetFromReferee(
            @RequestParam Integer userId,
            @RequestParam Integer sportsMeetId) {
        refereeSportsMeetService.removeSportsMeetFromReferee(userId, sportsMeetId);
        return Result.success("移除成功");
    }

    /**
     * 获取裁判管理的运动会列表（管理员或裁判本人）
     */
    @GetMapping("/referee/{userId}")
    public Result<?> getRefereeSportsMeets(@PathVariable Integer userId) {
        return Result.success(refereeSportsMeetService.getRefereeSportsMeets(userId));
    }
}
