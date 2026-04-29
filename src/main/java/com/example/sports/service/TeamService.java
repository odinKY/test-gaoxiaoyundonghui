package com.example.sports.service;

import com.example.sports.dto.TeamDTO;

import java.util.List;

public interface TeamService {

    List<TeamDTO> getTeamsByItemId(Integer itemId);

    TeamDTO createTeam(TeamDTO teamDTO);

    TeamDTO updateTeam(Integer id, TeamDTO teamDTO);

    void deleteTeam(Integer id);

    TeamDTO getTeamById(Integer id);
}
