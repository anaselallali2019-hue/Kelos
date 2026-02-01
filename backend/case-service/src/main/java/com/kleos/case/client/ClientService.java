package com.kleos.case.client;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ClientService {

  private final ClientRepository clientRepository;

  public ClientService(ClientRepository clientRepository) {
    this.clientRepository = clientRepository;
  }

  @Transactional(readOnly = true)
  public List<ClientResponse> listClients() {
    return clientRepository.findAll().stream().map(this::toResponse).toList();
  }

  @Transactional
  public ClientResponse createClient(ClientRequest request) {
    Client client = new Client();
    client.setName(request.name());
    client.setEmail(request.email());
    client.setPhone(request.phone());
    client.setAddress(request.address());
    Client saved = clientRepository.save(client);
    return toResponse(saved);
  }

  private ClientResponse toResponse(Client client) {
    return new ClientResponse(
        client.getId().toString(),
        client.getName(),
        client.getEmail(),
        client.getPhone(),
        client.getAddress(),
        client.getCreatedAt()
    );
  }
}
