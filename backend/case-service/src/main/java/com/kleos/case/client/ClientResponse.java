package com.kleos.case.client;

import java.time.Instant;

public record ClientResponse(
    String id,
    String name,
    String email,
    String phone,
    String address,
    Instant createdAt
) {}
