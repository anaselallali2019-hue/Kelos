package com.kleos.case.time;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TimeEntryService {

  private final TimeEntryRepository timeEntryRepository;

  public TimeEntryService(TimeEntryRepository timeEntryRepository) {
    this.timeEntryRepository = timeEntryRepository;
  }

  @Transactional(readOnly = true)
  public List<TimeEntryResponse> listEntries() {
    return timeEntryRepository.findAll().stream().map(this::toResponse).toList();
  }

  @Transactional
  public TimeEntryResponse createEntry(TimeEntryRequest request) {
    TimeEntry entry = new TimeEntry();
    entry.setMatterId(request.matterId());
    entry.setLawyer(request.lawyer());
    entry.setMinutes(request.minutes());
    entry.setDescription(request.description());
    entry.setEntryDate(request.entryDate());
    TimeEntry saved = timeEntryRepository.save(entry);
    return toResponse(saved);
  }

  private TimeEntryResponse toResponse(TimeEntry entry) {
    return new TimeEntryResponse(
        entry.getId().toString(),
        entry.getMatterId().toString(),
        entry.getLawyer(),
        entry.getMinutes(),
        entry.getDescription(),
        entry.getEntryDate(),
        entry.getCreatedAt()
    );
  }
}
