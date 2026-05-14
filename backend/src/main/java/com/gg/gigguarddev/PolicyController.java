package com.gg.gigguarddev;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/policies")
@CrossOrigin(origins = "*")
public class PolicyController {

    private final PolicyRepository policyRepository;
    private final UserRepository userRepository;

    public PolicyController(PolicyRepository policyRepository, UserRepository userRepository) {
        this.policyRepository = policyRepository;
        this.userRepository = userRepository;
    }

    @PostMapping
    public PolicyDetail createPolicy(@RequestBody PolicyDetail policy, @RequestParam Long userId) {
        // Link the policy to the user before saving
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        policy.setUser(user);
        return policyRepository.save(policy);
    }

    public List<PolicyDetail> getAllPolicies() {

        return policyRepository.findAll();
    }


    @GetMapping("/user/{userId}")
    public PolicyDetail getPolicyByUserId(@PathVariable Long userId) {
        return policyRepository.findAll().stream()
                .filter(p -> p.getUser().getUserId().equals(userId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Policy not found for user: " + userId));
    }

}
