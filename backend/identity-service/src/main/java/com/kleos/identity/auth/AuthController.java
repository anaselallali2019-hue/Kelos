package com.kleos.identity.auth;

import com.kleos.identity.user.UserAccount;
import com.kleos.identity.user.UserService;
import jakarta.validation.Valid;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

  private final UserService userService;
  private final JwtService jwtService;

  public AuthController(UserService userService, JwtService jwtService) {
    this.userService = userService;
    this.jwtService = jwtService;
  }

  @PostMapping("/login")
  public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
    UserAccount user = userService.authenticate(request.email(), request.password())
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));

    JwtService.TokenResult tokenResult = jwtService.issueToken(user);
    UserProfile profile = new UserProfile(user.id(), user.email(), user.roles());
    return ResponseEntity.ok(new AuthResponse(tokenResult.token(), tokenResult.expiresAt(), profile));
  }

  @GetMapping("/me")
  public UserProfile me(@AuthenticationPrincipal Jwt jwt) {
    Set<String> roles = jwt.getClaimAsStringList("roles") == null
        ? Set.of()
        : jwt.getClaimAsStringList("roles").stream().collect(java.util.stream.Collectors.toSet());
    return new UserProfile(jwt.getSubject(), jwt.getClaimAsString("email"), roles);
  }
}
