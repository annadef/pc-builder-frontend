# StackPC — Frontend

Single Page Application React per **StackPC**, configurator PC full stack.

Interfaccia utente per montare configurazioni, verificare compatibilità in tempo reale, salvare build, generare preventivi e gestire il catalogo (area admin).

**Repository backend:** `pc-builder-backend`.

---

## Stack tecnologico

| Layer | Tecnologia |
|-------|------------|
| UI | React + TypeScript |
| Build | Vite |
| Routing | React Router |
| Server state | TanStack React Query |
| Auth client | Zustand + localStorage |
| HTTP | Axios (Bearer token) |
| Form / validazione | React Hook Form + Zod |
| Styling | Tailwind CSS 4 + shadcn/ui (Base UI) |
| Icone | Lucide React |

---

## Funzionalità

### Pubbliche (guest)
- Dashboard con presentazione prodotto
- Catalogo componenti per categoria
- Anteprima categorie e flusso “come funziona”

### Utente autenticato
- Lista e gestione **build** personali
- **Editor build**: rail categorie, picker componenti, compatibilità, completezza
- Preview live (debounced) via `POST /builds/preview`
- Filtro **solo compatibili** su build salvate
- Quantità RAM (fino a 4 moduli)
- **Preventivi**: generazione, sync con build, export HTML/CSV
- **Confronto** tra due build

### Admin
- CRUD **componenti** con attributi dinamici per categoria
- CRUD **categorie** (completezza, quantità max)

---

## Requisiti

- Node.js 20+
- npm
- Backend StackPC avviato e seedato (vedi README backend)

---

## Setup

### 1. Dipendenze

```bash
npm install
```

### 2. Ambiente

```bash
cp .env.example .env
```

```env
# Laravel Herd
VITE_BACKEND_URL=http://pc-builder-backend.test

# oppure php artisan serve
# VITE_BACKEND_URL=http://127.0.0.1:8000
```

### 3. Avvio dev

```bash
npm run dev
```

Apri l'URL indicato da Vite (di solito `http://localhost:5173`).

## Credenziali demo

| Ruolo | Email | Password |
|-------|--------|----------|
| Admin | `admin@example.com` | `password` |
| User | `test@example.com` | `password` |

L'utente demo ha **4 build precaricate** (completa, parziale, senza GPU, con preventivo).

---

## Rotte applicazione

| Path | Accesso | Descrizione |
|------|---------|-------------|
| `/` | Pubblico | Dashboard (guest o hub utente) |
| `/catalog` | Pubblico | Catalogo componenti |
| `/login` | Auth | Accesso |
| `/register` | Auth | Registrazione |
| `/builds` | Privato | Lista configurazioni |
| `/builds/new` | Privato | Nuova build |
| `/builds/:id` | Privato | Editor build |
| `/builds/compare` | Privato | Confronto due build |
| `/admin/components` | Admin | Gestione componenti |
| `/admin/categories` | Admin | Gestione categorie |

---

## Architettura frontend

```
src/
├── main.tsx                 # Entry point, router, provider globali
├── pages/                   # Route entry (dashboard, build, admin…)
├── layouts/                 # Shell pubblica / privata / admin
├── components/              # UI riusabile
│   ├── builds/build-editor/ # Editor configurazione PC
│   ├── admin/               # Pannelli CRUD admin
│   ├── dashboard/           # Home guest e utente
│   └── ui/                  # Primitivi shadcn (button, dialog…)
├── features/                # Dominio applicativo
│   ├── auth/                # Login, store token, sessione
│   ├── builds/              # Build, preview, editor hooks
│   ├── components/          # Catalogo API
│   ├── categories/          # Categorie e schemi attributi
│   ├── quotes/              # Preventivi
│   └── admin/               # Form edit admin
└── lib/                     # HTTP, query client, utility
```

### Pattern per feature

Ogni dominio in `features/` segue:

- `*.service.ts` — chiamate HTTP verso l'API
- `*.queries.ts` — React Query (lettura)
- `*.mutations.ts` — create / update / delete
- `*.type.ts` / `*.schema.ts` — tipi e validazione Zod

---

## Flussi principali

### Autenticazione

1. Login → API restituisce `{ user, token }`
2. Token salvato in Zustand (persist su `localStorage`)
3. Axios interceptor aggiunge `Authorization: Bearer` a ogni richiesta
4. Logout → invalida cache query private e pulisce store

### Editor build

1. **Draft locale** (`useBuildEditorDraft`) — nome, items, categoria selezionata
2. **Preview** (`useBuildPreview`, debounce 400ms) → compatibilità + completezza + totali
3. **Save** (`useBuildEditorActions`) → blocca se API risponde 422 (incompatibilità)
4. **Picker componenti:**
   - build **nuova** → catalogo completo + preview live
   - build **salvata** → solo componenti compatibili (`/components/compatible`)

### Preventivi

1. `POST /builds/{id}/quote` crea snapshot
2. Frontend verifica se l'ultimo preventivo è allineato alla build corrente
3. Export HTML/CSV dall'ultimo snapshot

---

## Variabili ambiente

| Variabile | Descrizione |
|-----------|-------------|
| `VITE_BACKEND_URL` | URL base backend **senza** `/api` (es. `http://pc-builder-backend.test`) |

L'API URL effettivo è `${VITE_BACKEND_URL}/api` (vedi `src/lib/env.ts`).

---

## Script npm

| Comando | Descrizione |
|---------|-------------|
| `npm run dev` | Server di sviluppo Vite |

---

## Collegamento backend

1. Avvia backend: `php artisan migrate:fresh --seed`
2. Configura `.env` frontend con lo stesso host del backend
3. Avvia frontend: `npm run dev`
4. Accedi con `test@example.com` / `password`

Se le richieste API falliscono (CORS o 401), verifica che il backend sia raggiungibile e che `VITE_BACKEND_URL` corrisponda all'URL reale del server Laravel.

---