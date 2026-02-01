package com.kleos.billing.consumer;

import com.kleos.billing.invoice.InvoiceService;
import com.kleos.shared.events.MatterCreatedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class MatterEventConsumer {

  private static final Logger log = LoggerFactory.getLogger(MatterEventConsumer.class);

  private final InvoiceService invoiceService;

  public MatterEventConsumer(InvoiceService invoiceService) {
    this.invoiceService = invoiceService;
  }

  @KafkaListener(
      topics = "${kafka.topics.matter-created:matter-created}",
      groupId = "${spring.kafka.consumer.group-id:billing-service}")
  public void onMatterCreated(MatterCreatedEvent event) {
    invoiceService.createDraftFromMatter(event);
    log.info("Draft invoice created for matter {}", event.matterId());
  }
}
