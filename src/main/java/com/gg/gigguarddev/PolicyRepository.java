package com.gg.gigguarddev;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PolicyRepository extends JpaRepository<PolicyDetail, String> {
    List<PolicyDetail> findByUserUserId(Long userId);
}
