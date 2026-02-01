package com.kleos.shared.events;

import java.time.Instant;

public record MatterCreatedEvent(
    String matterId,
    String clientId,
    String reference,
    String title,
    Instant createdAt
) {}
