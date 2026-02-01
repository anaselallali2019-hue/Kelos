package com.kleos.case.matter;

import java.time.Instant;

public record MatterResponse(
    String id,
    String reference,
    String title,
    String status,
    String clientId,
    Instant openedAt,
    Instant updatedAt
) {}
