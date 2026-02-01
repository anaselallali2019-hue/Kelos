package com.kleos.case.time;

import java.time.Instant;
import java.time.LocalDate;

public record TimeEntryResponse(
    String id,
    String matterId,
    String lawyer,
    Integer minutes,
    String description,
    LocalDate entryDate,
    Instant createdAt
) {}
