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

## Como executar

```bash
cd backend
dotnet restore
dotnet run --project src/API
```

API disponível em `https://localhost:7xxx` (ver `launchSettings.json`). Health check: `GET /api/health`.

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
