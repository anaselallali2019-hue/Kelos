package com.kleos.identity.auth;

import com.kleos.identity.user.UserAccount;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

  private final SecretKey key;
  private final String issuer;
  private final long ttlSeconds;

  public JwtService(
      @Value("${security.jwt.secret}") String secret,
      @Value("${security.jwt.issuer}") String issuer,
      @Value("${security.jwt.ttl-seconds:3600}") long ttlSeconds) {
    this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    this.issuer = issuer;
    this.ttlSeconds = ttlSeconds;
  }

  public TokenResult issueToken(UserAccount user) {
    Instant now = Instant.now();
    Instant expiresAt = now.plusSeconds(ttlSeconds);

    String token = Jwts.builder()
        .subject(user.id())
        .issuer(issuer)
        .issuedAt(Date.from(now))
        .expiration(Date.from(expiresAt))
        .claim("email", user.email())
        .claim("roles", user.roles())
        .signWith(key, SignatureAlgorithm.HS256)
        .compact();

    return new TokenResult(token, expiresAt);
  }

  public record TokenResult(String token, Instant expiresAt) {}
}
