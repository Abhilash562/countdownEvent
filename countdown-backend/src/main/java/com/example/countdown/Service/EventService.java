package com.example.countdown.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.countdown.DTO.EventRequest;
import com.example.countdown.DTO.EventResponse;
import com.example.countdown.Entity.Event;
import com.example.countdown.Exceptions.EventNotFoundException;
import com.example.countdown.Repository.EventRepository;

@Service
public class EventService {
	
	@Autowired
	private EventRepository eventRepository;

    public EventResponse createEvent(EventRequest request) {

        Event event = new Event(
                request.getName(),
                request.getRegistrationDeadline()
        );

        Event savedEvent = eventRepository.save(event);

        return mapToResponse(savedEvent);
    }

    
    public EventResponse getEvent(Long id) {

        Event event = eventRepository.findById(id)
                .orElseThrow(() ->
                        new EventNotFoundException(id));

        return mapToResponse(event);
    }

    public List<EventResponse> getAllEvents() {

        return eventRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public EventResponse updateEvent(
            Long id,
            EventRequest request) {

        Event event = eventRepository.findById(id)
                .orElseThrow(() ->
                        new EventNotFoundException(id));

        event.setName(request.getName());
        event.setRegistrationDeadline(
                request.getRegistrationDeadline()
        );

        Event updatedEvent =
                eventRepository.save(event);

        return mapToResponse(updatedEvent);
    }

    public void deleteEvent(Long id) {

        Event event = eventRepository.findById(id)
                .orElseThrow(() ->
                        new EventNotFoundException(id));

        eventRepository.delete(event);
    }

    private EventResponse mapToResponse(Event event) {

        return new EventResponse(
                event.getId(),
                event.getName(),
                event.getRegistrationDeadline()
        );
    }

}
