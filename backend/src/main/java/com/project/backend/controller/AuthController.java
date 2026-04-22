package com.project.backend.controller;
import java.util.List;

import com.project.backend.model.User;
import com.project.backend.repository.UserRepository;
import com.project.backend.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

@PostMapping("/login")
public String login(@RequestBody User user) {

    List<User> users = userRepository.findByEmail(user.getEmail());

    if (users.isEmpty()) {
        throw new RuntimeException("User not found");
    }

    User existingUser = null;

    for (User u : users) {
        if (u.getPassword() != null &&
            u.getPassword().equals(user.getPassword())) {
            existingUser = u;
            break;
        }
    }

    if (existingUser == null) {
        throw new RuntimeException("Wrong password");
    }

    return jwtUtil.generateToken(existingUser.getEmail());
}
}