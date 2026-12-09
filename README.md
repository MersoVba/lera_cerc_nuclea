# LERA Regulatório 360 - Monorepo

> Plataforma de gestão regulatória para compliance e fintech - v1.0.0

[![Backend CI/CD](https://github.com/[owner]/[repo]/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/[owner]/[repo]/actions/workflows/backend-ci.yml)
[![Frontend CI/CD](https://github.com/[owner]/[repo]/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/[owner]/[repo]/actions/workflows/frontend-ci.yml)

## 📋 Visão Geral

LERA Regulatório 360 é uma aplicação **monorepo moderna** alinhada aos padrões profissionais de desenvolvimento. Construída com tecnologias enterprise-grade:

- **Backend**: NestJS 10+ + TypeORM + PostgreSQL
- **Frontend**: React 18+ + TypeScript + Vite
- **Segurança**: JWT, bcrypt, Helmet, CORS, Rate Limiting
- **Testes**: Jest (Backend) + Vitest (Frontend)
- **CI/CD**: GitHub Actions com pipelines automatizados
- **Containerização**: Docker + Docker Compose
- **Workspace Manager**: pnpm workspaces

## 🏗️ Estrutura do Monorepo

```
lera-regulatorio-360/
├── apps/
│   ├── api/                          # Backend NestJS
│   │   ├── src/
│   │   │   ├── common/               # Decorators, Guards, Filters, Interceptors
│   │   │   ├── config/               # Configuração dinâmica (ConfigService)
│   │   │   ├── database/
│   │   │   │   ├── entities/        # TypeORM Entities
│   │   │   │   ├── migrations/      # Database Migrations
│   │   │   │   └── seeders/         # Seed Scripts
│   │   │   ├── modules/              # Feature Modules
│   │   │   │   ├── auth/            # Authentication & Authorization
│   │   │   │   └── users/           # User Management
│   │   │   └── main.ts
│   │   ├── test/                     # E2E Tests
│   │   ├── jest.config.js
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   └── web/                          # Frontend React + Vite
│       ├── src/
│       │   ├── components/           # Componentes reutilizáveis
│       │   ├── pages/               # Páginas/Layouts
│       │   ├── hooks/               # Custom Hooks
│       │   ├── services/            # API Services
│       │   ├── types/               # TypeScript Types
│       │   └── App.tsx
│       ├── test/                    # Unit/Integration Tests
│       ├── vite.config.ts
│       ├── Dockerfile
│       └── package.json
│
├── packages/
│   ├── common/                       # Código compartilhado (types, utils, constants)
│   ├── database/                     # Shared database entities
│   └── testing/                      # Testing utilities e mocks
│
├── .github/workflows/
│   ├── backend-ci.yml               # Backend CI/CD Pipeline
│   ├── frontend-ci.yml              # Frontend CI/CD Pipeline
│   └── deploy.yml                   # Deployment Pipeline (future)
│
├── docker-compose.yml               # Local development stack
├── package.json                     # Root monorepo config
├── pnpm-workspace.yaml              # Workspace configuration
├── tsconfig.base.json               # Base TypeScript configuration
└── README.md
```

## 🚀 Quick Start

### Pré-requisitos

- **Node.js**: 22+
- **pnpm**: 9+ (workspace manager)
- **Docker & Docker Compose**: Para ambiente completo (opcional)

### Instalação Local

```bash
# 1. Clone o repositório
git clone https://github.com/[owner]/lera-regulatorio-360.git
cd lera-regulatorio-360

# 2. Instale dependências (todos os workspaces)
pnpm install

# 3. Configure as variáveis de ambiente
cp apps/api/.env.example apps/api/.env
# Edite .env conforme necessário
```

### Desenvolvimento

#### Sem Docker - Terminais Separados

```bash
# Terminal 1: Backend (NestJS)
pnpm api:dev

# Terminal 2: Frontend (Vite)
pnpm web:dev

# Terminal 3: PostgreSQL (localmente ou via docker)
docker run -d \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=lera_regulatorio \
  -p 5432:5432 \
  postgres:16-alpine
```

Após inicializar, acesse:
- 🔵 Frontend: http://localhost:3001
- 🟢 Backend API: http://localhost:3000
- 📚 API Docs: http://localhost:3000/api/docs

#### Com Docker Compose - Ambiente Completo

```bash
# Inicie todos os serviços
pnpm docker:up

# Visualize os logs
pnpm docker:logs

# Parar os serviços
pnpm docker:down
```

## 📦 Scripts Disponíveis

### Root Level (Monorepo)
```bash
pnpm setup              # Instala dependências
pnpm dev                # Inicia todos os apps em dev mode
pnpm build              # Compila todos os apps
pnpm test               # Executa testes de todos os apps
pnpm lint               # Lint em todos os apps
pnpm type-check         # Type check em todos os apps
pnpm format             # Formata código em todos os apps
```

### Backend Only (`apps/api`)
```bash
pnpm api:dev            # Inicia em dev mode (watch)
pnpm api:build          # Build para produção
pnpm test:api           # Executa testes unitários
pnpm test:e2e           # Executa testes E2E
pnpm db:migrate         # Executa migrações do banco
pnpm db:seed            # Popula banco de dados com dados iniciais
pnpm lint               # ESLint + Prettier check
```

### Frontend Only (`apps/web`)
```bash
pnpm web:dev            # Inicia dev server (Vite)
pnpm web:build          # Build para produção
pnpm test:web           # Executa testes
pnpm lint               # ESLint + Prettier check
```

## 🔐 Segurança Implementada

### ✅ Autenticação & Autorização
- **JWT Bearer Token**: Tokens com expiração configurável
- **Password Hashing**: bcrypt com salt adequado
- **Role-Based Access Control (RBAC)**: @Roles() decorator
- **Public Routes**: @Public() decorator para rotas abertas

### ✅ Proteção HTTP
- **Helmet**: Security headers automáticos
- **CORS**: Configurável por ambiente
- **Input Validation**: class-validator + DTO validation
- **Rate Limiting**: Pronto para implementação com express-rate-limit

### ✅ Monitoramento
- **Exception Filters**: Tratamento centralizado de erros
- **Logging Interceptor**: Requisições HTTP logadas
- **TypeORM Logging**: Queries SQL em desenvolvimento

### 🔄 Checklist de Segurança

```bash
# Validar dependências por vulnerabilidades
pnpm audit

# Verificar secrets commitados (pre-commit hook)
# Configure git hooks com husky (futuro)

# Validar CORS configurado
# Revisar JWT_SECRET em produção
# Garantir HTTPS em produção
# Implementar rate-limiting
```

## 🧪 Testes

### Backend (Jest)
```bash
# Testes unitários
pnpm test:api

# Testes com coverage
pnpm test:api -- --coverage

# Testes E2E
pnpm test:e2e

# Watch mode
pnpm test:api -- --watch
```

### Frontend (Vitest)
```bash
# Testes
pnpm test:web

# UI mode
pnpm test:web:ui

# Coverage
pnpm test:web:coverage

# Watch mode
pnpm test:web -- --watch
```

## 📚 API Documentation

A documentação da API está disponível via **Swagger**:

```
http://localhost:3000/api/docs
```

### Endpoints Principais (Base: `/api/v1`)

#### Autenticação
```
POST   /auth/register        # Registro de novo usuário
POST   /auth/login           # Login (retorna JWT)
POST   /auth/refresh         # Refresh token (futuro)
```

#### Usuários
```
GET    /users                # Listar usuários (requer auth)
GET    /users/:id            # Detalhe do usuário
PATCH  /users/:id            # Atualizar usuário
DELETE /users/:id            # Deletar usuário
```

## 🐳 Docker

### Build Local

```bash
# Build das imagens
pnpm docker:build

# Ou com docker-compose diretamente
docker-compose build
```

### Configuração de Ambiente

Arquivo: `apps/api/.env`

```env
# Application
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:3001

# Database
DB_HOST=postgres
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=lera_regulatorio

# JWT
JWT_SECRET=change-this-to-a-secure-random-string-32-chars-min
JWT_EXPIRES_IN=1h

# Encryption (futuro)
ENCRYPTION_KEY=change-this-32-chars-minimum
```

## 🔄 CI/CD Pipeline

GitHub Actions com dois workflows paralelos:

### 1. Backend CI (`backend-ci.yml`)
- ✅ Lint (ESLint + Prettier)
- ✅ Type Check (tsc)
- ✅ Unit Tests (Jest)
- ✅ Build
- Disparado em: Push/PR para `main` ou `develop`, arquivos em `apps/api/**`

### 2. Frontend CI (`frontend-ci.yml`)
- ✅ Lint (ESLint + Prettier)
- ✅ Type Check (tsc)
- ✅ Unit Tests (Vitest)
- ✅ Build
- Disparado em: Push/PR para `main` ou `develop`, arquivos em `apps/web/**`

### Status de Deployment
Futuro: Adicionar workflows de deploy para staging/production.

## 📖 Arquitetura Detalhada

### Backend - Modular Architecture (NestJS)

```
src/
├── common/                          # Shared Cross-Cutting Concerns
│   ├── decorators/
│   │   └── index.ts                # @Public(), @Roles()
│   ├── dto/
│   │   └── pagination.dto.ts       # Shared DTOs
│   ├── exceptions/
│   │   └── business.exception.ts   # Custom exceptions
│   ├── filters/
│   │   └── all-exceptions.filter   # Global exception handler
│   ├── guards/
│   │   ├── jwt-auth.guard.ts       # JWT validation
│   │   └── roles.guard.ts          # RBAC enforcement
│   └── interceptors/
│       ├── logging.interceptor.ts
│       └── transform.interceptor.ts
│
├── config/
│   └── index.ts                    # ConfigService setup
│
├── database/
│   ├── entities/                   # TypeORM entities
│   │   ├── user.entity.ts
│   │   └── audit-log.entity.ts
│   ├── migrations/                 # Liquibase-style versioning
│   │   └── 001_initial.sql
│   └── seeders/
│       └── index.ts               # Initial data load
│
├── modules/                        # Feature Modules
│   ├── auth/
│   │   ├── auth.module.ts         # Module definition
│   │   ├── auth.controller.ts     # HTTP endpoints
│   │   ├── auth.service.ts        # Business logic
│   │   ├── dto/
│   │   │   ├── login.dto.ts
│   │   │   ├── register.dto.ts
│   │   │   └── auth-response.dto.ts
│   │   └── strategies/
│   │       └── jwt.strategy.ts     # Passport strategy
│   │
│   └── users/
│       ├── users.module.ts
│       ├── users.controller.ts
│       ├── users.service.ts
│       ├── dto/
│       └── spec/
│           └── users.service.spec.ts
│
├── app.module.ts                   # Root module
└── main.ts                         # Bootstrap
```

### Frontend - Component Architecture (React)

```
src/
├── components/                     # Reusable UI Components
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.spec.tsx
│   │   └── index.ts
│   ├── Form/
│   │   ├── TextField.tsx
│   │   ├── SelectField.tsx
│   │   └── index.ts
│   └── Layout/
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       └── MainLayout.tsx
│
├── pages/                          # Page Components
│   ├── auth/
│   │   ├── LoginPage.tsx
│   │   └── RegisterPage.tsx
│   ├── dashboard/
│   │   └── DashboardPage.tsx
│   └── users/
│       ├── UserListPage.tsx
│       └── UserDetailPage.tsx
│
├── hooks/                          # Custom React Hooks
│   ├── useAuth.ts
│   ├── useFetch.ts
│   └── useForm.ts
│
├── services/                       # API Services
│   ├── api.ts                      # Axios config
│   ├── auth.service.ts
│   ├── users.service.ts
│   └── types.ts
│
├── types/                          # TypeScript Types
│   ├── api.types.ts
│   ├── user.types.ts
│   └── index.ts
│
├── utils/                          # Utilitários
│   ├── format.ts
│   ├── validation.ts
│   └── constants.ts
│
├── styles/                         # Global Styles
│   ├── globals.css
│   └── tailwind.config.ts
│
├── App.tsx                         # Root component
├── main.tsx                        # React DOM render
└── router.tsx                      # React Router setup
```

## 🤝 Contribuindo

### Padrão de Commits

Use **Conventional Commits**:

```
feat(auth): implementar renovação de token
fix(users): corrigir validação de email
docs(readme): atualizar instruções de setup
style(api): formatar código com prettier
test(auth): adicionar testes de login
refactor(common): simplificar guard de roles
```

### Workflow de Features

```bash
# 1. Crie uma branch
git checkout -b feature/sua-feature

# 2. Faça commits
git commit -m "feat(module): descrição"

# 3. Teste localmente
pnpm test
pnpm lint

# 4. Push e crie PR
git push origin feature/sua-feature
```

### Padrões de Código

✅ **Deve-se fazer**:
- Use TypeScript com `strict: true`
- Commits com convenção Conventional Commits
- Teste novo código (mínimo 70% de cobertura)
- Documente mudanças significativas
- Use ESLint + Prettier

❌ **Não faça**:
- `console.log` em código de produção
- Commits sem mensagem descritiva
- Variáveis com nomes genéricos (`data`, `x`, `result`)
- Funções com mais de 50 linhas
- Hardcode de valores (use .env)

## 📋 Checklist Pré-GitHub

- [ ] Remover dados sensíveis (credentials, tokens)
- [ ] Revisar `.env.example` - não incluir valores reais
- [ ] Executar `pnpm test` - 100% passing
- [ ] Executar `pnpm lint` - sem errors
- [ ] Executar `pnpm build` - compilação OK
- [ ] Revisar `README.md` - instruções atualizadas
- [ ] Adicionar `LICENSE` (MIT recomendado)
- [ ] Revisar `.gitignore` - arquivo correto
- [ ] Testar localmente com Docker Compose
- [ ] Validar GitHub Actions workflows

## 📄 Licença

MIT License - veja [LICENSE](LICENSE) para detalhes

## 👨‍💻 Autores

- **Emerson Abreu Dev** - [@MersoAbreuDev](https://github.com/MersoAbreuDev)
- Com suporte de AI Assistant usando Copilot SDK

## 📞 Suporte

Para dúvidas ou issues:
1. Abra uma [GitHub Issue](https://github.com/[owner]/lera-regulatorio-360/issues)
2. Consulte a [documentação do projeto](docs/)
3. Revise o arquivo de [CONTRIBUTING.md](CONTRIBUTING.md)

---

**Versão**: 1.0.0  
**Data**: Dezembro 2024  
**Status**: 🚀 Pronto para GitHub  
**Próximas Fases**: Payments, Webhooks, Real-time Notifications
