# Modern Multiplayer Chausar TMA - Development Roadmap

This roadmap outlines the steps to build a Gen-Z styled, Play-to-Earn Chausar game on Telegram.

## Phase 1: Planning & Setup (Current Phase)
- [x] Define Game Concept & Aesthetics (Done)
- [x] Initialize Project Repository & Folder Structure (Done)
- [ ] Select Tech Stack (Next.js, Node.js, Socket.io, MongoDB, grammY)

## Phase 2: Backend Core (Node.js + Socket.io)
- [ ] Set up Node.js Express server.
- [ ] Implement Socket.io for real-time communication.
    - [ ] Room creation logic (PvP, Matchmaking).
    - [ ] Game state management (Turn-based logic for Chausar).
    - [ ] Real-time dice roll synchronization.
- [ ] Database Connection (MongoDB/PostgreSQL).
    - [ ] User Schema (Balance, Stats).
    - [ ] Game History Schema.

## Phase 3: Frontend Development (React/Next.js)
- [ ] Setup Next.js with Tailwind CSS.
- [ ] Design the "Gen-Z" Theme (Neon/Cyberpunk, Animations).
- [ ] Implement Views:
    - [ ] Landing/Loading Screen ("Let's get this bread!").
    - [ ] Main Dashboard (Play, Wallet, Tasks).
    - [ ] Game Board (3D Dice, Token movement).
- [ ] Integrate Telegram WebApp SDK (`window.Telegram.WebApp`).

## Phase 4: Smart Contract / Web3 Integration (Optional/Later)
- [ ] Connect TON Wallet (TonConnect).
- [ ] Implement 'CHSR' Token logic (or off-chain ledger first).
- [ ] Withdrawal system simulation.

## Phase 5: Telegram Bot Integration
- [ ] Build the entry point Bot using `grammY` or `telegraf`.
- [ ] commands: `/start`, `/play`, `/help`.
- [ ] Deep linking for invite referrals.

## Phase 6: Admin Panel
- [ ] Dashboard to view active users and games.
- [ ] User management (Ban/Approve withdrawals).

## Phase 7: Testing & Deployment
- [ ] Load testing Socket.io.
- [ ] Deploy Backend (Render/Heroku/VPS).
- [ ] Deploy Frontend (Vercel).
- [ ] Deploy Bot.

---

## Folder Structure

```
/
├── backend/            # Node.js Server & Socket.io logic
│   ├── config/         # DB config, environment variables
│   ├── controllers/    # Route logic
│   ├── models/         # Database Schemas (User, Game)
│   ├── routes/         # API Routes
│   ├── services/       # Game Logic (Chausar rules)
│   ├── sockets/        # Socket.io event handlers
│   └── server.js       # Entry point
│
├── frontend/           # Next.js/React App (Telegram Webview)
│   ├── public/         # Assets (Neon images, Sounds)
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Route pages
│   │   ├── hooks/      # Custom hooks (useSocket)
│   │   ├── utils/      # Helpers
│   │   └── styles/     # Tailwind setup
│   └── package.json
│
├── bot/                # Telegram Bot (Entry Point)
│   ├── bot.js
│   └── commands/
│
└── docs/               # Documentation
    ├── ROADMAP.md
    └── UI_UX_DESIGN.md
```
