# BusinessOS

> Plataforma operacional modular para pequenas e médias empresas.

BusinessOS é uma plataforma SaaS B2B construída para centralizar operações essenciais de uma empresa em um único sistema.

Ao invés de utilizar diversas ferramentas isoladas para CRM, financeiro, dashboards, automações e gestão de dados, o BusinessOS oferece uma arquitetura modular onde todos os módulos compartilham a mesma base de informações.

---

# Objetivos

- Centralizar informações da empresa
- Automatizar processos repetitivos
- Transformar dados em decisões
- Reduzir tarefas manuais
- Aumentar produtividade
- Melhorar gestão financeira
- Permitir crescimento através de módulos

---

# Principais módulos

## CRM

- Cadastro de clientes
- Histórico completo
- Timeline
- Pipeline
- Tags
- Notas
- Arquivos

---

## Financeiro

- Contas a receber
- Contas a pagar
- PIX
- Boletos
- Fluxo de caixa
- Cobranças automáticas
- Controle de inadimplência

---

## Analytics

- Upload de Excel
- Upload CSV
- Dashboards automáticos
- KPIs
- Indicadores
- Relatórios
- Exportação PDF
- Exportação Excel

---

## Automações

Fluxos baseados em eventos.

Exemplos:

Quando um cliente é criado

→ enviar email

→ criar cobrança

→ avisar vendedor

---

Quando um pagamento é confirmado

→ atualizar status

→ emitir recibo

→ liberar acesso

---

## Dashboard

Visão geral da empresa.

- Receita
- Clientes
- Cobranças
- Fluxo de caixa
- Indicadores
- Pendências
- Alertas

---

# Arquitetura

BusinessOS segue princípios de Clean Architecture.

```
src/

BusinessOS.Api
BusinessOS.Application
BusinessOS.Domain
BusinessOS.Infrastructure
BusinessOS.Persistence
BusinessOS.Shared
```

Cada módulo possui responsabilidades bem definidas, favorecendo manutenção, testes e escalabilidade.

---

# Stack

## Backend

- .NET 9
- ASP.NET Core
- Entity Framework Core
- PostgreSQL
- Redis
- Hangfire
- MediatR
- FluentValidation
- JWT Authentication
- Serilog

---

## Frontend

- React
- TypeScript
- Vite
- TailwindCSS
- shadcn/ui
- TanStack Query
- React Hook Form
- Zod
- Framer Motion
- Recharts

---

## Infraestrutura

- Docker
- Docker Compose
- GitHub Actions
- Azure
- RabbitMQ
- MinIO

---

# Princípios

- Arquitetura modular
- Componentes reutilizáveis
- Design System próprio
- Responsividade
- Dark Mode
- Performance
- Segurança
- Escalabilidade
- Multiempresa (Multi-Tenant)

---

# Roadmap

- [ ] CRM
- [ ] Financeiro
- [ ] Dashboard
- [ ] Analytics
- [ ] Upload de Planilhas
- [ ] Automações
- [ ] Notificações
- [ ] Integração WhatsApp
- [ ] API Pública
- [ ] Marketplace de Plugins
- [ ] IA para geração de insights
- [ ] Aplicativo Mobile

---

# Visão

Construir uma plataforma operacional capaz de substituir diversas ferramentas isoladas, oferecendo uma experiência moderna, intuitiva e altamente personalizável para empresas de qualquer segmento.