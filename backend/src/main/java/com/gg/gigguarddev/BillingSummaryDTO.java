package com.gg.gigguarddev;

import java.util.List;

public class BillingSummaryDTO {
    private double totalAmount;
    private long totalHours;
    private long totalSessions;
    private List<InsuranceSession> sessions;

    // Constructors
    public BillingSummaryDTO(double totalAmount, long totalHours, long totalSessions, List<InsuranceSession> sessions) {
        this.totalAmount = totalAmount;
        this.totalHours = totalHours;
        this.totalSessions = totalSessions;
        this.sessions = sessions;
    }

    // Getters and Setters
    public double getTotalAmount() { return totalAmount; }
    public long getTotalHours() { return totalHours; }
    public long getTotalSessions() { return totalSessions; }
    public List<InsuranceSession> getSessions() { return sessions; }
}
