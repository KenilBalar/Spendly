# Spendly 💶

A full-stack, cross-platform expense tracker.
The mobile/web app is built with **Ionic React, TypeScript and Capacitor**, and it talks to a **Python FastAPI** REST backend that stores data in **SQLite**.

```
Ionic React app (web / Android / iOS)  ──HTTP/JSON──▶  FastAPI (Python)  ──▶  SQLite
```

## Screenshots

<p align="center">
  <img src="docs/screenshots/expenses.png" width="250" alt="Expense list" />
  <img src="docs/screenshots/add-expense.png" width="250" alt="Add expense form" />
  <img src="docs/screenshots/stats.png" width="250" alt="Statistics" />
</p>

## Features

- Add expenses with a title, amount, category and date (validated in the app and on the server)
- Swipe to delete, pull to refresh, search by title or category
- Monthly total and a per-category statistics tab
- Dark mode
- REST API with automatic interactive docs (Swagger UI at `/docs`)
- Tests for both parts: Vitest (frontend) and pytest (backend)

## Tech stack

| Layer | Tools |
|-------|-------|
| Frontend | Ionic 8, React 18, TypeScript, Vite |
| Native | Capacitor 6 (Android & iOS) |
| Backend | Python 3.10+, FastAPI, Pydantic, Uvicorn |
| Database | SQLite |
| Tests | Vitest, pytest |

## Project structure

```
spendly/
├── frontend/          # Ionic React + Capacitor app
│   └── src/
│       ├── api.ts             # HTTP client for the backend
│       ├── hooks/useExpenses.tsx
│       ├── pages/             # Expenses, Stats, Settings
│       └── components/
└── backend/           # Python FastAPI service
    ├── app/
    │   ├── main.py            # API endpoints
    │   ├── schemas.py         # Pydantic models (validation)
    │   └── database.py        # SQLite setup
    └── tests/test_api.py
```

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/expenses` | List all expenses |
| POST | `/expenses` | Create an expense |
| DELETE | `/expenses/{id}` | Delete one expense |
| DELETE | `/expenses` | Delete all expenses |
| GET | `/stats` | Totals overall, this month and per category |
| GET | `/health` | Health check |

## Getting started

### 1. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload    # http://localhost:8000, docs at /docs
pytest                           # run the tests
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                      # http://localhost:5173
npm test
```

The app calls `http://localhost:8000` by default. To change it, create `frontend/.env`:

```
VITE_API_URL=http://10.0.2.2:8000   # Android emulator → your computer
```

On a real phone, use your computer's local IP address and start the backend with `uvicorn app.main:app --host 0.0.0.0`.

### 3. Run on Android / iOS

```bash
cd frontend
npm install @capacitor/android      # or @capacitor/ios (needs a Mac with Xcode)
npx cap add android                 # or: npx cap add ios
npm run build && npx cap sync
npx cap open android                # or: npx cap open ios
```

## Author

Kenil Balar
