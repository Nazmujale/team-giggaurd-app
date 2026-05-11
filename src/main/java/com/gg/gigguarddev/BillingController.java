package com.gg.gigguarddev;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/billing")
@CrossOrigin(origins = "*")
public class BillingController {

    @Autowired
    private BillingService billingService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<BillingSummaryDTO> getBilling(@PathVariable Long userId) {
        BillingSummaryDTO summary = billingService.getUserBillingSummary(userId);
        return ResponseEntity.ok(summary);
    }

}
