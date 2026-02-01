package com.kleos.billing.invoice;

import java.math.BigDecimal;
import java.time.Instant;

public record InvoiceResponse(
    String id,
    String number,
    String matterId,
    String clientId,
    String status,
    BigDecimal totalAmount,
    String currency,
    Instant issuedAt,
    Instant createdAt
) {}
