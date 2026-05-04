package com.gg.gigguarddev;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
public class PolicyDetail {
    @Id
    private String policyNumber; // Usually a String like "POL-12345"

    private String occupation;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private Long hourlyRate;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user; // This creates the Foreign Key in SQLite
}
