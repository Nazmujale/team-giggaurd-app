package com.gg.gigguarddev;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/policy")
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

    @GetMapping
    public List<PolicyDetail> getAllPolicies() {
        return policyRepository.findAll();
    }

    @GetMapping("/policyDetail/{userId}")
    public PolicyDetailDTO getPolicyDetail(@PathVariable Long userId)
    {
        System.out.println(userId);
        PolicyDetail policyDetail= policyRepository.findByUserUserId(userId);
        System.out.println(policyDetail);
        PolicyDetailDTO policyDetailDTO = new PolicyDetailDTO();
        policyDetailDTO.setPolicyNumber(policyDetail.getPolicyNumber());
        policyDetailDTO.setUserName(policyDetail.getUser().getFirstName());
        policyDetailDTO.setOccupation(policyDetail.getOccupation());
        policyDetailDTO.setStartDate(policyDetail.getStartDate());
        policyDetailDTO.setEndDate(policyDetail.getEndDate());
        policyDetailDTO.setHourlyRate(policyDetail.getHourlyRate());
        System.out.println(policyDetailDTO);
        return policyDetailDTO;

    }

}
