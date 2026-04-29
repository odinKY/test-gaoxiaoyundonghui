package com.example.sports.controller;

import com.example.sports.dto.Result;
import com.example.sports.dto.TeamDTO;
import com.example.sports.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teams")
public class TeamController {

    @Autowired
    private TeamService teamService;

    @GetMapping
    public Result<List<TeamDTO>> getTeamsByItemId(@RequestParam Integer itemId) {
        List<TeamDTO> teams = teamService.getTeamsByItemId(itemId);
        return Result.success(teams);
    }

    @GetMapping("/{id}")
    public Result<TeamDTO> getTeamById(@PathVariable Integer id) {
        TeamDTO team = teamService.getTeamById(id);
        return Result.success(team);
    }

    @PostMapping
    public Result<TeamDTO> createTeam(@RequestBody TeamDTO teamDTO) {
        TeamDTO created = teamService.createTeam(teamDTO);
        return Result.success("队伍创建成功", created);
    }

    @PutMapping("/{id}")
    public Result<TeamDTO> updateTeam(@PathVariable Integer id, @RequestBody TeamDTO teamDTO) {
        TeamDTO updated = teamService.updateTeam(id, teamDTO);
        return Result.success("队伍更新成功", updated);
    }

    @DeleteMapping("/{id}")
    public Result<Void> deleteTeam(@PathVariable Integer id) {
        teamService.deleteTeam(id);
        return Result.success("队伍删除成功", null);
    }
}
