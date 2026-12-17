# Spendly 💶

A small cross-platform expense tracker built with **Ionic React**, **TypeScript** and **Capacitor**.
It runs in the browser and can be packaged as a native Android or iOS app.

## Features

- Add expenses with a title, amount, category and date (modal form with validation)
- Swipe an item to delete it, with toast feedback
- Search expenses by title or category
- Monthly total card, plus a statistics tab with a breakdown per category
- Dark mode toggle
- Data stays on the device (localStorage)
- Unit tests for the calculation logic (Vitest)

## Tech stack

| Area | Tools |
|------|-------|
| UI | Ionic Framework 8, React 18 |
| Language | TypeScript |
| Routing | Ionic React Router (tabs) |
| State | React Context + custom hook |
| Build | Vite |
| Native | Capacitor 6 |
| Tests | Vitest |

## Getting started

```bash
npm install
npm run dev        # start the dev server at http://localhost:5173
npm test           # run the unit tests
npm run build      # production build into /dist
```

### Run on Android

```bash
npm install @capacitor/android
npx cap add android
npm run build && npx cap sync
npx cap open android
```

## Project structure

```
src/
├── App.tsx                    # Tabs and routing
├── components/AddExpenseModal.tsx
├── hooks/useExpenses.tsx      # Context, state and persistence
├── pages/                     # Expenses, Stats, Settings
├── utils.ts                   # Formatting and totals
└── utils.test.ts              # Unit tests
```

## Author

Kenil Balar
