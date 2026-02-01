package com.kleos.case.matter;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/matters")
public class MatterController {

  private final MatterService matterService;

  public MatterController(MatterService matterService) {
    this.matterService = matterService;
  }

  @GetMapping
  public List<MatterResponse> listMatters() {
    return matterService.listMatters();
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public MatterResponse createMatter(@Valid @RequestBody MatterRequest request) {
    return matterService.createMatter(request);
  }
}
