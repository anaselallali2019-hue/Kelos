package com.kleos.billing.invoice;

import com.kleos.shared.events.MatterCreatedEvent;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class InvoiceService {

  private final InvoiceRepository invoiceRepository;

  public InvoiceService(InvoiceRepository invoiceRepository) {
    this.invoiceRepository = invoiceRepository;
  }

  @Transactional(readOnly = true)
  public List<InvoiceResponse> listInvoices() {
    return invoiceRepository.findAll().stream().map(this::toResponse).toList();
  }

  @Transactional
  public InvoiceResponse createInvoice(InvoiceRequest request) {
    Invoice invoice = new Invoice();
    invoice.setNumber(generateNumber());
    invoice.setMatterId(request.matterId());
    invoice.setClientId(request.clientId());
    invoice.setStatus("DRAFT");
    invoice.setTotalAmount(request.totalAmount());
    invoice.setCurrency(request.currency());
    Invoice saved = invoiceRepository.save(invoice);
    return toResponse(saved);
  }

  @Transactional
  public InvoiceResponse createDraftFromMatter(MatterCreatedEvent event) {
    Invoice invoice = new Invoice();
    invoice.setNumber(generateNumber());
    invoice.setMatterId(UUID.fromString(event.matterId()));
    invoice.setClientId(UUID.fromString(event.clientId()));
    invoice.setStatus("DRAFT");
    invoice.setTotalAmount(BigDecimal.ZERO);
    invoice.setCurrency("EUR");
    Invoice saved = invoiceRepository.save(invoice);
    return toResponse(saved);
  }

  private String generateNumber() {
    String datePart = LocalDate.now().format(DateTimeFormatter.BASIC_ISO_DATE);
    String randomPart = UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    return "INV-" + datePart + "-" + randomPart;
  }

  private InvoiceResponse toResponse(Invoice invoice) {
    return new InvoiceResponse(
        invoice.getId().toString(),
        invoice.getNumber(),
        invoice.getMatterId().toString(),
        invoice.getClientId().toString(),
        invoice.getStatus(),
        invoice.getTotalAmount(),
        invoice.getCurrency(),
        invoice.getIssuedAt(),
        invoice.getCreatedAt()
    );
  }
}
package com.kleos.billing.invoice;

import com.kleos.shared.events.MatterCreatedEvent;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class InvoiceService {

  private final InvoiceRepository invoiceRepository;
  private final AtomicInteger sequence = new AtomicInteger(1000);

  public InvoiceService(InvoiceRepository invoiceRepository) {
    this.invoiceRepository = invoiceRepository;
  }

  @Transactional(readOnly = true)
  public List<InvoiceResponse> listInvoices() {
    return invoiceRepository.findAll().stream().map(this::toResponse).toList();
  }

  @Transactional
  public InvoiceResponse createInvoice(InvoiceRequest request) {
    Invoice invoice = new Invoice();
    invoice.setNumber(generateNumber());
    invoice.setMatterId(request.matterId());
    invoice.setClientId(request.clientId());
    invoice.setStatus("ISSUED");
    invoice.setTotalAmount(request.totalAmount());
    invoice.setCurrency(request.currency());
    invoice.setIssuedAt(Instant.now());

    Invoice saved = invoiceRepository.save(invoice);
    return toResponse(saved);
  }

  @Transactional
  public void createDraftFromMatter(MatterCreatedEvent event) {
    invoiceRepository.findByNumber(event.reference())
        .ifPresent(existing -> {
          throw new ResponseStatusException(HttpStatus.CONFLICT, "Invoice already exists");
        });

    Invoice invoice = new Invoice();
    invoice.setNumber(generateNumber());
    invoice.setMatterId(java.util.UUID.fromString(event.matterId()));
    invoice.setClientId(java.util.UUID.fromString(event.clientId()));
    invoice.setStatus("DRAFT");
    invoice.setTotalAmount(BigDecimal.ZERO);
    invoice.setCurrency("EUR");

    invoiceRepository.save(invoice);
  }

  private String generateNumber() {
    return "INV-" + LocalDate.now() + "-" + sequence.getAndIncrement();
  }

  private InvoiceResponse toResponse(Invoice invoice) {
    return new InvoiceResponse(
        invoice.getId().toString(),
        invoice.getNumber(),
        invoice.getMatterId().toString(),
        invoice.getClientId().toString(),
        invoice.getStatus(),
        invoice.getTotalAmount(),
        invoice.getCurrency(),
        invoice.getIssuedAt(),
        invoice.getCreatedAt()
    );
  }
}
