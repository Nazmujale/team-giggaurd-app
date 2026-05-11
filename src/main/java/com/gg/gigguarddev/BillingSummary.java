package com.gg.gigguarddev;
import lombok.Data;

import java.util.List;

@Data
public class BillingSummary {

    private Long userId;
    private double totalAmount;
    private int totalSessions;
    private double totalHours;
    private List<InsuranceSession> sessions;

}
