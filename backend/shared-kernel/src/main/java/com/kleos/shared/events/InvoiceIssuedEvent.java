package com.kleos.shared.events;

import java.time.Instant;

public record InvoiceIssuedEvent(
    String invoiceId,
    String matterId,
    String clientId,
    String status,
    Instant issuedAt
) {}
