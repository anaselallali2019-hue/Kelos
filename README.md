# Gestion Cabinet Avocat (style Kleos)

Monorepo fullstack pour une application de gestion de cabinet avocat.
Stack: React (Vite + TS + Tailwind), backend Java Spring Boot en
microservices, Kafka pour les evenements.

## Fonctionnalites (MVP)

- CRM clients et contacts
- Gestion des dossiers (matters) et etapes
- Suivi du temps (time entries)
- Facturation et devis
- Dashboard d activite
- Notifications internes via Kafka

## Architecture

```
frontend (React)
  -> API Gateway (optionnel) / Services REST
     - identity-service (auth JWT)
     - case-service (clients, matters, time)
     - billing-service (invoices)
  -> Kafka (events)
  -> Postgres (par service)
```

## Lancer en local

### 1) Infra (Kafka + Postgres)

```
docker compose up -d
```

Kafka expose 29092 pour usage local.

### 2) Backend (Spring Boot)

```
cd backend
mvn -pl case-service -am spring-boot:run
mvn -pl billing-service -am spring-boot:run
mvn -pl identity-service -am spring-boot:run
```

Ports par defaut:
- identity-service: 8083
- case-service: 8081
- billing-service: 8082

### 3) Frontend

```
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Variables d environnement

Backend:
- `SPRING_DATASOURCE_URL` (ex: jdbc:postgresql://localhost:5432/kleos_case)
- `SPRING_DATASOURCE_USERNAME` (defaut: kleos)
- `SPRING_DATASOURCE_PASSWORD` (defaut: kleos)
- `KAFKA_BOOTSTRAP_SERVERS` (defaut: localhost:29092)
- `SECURITY_JWT_SECRET` (identique pour tous les services)

Frontend:
- `VITE_API_BASE_URL` (defaut: http://localhost:8081)

## API (extraits)

Identity:
- POST `/api/auth/login` -> token JWT

Case:
- GET `/api/clients`
- POST `/api/clients`
- GET `/api/matters`
- POST `/api/matters` (publie event Kafka)
- POST `/api/time-entries`

Billing:
- GET `/api/invoices`
- POST `/api/invoices`
- Event consumer: `matter-created`

## Notes

- Ce repo fournit une base solide avec bonnes pratiques (DTO, services,
  validations, securite JWT, Kafka).
- Pour production: ajouter observabilite (tracing), vault/secrets,
  CI/CD, tests de charge, et durcissement securite.