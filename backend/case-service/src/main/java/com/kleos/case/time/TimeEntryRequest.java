package com.kleos.case.time;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.UUID;

public record TimeEntryRequest(
    @NotNull UUID matterId,
    @NotBlank String lawyer,
    @NotNull @Min(1) Integer minutes,
    String description,
    @NotNull LocalDate entryDate
) {}
