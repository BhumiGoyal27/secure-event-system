package com.project.backend.controller;

import com.project.backend.model.User;
import com.project.backend.service.UserService;
import com.project.backend.repository.UserRepository; // ✅ ADD THIS
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List; // ✅ ADD THIS

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*") // optional but recommended
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository; // ✅ ADD THIS

    // ✅ CREATE USER
    @PostMapping
    public User createUser(@RequestBody User user) {
        return userService.saveUser(user);
    }

    // ✅ ADD THIS METHOD (IMPORTANT)
    @GetMapping
    public List<User> getUsers() {
        return userRepository.findAll();
    }
    @DeleteMapping("/{id}")
public void deleteUser(@PathVariable Long id) {
    userRepository.deleteById(id);
}
}