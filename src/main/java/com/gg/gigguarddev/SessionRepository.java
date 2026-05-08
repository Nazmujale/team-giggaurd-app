package com.gg.gigguarddev;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SessionRepository extends JpaRepository<InsuranceSession, Long> {
    //List<InsuranceSession> findAllByOrderByStartTimeDesc();
    List<InsuranceSession> findByUser_UserIdOrderByStartTimeDesc(Long userId);

    List<InsuranceSession> findAllByUser_UserIdAndStatusOrderByStartTimeDesc(Long userId, String completed);
}