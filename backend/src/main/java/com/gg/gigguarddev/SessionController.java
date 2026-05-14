package com.gg.gigguarddev;

import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "*")
public class SessionController {

    private final SessionRepository repository;
    private final UserRepository userRepository;
    private final PolicyRepository policyRepository;
    //   private final double RATE_PER_SECOND = 0.0005; // Equals $1.80/hour

    public SessionController(SessionRepository repository, UserRepository userRepository, PolicyRepository policyRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
        this.policyRepository = policyRepository;
    }

//    @PostMapping("/start")
//    public InsuranceSession start(@RequestParam String name) {
//        InsuranceSession session = new InsuranceSession();
//        session.setFreelancerName(name);
//        session.setStartTime(LocalDateTime.now());
//        session.setStatus("ACTIVE");
//        session.setTotalCost(0.0);
//        return repository.save(session);
//    }

    //    @PostMapping("/start")
//    public InsuranceSession start(@RequestParam Long userId, @RequestParam String policyNumber) {
//        User user = userRepository.findById(userId).orElseThrow();
//        PolicyDetail policy = policyRepository.findById(policyNumber).orElseThrow();
//
//        InsuranceSession session = new InsuranceSession();
//        session.setUser(user);
//        session.setStartTime(LocalDateTime.now());
//        session.setStatus("ACTIVE");
//
//        // We can now pull the rate directly from the Policy table!
//        // session.setRate(policy.getHourlyRate());
//
//        return repository.save(session);
//    }
    @PostMapping("/start")
    public InsuranceSession start(@RequestParam Long userId, @RequestParam String policyNumber) {
        // 1. Fetch the User and Policy from their respective tables
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        PolicyDetail policy = policyRepository.findById(policyNumber)
                .orElseThrow(() -> new RuntimeException("Policy not found"));

        // 2. Create the session and link the actual DB objects (Foreign Keys)
        InsuranceSession session = new InsuranceSession();
        System.out.println("Linking Session to User ID: " + user.getUserId());
        session.setUser(user);
        session.setPolicy(policy);

        // 3. Logic Change: Set the readable fields for your history table
        session.setFreelancerName(user.getFirstName() + " " + user.getLastName());
        session.setPolicyNumber(policy.getPolicyNumber());

        // 4. Standard Metadata
        session.setStartTime(LocalDateTime.now());
        System.out.println("LOCAL TIME FROM JSON"+session.getStartTime());
        session.setStatus("ACTIVE");
        session.setTotalCost(0.0);

        return repository.save(session);
    }
    @PostMapping("/stop/{id}")
    public InsuranceSession stop(@PathVariable Long id) {

        // 1. Fetch the session
        InsuranceSession session = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        // 2. Explicitly grab the policy
        PolicyDetail policy = session.getPolicy();

        if (policy == null) {
            throw new RuntimeException("No policy associated with this session!");
        }

        // 3. Define the 8-hour safety window
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime eightHourMark = session.getStartTime().plusMinutes(2);
        LocalDateTime nineHourMark = session.getStartTime().plusMinutes(3);
        // CHANGE STARTS HERE: Check if we need to cap the time
        // LOGIC: 8 Hours Work + 1 Hour Bonus
        if (now.isAfter(nineHourMark)) {
            // Case 1: More than 9 hours passed -> Cap at 8 hours
            session.setEndTime(eightHourMark);
            session.setStatus("AUTO_STOPPED");
        } else if (now.isAfter(eightHourMark)) {
            // Case 2: In the "Bonus Hour" (between 8 and 9 hours) -> Cap at 8 hours
            session.setEndTime(eightHourMark);
            session.setStatus("COMPLETED_WITH_BONUS");
        } else {
            // Case 3: Normal stop under 8 hours
            session.setEndTime(now);
            session.setStatus("COMPLETED");
        }

        // 4. Now Java knows exactly what 'policy' is
        Long hourlyRate = policy.getHourlyRate();

        // ... rest of your calculation logic
        System.out.println("LOCAL END TIME FROM JSON"+session.getEndTime());

        // Calculation (Always uses the endTime set above)
        long seconds = java.time.Duration.between(session.getStartTime(), session.getEndTime()).getSeconds();
        double ratePerSecond = policy.getHourlyRate().doubleValue() / 3600.0;
        session.setTotalCost(seconds * ratePerSecond);

        // REMOVED: session.setStatus("COMPLETED"); <- This was overwriting your logic!

        return repository.save(session);

    }

    // New GetMapping for Work History
    @GetMapping("/user/{userId}")
    public List<InsuranceSession> getWorkHistory(@PathVariable Long userId) {
        // 1. Check if the user exists (optional, but good for error handling)
        if (!userRepository.existsById(userId)) {
            throw new RuntimeException("User not found with ID: " + userId);
        }

        // 2. Pull all sessions for this specific user
        return repository.findByUser_UserIdOrderByStartTimeDesc(userId);
    }
}