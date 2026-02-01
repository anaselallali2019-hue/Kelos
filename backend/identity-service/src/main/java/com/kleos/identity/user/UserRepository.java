package com.kleos.identity.user;

import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Repository;

@Repository
public class UserRepository {

  private final Map<String, UserAccount> usersByEmail = new ConcurrentHashMap<>();

  public UserRepository(PasswordEncoder passwordEncoder) {
    UserAccount admin = new UserAccount(
        UUID.randomUUID().toString(),
        "admin@cabinet.local",
        passwordEncoder.encode("admin123"),
        Set.of("ADMIN", "LAWYER")
    );
    usersByEmail.put(normalize(admin.email()), admin);
  }

  public Optional<UserAccount> findByEmail(String email) {
    return Optional.ofNullable(usersByEmail.get(normalize(email)));
  }

  private String normalize(String email) {
    return email == null ? "" : email.toLowerCase(Locale.ROOT);
  }
}
