package com.project.backend.service;

import com.project.backend.model.User;
import com.project.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EventProducer eventProducer;

    @Autowired
private EventService eventService;

public User saveUser(User user) {
    User savedUser = userRepository.save(user);

    eventService.saveEvent(
        "User created: " + savedUser.getEmail(),
        "USER_CREATED"
    );

    eventProducer.sendMessage("User created: " + savedUser.getEmail());

    return savedUser;
}
}