package com.example.sports.service.impl;

import com.example.sports.dto.TeamDTO;
import com.example.sports.entity.Department;
import com.example.sports.entity.Enrollment;
import com.example.sports.entity.SportItem;
import com.example.sports.entity.Team;
import com.example.sports.repository.DepartmentRepository;
import com.example.sports.repository.EnrollmentRepository;
import com.example.sports.repository.SportItemRepository;
import com.example.sports.repository.TeamRepository;
import com.example.sports.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TeamServiceImpl implements TeamService {

    @Autowired
    private TeamRepository teamRepository;

    @Autowired
    private SportItemRepository sportItemRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Override
    public List<TeamDTO> getTeamsByItemId(Integer itemId) {
        List<Team> teams = teamRepository.findBySportItemIdAndStatus(itemId, 1);
        return teams.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public TeamDTO createTeam(TeamDTO teamDTO) {
        SportItem item = sportItemRepository.findById(teamDTO.getItemId())
                .orElseThrow(() -> new RuntimeException("项目不存在"));

        if (item.getItemType() != 2) {
            throw new RuntimeException("只有团体项目才能创建队伍");
        }

        if (teamRepository.existsByTeamNameAndSportItemId(teamDTO.getTeamName(), teamDTO.getItemId())) {
            throw new RuntimeException("该项目下已存在同名队伍");
        }

        Team team = new Team();
        team.setTeamName(teamDTO.getTeamName());
        team.setSportItem(item);

        if (teamDTO.getDeptId() != null) {
            Department dept = departmentRepository.findById(teamDTO.getDeptId()).orElse(null);
            team.setDepartment(dept);
        }

        Team saved = teamRepository.save(team);
        return convertToDTO(saved);
    }

    @Override
    @Transactional
    public TeamDTO updateTeam(Integer id, TeamDTO teamDTO) {
        Team team = teamRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("队伍不存在"));

        team.setTeamName(teamDTO.getTeamName());

        if (teamDTO.getDeptId() != null) {
            Department dept = departmentRepository.findById(teamDTO.getDeptId()).orElse(null);
            team.setDepartment(dept);
        }

        Team saved = teamRepository.save(team);
        return convertToDTO(saved);
    }

    @Override
    @Transactional
    public void deleteTeam(Integer id) {
        Team team = teamRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("队伍不存在"));

        List<Enrollment> enrollments = enrollmentRepository.findByTeamId(id);
        if (!enrollments.isEmpty()) {
            throw new RuntimeException("该队伍下有报名记录，无法删除");
        }

        team.setStatus(0);
        teamRepository.save(team);
    }

    @Override
    public TeamDTO getTeamById(Integer id) {
        Team team = teamRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("队伍不存在"));
        return convertToDTO(team);
    }

    private TeamDTO convertToDTO(Team team) {
        TeamDTO dto = new TeamDTO();
        dto.setId(team.getId());
        dto.setTeamName(team.getTeamName());
        dto.setStatus(team.getStatus());

        if (team.getSportItem() != null) {
            dto.setItemId(team.getSportItem().getId());
            dto.setItemName(team.getSportItem().getItemName());
        }

        if (team.getDepartment() != null) {
            dto.setDeptId(team.getDepartment().getId());
            dto.setDeptName(team.getDepartment().getDeptName());
        }

        long memberCount = enrollmentRepository.findByTeamId(team.getId()).size();
        dto.setMemberCount((int) memberCount);

        dto.setCreateTime(team.getCreateTime());
        return dto;
    }
}
