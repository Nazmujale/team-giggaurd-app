package com.gg.gigguarddev;


import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users") // This matches the path in your 404 error
@CrossOrigin(origins = "*")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // This handles the POST request you just tried
    @PostMapping
    public User createUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    // Useful for checking if users were saved
    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}