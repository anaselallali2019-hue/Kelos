package com.kleos.identity.user;

import java.util.Set;

public record UserAccount(
    String id,
    String email,
    String passwordHash,
    Set<String> roles
) {}
