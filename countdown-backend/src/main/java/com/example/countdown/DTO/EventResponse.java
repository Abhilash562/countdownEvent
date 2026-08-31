package com.example.countdown.DTO;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EventResponse {

	private Long id;
    private String name;
    private LocalDateTime registrationDeadline;
}
