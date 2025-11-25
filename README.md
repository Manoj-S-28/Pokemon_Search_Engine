# 🧿 Pokemon Search Engine — Full-Stack (React + Vite frontend & Express backend)

A small full-stack Pokédex search engine:
- **Frontend:** React + Vite
- **Backend:** Express.js
- **Data source:** PokeAPI (https://pokeapi.co/)
- **Caching:** In-memory LRU cache to speed repeated lookups

This README explains how to install and run both services locally (development), build the frontend for production, and common troubleshooting tips.

## 🔧 Prerequisites

- Node.js (LTS recommended — Node 16/18/20)
- npm (bundled with Node) — or use Yarn if you prefer (commands below use `npm`)


## 📁 Repository layout

pokemon-project/
├─ backend/
│ ├─ package.json
│ ├─ index.js
│ └─ .env
├─ frontend/
│ ├─ package.json
│ ├─ vite.config.js
│ ├─ index.html
│ └─ src/
│ ├─ main.jsx
│ ├─ App.jsx
│ ├─ index.css
│ └─ components/
│ └─ PokemonCard.jsx
└─ README.md


### 1. Backend (Express)

# from repo root
cd backend

# install dependencies
npm install

# optionally edit .env to change CACHE_TTL_SECONDS, MAX_CACHE_ENTRIES or PORT
# then start
npm start

### 1. Frontend (React + Vite)

# from repo root
cd frontend

# install dependencies
npm install

# start dev server
npm run dev
