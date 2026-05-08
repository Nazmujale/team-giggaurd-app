package com.gg.gigguarddev;

import jakarta.persistence.*;
import lombok.Data;
import lombok.ToString;

import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "policy_detail")
@ToString(exclude = "user")
public class PolicyDetail {

    @Id
    @Column(name = "policy_number")
    private String policyNumber;

    @Column(name = "occupation")
    private String occupation;

    @Column(name = "start_date")
    private LocalDateTime startDate;

    @Column(name = "end_date")
    private LocalDateTime endDate;

    @Column(name = "hourly_rate")
    private Long hourlyRate;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}


