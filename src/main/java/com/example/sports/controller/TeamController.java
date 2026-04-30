package com.example.sports.controller;

import com.example.sports.dto.Result;
import com.example.sports.dto.TeamDTO;
import com.example.sports.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teams")
public class TeamController {

    @Autowired
    private TeamService teamService;

    /**
     * 获取项目的队伍列表（所有登录用户）
     */
    @GetMapping
    public Result<List<TeamDTO>> getTeamsByItemId(@RequestParam Integer itemId) {
        List<TeamDTO> teams = teamService.getTeamsByItemId(itemId);
        return Result.success(teams);
    }

    /**
     * 根据 ID 获取队伍（所有登录用户）
     */
    @GetMapping("/{id}")
    public Result<TeamDTO> getTeamById(@PathVariable Integer id) {
        TeamDTO team = teamService.getTeamById(id);
        return Result.success(team);
    }

    /**
     * 创建队伍（管理员或裁判员）
     */
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<TeamDTO> createTeam(@RequestBody TeamDTO teamDTO) {
        TeamDTO created = teamService.createTeam(teamDTO);
        return Result.success("队伍创建成功", created);
    }

    /**
     * 更新队伍（管理员或裁判员）
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<TeamDTO> updateTeam(@PathVariable Integer id, @RequestBody TeamDTO teamDTO) {
        TeamDTO updated = teamService.updateTeam(id, teamDTO);
        return Result.success("队伍更新成功", updated);
    }

    /**
     * 删除队伍（管理员或裁判员）
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'REFEREE')")
    public Result<Void> deleteTeam(@PathVariable Integer id) {
        teamService.deleteTeam(id);
        return Result.success("队伍删除成功", null);
    }
}
