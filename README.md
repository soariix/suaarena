# ArenaPass — SuaArena

> Plataforma completa de venda de ingressos e gestão de eventos ao vivo, com foco em cultura nordestina: forró, vaquejada, rodeio, festivais e muito mais.

Desenvolvida em arquitetura monorepo, a plataforma oferece experiências distintas para três perfis: **usuários** (compra e acompanhamento de ingressos), **produtores de eventos** (criação, gestão e dashboard) e **porteiros** (check-in por QR Code).

---

## Stack Tecnológica

### Backend
- **NestJS** (Node.js) — framework modular com TypeScript
- **TypeORM** — ORM com suporte a PostgreSQL
- **PostgreSQL 16** — banco de dados relacional
- **Passport + JWT** — autenticação com access token e refresh token
- **Swagger** — documentação automática da API em `/api/docs`
- **Nodemailer** — envio de e-mails transacionais (confirmação, recuperação de senha)
- **QRCode** — geração de QR Codes para ingressos
- **@nestjs/throttler** — rate limiting
- **@nestjs/schedule** — tarefas agendadas (expiração de lotes, etc.)

### Frontend
- **React 18** com **TypeScript**
- **Vite** — bundler e servidor de desenvolvimento
- **Tailwind CSS** — estilização utility-first com design system próprio
- **React Router v6** — roteamento com layouts por perfil
- **Zustand** — estado global de autenticação
- **TanStack Query (React Query)** — cache, sincronização e loading states
- **React Hook Form + Zod** — formulários com validação tipada
- **Day.js** — formatação de datas
- **Lucide React** — ícones
- **qrcode.react + html5-qrcode** — geração e leitura de QR Codes

### Infraestrutura
- **Docker + Docker Compose** — containerização completa
- **Nginx** — servindo o frontend em produção com proxy reverso

---

## Estrutura do Projeto

```
arenapass/
├── docker-compose.yml
├── package.json              # Monorepo root (npm workspaces)
├── backend/                  # API NestJS
│   └── src/
│       ├── entities/         # Entidades TypeORM (User, Event, Order, Ticket…)
│       ├── modules/          # Módulos por domínio
│       └── database/         # Seed de dados
└── frontend/                 # SPA React
    └── src/
        ├── pages/            # Páginas organizadas por perfil (public, user, organizer, gatekeeper)
        ├── components/       # Componentes reutilizáveis (EventCard, BatchSelector…)
        ├── services/         # Chamadas à API REST
        ├── stores/           # Estado global (Zustand)
        ├── layouts/          # Layouts por perfil de usuário
        └── types/            # Tipos TypeScript globais
```

---

## Módulos da API

| Módulo | Descrição |
|---|---|
| `auth` | Login, registro, refresh token, recuperação de senha |
| `users` | Gestão de perfis de usuário |
| `events` | CRUD de eventos, publicação e filtros por categoria/cidade |
| `tickets` | Emissão, transferência e status de ingressos (com QR Code) |
| `ticket-batches` | Lotes de ingressos com preço, quantidade e vigência |
| `orders` | Criação e gestão de pedidos de compra |
| `artists` | Cadastro e associação de artistas a eventos |
| `social` | Favoritos e seguir artistas |
| `checkin` | Validação de ingressos por QR Code (porteiros) |
| `dashboard` | Métricas, vendas e relatórios para produtores |
| `notifications` | Notificações para usuários |
| `mail` | Envio de e-mails (confirmação de compra, boas-vindas) |

---

## Perfis de Usuário

| Role | Descrição |
|---|---|
| `user` | Compra ingressos, acompanha pedidos, favorita eventos |
| `organizer` | Cria eventos, configura lotes, acessa dashboard e artistas |
| `gatekeeper` | Realiza check-in de ingressos via QR Code |
| `admin` | Acesso administrativo geral |

---

## Fluxo de Compra

1. Usuário navega pelos eventos na homepage ou filtra por categoria
2. Seleciona um evento e escolhe o lote desejado
3. Define a quantidade de ingressos e conclui a compra
4. Recebe a confirmação com o QR Code do ingresso por e-mail
5. Na entrada do evento, o porteiro escaneia o QR Code para check-in

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) >= 20
- [Docker](https://www.docker.com/) e Docker Compose

---

## Como Rodar

### Com Docker (recomendado)

```bash
# Sobe banco de dados, API e frontend de uma vez
docker-compose up --build
```

| Serviço | URL |
|---|---|
| Frontend | http://localhost:3000 |
| API | http://localhost:3001/api |
| Swagger | http://localhost:3001/api/docs |

### Desenvolvimento Local

```bash
# 1. Instale as dependências do monorepo
npm install

# 2. Configure as variáveis de ambiente
cp backend/.env.example backend/.env
# edite backend/.env com suas credenciais

# 3. Suba apenas o banco de dados
docker-compose up postgres -d

# 4. Inicie backend + frontend com hot-reload
npm run dev
```

---

## Variáveis de Ambiente

Crie `backend/.env` com:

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

# E-mail (opcional em desenvolvimento)
MAIL_HOST=smtp.example.com
MAIL_PORT=587
MAIL_USER=user@example.com
MAIL_PASS=senha
```

---

## Scripts Disponíveis

```bash
# Na raiz do monorepo
npm run dev           # Backend + frontend em paralelo (hot-reload)
npm run dev:backend   # Apenas o backend (watch mode)
npm run dev:frontend  # Apenas o frontend (Vite)
npm run build         # Build de produção
npm run test          # Testes do backend
```

---

## Documentação da API

Com o servidor rodando, acesse o Swagger em:

```
http://localhost:3001/api/docs
```

---

## Licença

Projeto privado. Todos os direitos reservados.
