package com.example.sports.repository;

import com.example.sports.entity.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TeamRepository extends JpaRepository<Team, Integer> {

    List<Team> findBySportItemId(Integer itemId);

    List<Team> findBySportItemIdAndStatus(Integer itemId, Integer status);

    boolean existsByTeamNameAndSportItemId(String teamName, Integer itemId);
}
