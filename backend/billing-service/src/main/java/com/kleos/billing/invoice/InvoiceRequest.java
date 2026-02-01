package com.kleos.billing.invoice;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.UUID;

public record InvoiceRequest(
    @NotNull UUID matterId,
    @NotNull UUID clientId,
    @NotNull @DecimalMin("0.0") BigDecimal totalAmount,
    @NotBlank String currency
) {}
