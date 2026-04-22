package com.project.backend.service;

import com.project.backend.model.Event;
import com.project.backend.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    public Event saveEvent(String message, String type) {
        Event event = new Event();
        event.setMessage(message);
        event.setType(type);
        event.setTimestamp(LocalDateTime.now());

        return eventRepository.save(event);
    }

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }
}