package com.kleos.case.matter;

import com.kleos.shared.events.MatterCreatedEvent;
import java.time.Instant;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class MatterService {

  private final MatterRepository matterRepository;
  private final KafkaTemplate<String, MatterCreatedEvent> kafkaTemplate;
  private final String matterCreatedTopic;

  public MatterService(
      MatterRepository matterRepository,
      KafkaTemplate<String, MatterCreatedEvent> kafkaTemplate,
      @Value("${kafka.topics.matter-created:matter-created}") String matterCreatedTopic) {
    this.matterRepository = matterRepository;
    this.kafkaTemplate = kafkaTemplate;
    this.matterCreatedTopic = matterCreatedTopic;
  }

  @Transactional(readOnly = true)
  public List<MatterResponse> listMatters() {
    return matterRepository.findAll().stream().map(this::toResponse).toList();
  }

  @Transactional
  public MatterResponse createMatter(MatterRequest request) {
    matterRepository.findByReference(request.reference())
        .ifPresent(existing -> {
          throw new ResponseStatusException(HttpStatus.CONFLICT, "Reference already exists");
        });

    Matter matter = new Matter();
    matter.setReference(request.reference());
    matter.setTitle(request.title());
    matter.setStatus(request.status());
    matter.setClientId(request.clientId());

    Matter saved = matterRepository.save(matter);
    publishMatterCreated(saved);
    return toResponse(saved);
  }

  private void publishMatterCreated(Matter matter) {
    MatterCreatedEvent event = new MatterCreatedEvent(
        matter.getId().toString(),
        matter.getClientId().toString(),
        matter.getReference(),
        matter.getTitle(),
        Instant.now()
    );
    kafkaTemplate.send(matterCreatedTopic, event.matterId(), event);
  }

  private MatterResponse toResponse(Matter matter) {
    return new MatterResponse(
        matter.getId().toString(),
        matter.getReference(),
        matter.getTitle(),
        matter.getStatus(),
        matter.getClientId().toString(),
        matter.getOpenedAt(),
        matter.getUpdatedAt()
    );
  }
}
