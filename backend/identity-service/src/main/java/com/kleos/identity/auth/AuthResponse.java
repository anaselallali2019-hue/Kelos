package com.kleos.identity.auth;

import java.time.Instant;

public record AuthResponse(
    String token,
    Instant expiresAt,
    UserProfile user
) {}
