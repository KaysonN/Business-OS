# Business OS — Frontend

Frontend do **Business OS**, desenvolvido com foco em experiência do usuário, manutenibilidade e consistência visual.

## Stack tecnológica

| Tecnologia | Uso |
|---|---|
| **React** | Biblioteca de interface |
| **TypeScript** | Tipagem estática e segurança em tempo de compilação |
| **Vite** | Bundler e servidor de desenvolvimento |
| **Tailwind CSS** | Estilização utilitária e responsiva |
| **shadcn/ui** | Componentes acessíveis e customizáveis |
| **TanStack Query** | Gerenciamento de estado servidor, cache e sincronização |
| **React Hook Form** | Formulários performáticos com validação integrada |
| **Zod** | Schemas de validação e inferência de tipos |
| **Framer Motion** | Animações e transições de interface |
| **React Router** | Roteamento client-side |
| **Lucide Icons** | Biblioteca de ícones consistente |

## Princípios arquiteturais

- **Arquitetura modular** — Código organizado por features e módulos de domínio, com separação clara entre páginas, componentes, hooks e serviços.
- **Componentes reutilizáveis** — UI construída a partir de componentes composáveis e desacoplados, evitando duplicação.
- **Design System** — Base visual unificada com tokens de cor, tipografia e espaçamento via Tailwind e shadcn/ui.
- **Responsividade** — Layouts adaptáveis para desktop, tablet e mobile desde o início.
- **Dark Mode** — Suporte nativo a tema claro e escuro, com preferência persistida pelo usuário.
- **Fácil manutenção** — Tipagem forte com TypeScript, validação com Zod e padrões consistentes de organização de pastas.

## Como executar

```bash
cd frontend
npm install
npm run dev
```

App disponível em `http://localhost:5173`.

## Estrutura

```
frontend/
├── src/
│   ├── components/     # Componentes compartilhados e UI base (shadcn/ui)
│   ├── features/       # Módulos por domínio
│   ├── lib/            # Utilitários, query client
│   ├── hooks/          # Hooks globais
│   └── routes/         # Definição de rotas
├── components.json     # Configuração shadcn/ui
└── public/
```

> **Nota:** Recomenda-se **Node.js 20+** para compatibilidade total com as versões mais recentes das ferramentas. O projeto foi configurado para funcionar com Node 18.
