package com.kleos.case.matter;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MatterRepository extends JpaRepository<Matter, UUID> {
  Optional<Matter> findByReference(String reference);
}
