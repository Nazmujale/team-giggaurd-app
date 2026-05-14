package com.gg.gigguarddev;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class InsuranceSession {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String freelancerName;
    private String policyNumber; // Add this so the setter has a place to put the data

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime startTime;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime endTime;
    private Double totalCost;
    private String status;

    @ManyToOne
    @JoinColumn(name = "policy_ref") // Changed name to avoid conflict with the String field
    @JsonIgnoreProperties({"user", "sessions"}) // Prevents loading nested objects
    private PolicyDetail policy;

    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonIgnoreProperties({"policies", "sessions", "password"}) // Hide sensitive/heavy data
    private User user;

    // NO MANUAL SETTERS HERE - Lombok @Data handles them automatically!
}