package com.gg.gigguarddev;

import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.util.List;

@RestController
@RequestMapping("/api/billing")
@CrossOrigin(origins = "*")
public class BillingController {

    private final SessionRepository sessionRepo;

    public BillingController(SessionRepository sessionRepo) {
        this.sessionRepo = sessionRepo;
    }

    @GetMapping("/user/{userId}")
    public BillingSummary getBillingSummary(@PathVariable Long userId) {

            // 1. Fetch completed sessions
            List<InsuranceSession> sessions =
                    sessionRepo.findAllByUser_UserIdAndStatusOrderByStartTimeDesc(userId, "COMPLETED");

            BillingSummary summary = new BillingSummary();
            summary.setUserId(userId);
            summary.setSessions(sessions);
            summary.setTotalSessions(sessions.size());

            // 2. Calculate Totals
            double totalCost = 0;
            double totalHours = 0;

            for (InsuranceSession session : sessions) {
                // Add to total cost (checking for nulls)
                if (session.getTotalCost() != null) {
                    totalCost += session.getTotalCost();
                }

                // Calculate duration between startTime and endTime
                if (session.getStartTime() != null && session.getEndTime() != null) {
                    Duration duration = Duration.between(session.getStartTime(), session.getEndTime());
                    totalHours += duration.toMinutes() / 60.0;
                }
            }

            summary.setTotalAmount(totalCost);
            summary.setTotalHours(Math.round(totalHours * 100.0) / 100.0); // Round to 2 decimal places

            return summary;
        }

    }




