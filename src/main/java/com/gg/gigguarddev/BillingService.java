package com.gg.gigguarddev;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BillingService {

    @Autowired
    private SessionRepository sessionRepository;

    public BillingSummaryDTO getUserBillingSummary(Long userId) {
        List<InsuranceSession> sessions = sessionRepository.findByUser_UserIdOrderByStartTimeDesc(userId);

        double totalAmount = sessions.stream()
                .mapToDouble(s -> s.getTotalCost() != null ? s.getTotalCost() : 0.0)
                .sum();

        // Calculate total hours (summing the duration of all sessions)
        long totalSeconds = sessions.stream()
                .filter(s -> s.getEndTime() != null)
                .mapToLong(s -> java.time.Duration.between(s.getStartTime(), s.getEndTime()).getSeconds())
                .sum();

        long totalHours = totalSeconds / 3600;

        return new BillingSummaryDTO(totalAmount, totalHours, sessions.size(), sessions);
    }
}
