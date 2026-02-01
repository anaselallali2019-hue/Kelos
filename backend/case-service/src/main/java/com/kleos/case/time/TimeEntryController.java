package com.kleos.case.time;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/time-entries")
public class TimeEntryController {

  private final TimeEntryService timeEntryService;

  public TimeEntryController(TimeEntryService timeEntryService) {
    this.timeEntryService = timeEntryService;
  }

  @GetMapping
  public List<TimeEntryResponse> listEntries() {
    return timeEntryService.listEntries();
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public TimeEntryResponse createEntry(@Valid @RequestBody TimeEntryRequest request) {
    return timeEntryService.createEntry(request);
  }
}
