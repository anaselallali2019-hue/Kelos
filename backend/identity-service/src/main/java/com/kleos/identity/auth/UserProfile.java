package com.kleos.identity.auth;

import java.util.Set;

public record UserProfile(
    String id,
    String email,
    Set<String> roles
) {}
