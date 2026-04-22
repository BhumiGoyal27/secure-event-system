package com.project.backend.service;

import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
public class EventConsumer {

    @RabbitListener(queues = "eventQueue")
    public void receiveMessage(String message) {
        System.out.println("Received Message: " + message);
    }
}