package com.gg.gigguarddev;

import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class PolicyDetailDTO {


    private String policyNumber; // Usually a String like "POL-12345"

    private String occupation;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private Long hourlyRate;
    private String userName;
}
