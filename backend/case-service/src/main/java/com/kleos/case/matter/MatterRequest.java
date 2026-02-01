package com.kleos.case.matter;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public record MatterRequest(
    @NotBlank String reference,
    @NotBlank String title,
    @NotBlank String status,
    @NotNull UUID clientId
) {}
