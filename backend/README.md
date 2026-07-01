# Business OS — Backend

Backend do **Business OS**, desenvolvido com foco em manutenibilidade, escalabilidade e separação clara de responsabilidades.

## Stack tecnológica

| Tecnologia | Uso |
|---|---|
| **C#** | Linguagem principal |
| **.NET 9** | Runtime e SDK |
| **ASP.NET Core Web API** | Camada de exposição HTTP |
| **Clean Architecture** | Organização em camadas (Domain, Application, Infrastructure, API) |
| **Domain-Driven Design (DDD)** | Modelagem orientada ao domínio de negócio |
| **Entity Framework Core** | ORM e acesso a dados |
| **PostgreSQL** | Banco de dados relacional principal |
| **Redis** | Cache distribuído e sessões |
| **Hangfire** | Processamento de jobs em background |
| **MediatR** | Padrão mediator para commands, queries e eventos |
| **FluentValidation** | Validação declarativa de requests |
| **Serilog** | Logging estruturado |
| **JWT Authentication** | Autenticação stateless baseada em tokens |
| **Docker** | Containerização para desenvolvimento e deploy |

## Princípios arquiteturais

- **Modularidade** — Funcionalidades organizadas por módulos e bounded contexts, facilitando evolução independente de cada domínio.
- **Baixo acoplamento** — Camadas e módulos se comunicam por contratos bem definidos (interfaces, DTOs, eventos de domínio), sem dependências diretas entre implementações.
- **Escalabilidade** — Separação entre API, processamento assíncrono (Hangfire) e cache (Redis), permitindo escalar componentes de forma independente.
- **Organização por domínio** — Entidades, value objects, agregados e regras de negócio concentrados na camada de Domain, isolados de infraestrutura e frameworks.

## Authentication

JWT Bearer authentication is enabled. All endpoints require a valid token except:

- `GET /api/health`
- `POST /api/auth/login`

### Default dev user (seeded on startup)

| Field | Value |
|---|---|
| Username | `admin` |
| Email | `admin@businessos.com` |
| Password | `admin` |
| Role | Admin |

### API endpoints

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Authenticate with **email or username** and receive JWT |
| GET | `/api/users` | Required | List all users |
| GET | `/api/users/{id}` | Required | Get user by id |
| POST | `/api/users` | Required | Create user |
| PUT | `/api/users/{id}` | Required | Update user |
| DELETE | `/api/users/{id}` | Required | Delete user |

Swagger UI: `http://localhost:5143/swagger` — use **Authorize** with `Bearer {token}`.

### Database

```bash
# From project root — PostgreSQL on port 5433 (avoids conflict with local Postgres)
docker-compose up -d

# Start API (uses appsettings.Development.json → localhost:5433)
dotnet run --project src/API
```

> If you use your own PostgreSQL instance, update `ConnectionStrings:DefaultConnection` in `appsettings.Development.json`.

## Estrutura

```
backend/
├── BusinessOS.sln
├── src/
│   ├── Domain/
│   ├── Application/
│   ├── Infrastructure/
│   └── API/
└── tests/
```

> **Nota:** O ambiente atual utiliza **.NET 8** (SDK instalado). O target planejado é .NET 9 — atualize o SDK quando disponível e altere o `TargetFramework` nos `.csproj`.
