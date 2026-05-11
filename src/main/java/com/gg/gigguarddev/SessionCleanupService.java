package com.gg.gigguarddev;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SessionCleanupService {

    private final SessionRepository repository;

    public SessionCleanupService (SessionRepository repository){
        this.repository=repository;
    }
    // Runs every 5 minutes (300,000 milliseconds)

    @Scheduled(fixedRate = 60000)// checks every 1 minute
    public  void  autoStopOldSession(){
        LocalDateTime nineHoursAgo = LocalDateTime.now().minusMinutes(3);

        List<InsuranceSession> overdueSessions =
                repository.findByStatusAndStartTimeBefore("ACTIVE", nineHoursAgo);

        for (InsuranceSession session : overdueSessions) {
            // Force stop at the 8-hour mark
            LocalDateTime eightHourMark = session.getStartTime().plusMinutes(2);
            session.setEndTime(eightHourMark);
            session.setStatus("AUTO_STOPPED");

            if (session.getPolicy() != null) {
                long totalSeconds = java.time.Duration.between(session.getStartTime(), session.getEndTime()).getSeconds();
                double ratePerSecond = session.getPolicy().getHourlyRate().doubleValue() / 3600.0;
                session.setTotalCost(totalSeconds * ratePerSecond);
            }

            repository.save(session);
            System.out.println("Scheduler: Auto-stopped session " + session.getId());
        }
    }

}
