package com.gg.gigguarddev;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface SessionRepository extends JpaRepository<InsuranceSession, Long> {
    //List<InsuranceSession> findAllByOrderByStartTimeDesc();
    List<InsuranceSession> findByUser_UserIdOrderByStartTimeDesc(Long userId);

    // New method for the scheduler
    List<InsuranceSession> findByStatusAndStartTimeBefore(String status, LocalDateTime time);
}