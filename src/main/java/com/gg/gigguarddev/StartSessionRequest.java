package com.gg.gigguarddev;
//             DTO-----------------
public class StartSessionRequest {
    // ID of the user starting the session
    private Long userId;

    // Policy linked to the session
    private String policyNumber;

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getPolicyNumber() {
        return policyNumber;
    }

    public void setPolicyNumber(String policyNumber) {
        this.policyNumber = policyNumber;
    }
}

