package com.gg.gigguarddev;

import org.springframework.web.bind.annotation.*;

import java.util.NoSuchElementException;
import java.util.Optional;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class ProfileController {


    private final UserRepository userRepository;

    public ProfileController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/{userId}")
    public UserDTO getProfile(@PathVariable Long userId)
    {
        User user = userRepository.findByUserId(userId)
                .orElseThrow(NoSuchElementException::new);
         UserDTO userDTO = new UserDTO();
         userDTO.setName(user.getFirstName()+" "+user.getLastName());
         userDTO.setCity(user.getCity());
         userDTO.setEircode(user.getEircode());
         userDTO.setEmail(user.getEmail());
         userDTO.setCounty(user.getCounty());
         userDTO.setPhoneNumber(user.getPhoneNumber());
         return userDTO;
    }
}
