# SuaArena

Plataforma completa de venda de ingressos e gestão de eventos ao vivo. Desenvolvida com arquitetura monorepo, o sistema oferece experiências distintas para usuários, organizadores e porteiros (gatekeeper).

## Visão Geral

SuaArena permite que organizadores criem e gerenciem eventos (shows, vaquejadas, festivais), configurem lotes de ingressos, acompanhem vendas via dashboard e se comuniquem com o público. Usuários podem comprar ingressos, favoritar eventos e acompanhar artistas. Porteiros realizam check-in por QR Code diretamente no celular.

---

## Stack Tecnológica

### Backend
- **NestJS** (Node.js) — framework modular com TypeScript
- **TypeORM** — ORM com suporte a PostgreSQL
- **PostgreSQL 16** — banco de dados relacional
- **Passport + JWT** — autenticação com access token e refresh token
- **Swagger** — documentação automática da API (`/api/docs`)
- **Nodemailer** — envio de e-mails (confirmação, recuperação de senha)
- **QRCode** — geração de QR Codes para ingressos
- **@nestjs/throttler** — rate limiting
- **@nestjs/schedule** — tarefas agendadas

### Frontend
- **React 18** com **TypeScript**
- **Vite** — bundler
- **Tailwind CSS** — estilização utility-first
- **React Router v6** — roteamento
- **Zustand** — gerenciamento de estado global (auth)
- **TanStack Query** — cache e sincronização de dados
- **React Hook Form + Zod** — formulários com validação
- **Leaflet / React Leaflet** — mapas interativos
- **qrcode.react + html5-qrcode** — geração e leitura de QR Codes
- **Lucide React** — ícones

### Infraestrutura
- **Docker + Docker Compose** — containerização completa
- **Nginx** — servindo o frontend em produção

---

## Estrutura do Projeto

```
arenapass/
├── docker-compose.yml
├── package.json           # Monorepo root (npm workspaces)
├── backend/               # API NestJS
│   └── src/
│       ├── entities/      # Entidades TypeORM
│       ├── modules/       # Módulos por domínio
│       └── database/      # Seed de dados
└── frontend/              # SPA React
    └── src/
        ├── pages/         # Páginas por perfil de usuário
        ├── components/    # Componentes reutilizáveis
        ├── services/      # Chamadas à API
        ├── stores/        # Estado global (Zustand)
        └── layouts/       # Layouts por perfil
```

---

## Módulos da API

| Módulo | Descrição |
|---|---|
| `auth` | Login, registro, refresh token, recuperação de senha |
| `users` | Gestão de usuários e perfis |
| `events` | CRUD de eventos, publicação, filtros |
| `tickets` | Emissão, transferência e status de ingressos |
| `ticket-batches` | Lotes de ingressos com preço e quantidade |
| `orders` | Pedidos de compra |
| `artists` | Cadastro e associação de artistas a eventos |
| `social` | Favoritos e seguir artistas |
| `checkin` | Validação de ingressos por QR Code |
| `dashboard` | Métricas e relatórios para organizadores |
| `notifications` | Notificações para usuários |
| `mail` | Envio de e-mails transacionais |

---

## Perfis de Usuário

| Role | Acesso |
|---|---|
| `user` | Compra de ingressos, favoritos, histórico |
| `organizer` | Criação de eventos, lotes, dashboard, artistas |
| `gatekeeper` | Check-in de ingressos por QR Code |
| `admin` | Acesso administrativo geral |

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) >= 20
- [Docker](https://www.docker.com/) e Docker Compose

---

## Como Rodar

### Com Docker (recomendado)

```bash
# Suba todos os serviços (banco, API e frontend)
docker-compose up --build
```

| Serviço | URL |
|---|---|
| Frontend | http://localhost:3000 |
| API | http://localhost:3001/api |
| Swagger | http://localhost:3001/api/docs |

### Desenvolvimento Local

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   ```bash
   cp backend/.env.example backend/.env
   # edite backend/.env com suas credenciais
   ```

3. **Suba apenas o banco de dados:**
   ```bash
   docker-compose up postgres -d
   ```

4. **Inicie o projeto em modo desenvolvimento:**
   ```bash
   npm run dev
   ```
   Isso inicia o backend e o frontend simultaneamente com hot-reload.

---

## Variáveis de Ambiente

Crie um arquivo `.env` na pasta `backend/` com as seguintes variáveis:

```env
NODE_ENV=development
PORT=3001

# Banco de dados
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=suaarena

# JWT
JWT_SECRET=seu_secret_aqui
JWT_REFRESH_SECRET=seu_refresh_secret_aqui

# E-mail (opcional para desenvolvimento)
MAIL_HOST=smtp.example.com
MAIL_PORT=587
MAIL_USER=user@example.com
MAIL_PASS=senha
```

---

## Scripts Disponíveis

Na raiz do monorepo:

```bash
npm run dev          # Inicia backend + frontend em desenvolvimento
npm run dev:backend  # Apenas o backend (watch mode)
npm run dev:frontend # Apenas o frontend (Vite)
npm run build        # Build de produção (backend + frontend)
npm run test         # Testes do backend
```

---

## Documentação da API

Com o servidor rodando, acesse a documentação interativa gerada pelo Swagger em:

```
http://localhost:3001/api/docs
```

---

## Licença

Projeto privado. Todos os direitos reservados.
