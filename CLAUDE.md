# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project context

This is the starter project for Mosh's Claude Code course. The original starter intentionally had a bug, poor UI, and messy code, which are being fixed step by step during the course. The totals bug is fixed and `App.jsx` has been split into components, and the UI has been restyled. If you notice a remaining problem while doing something else, mention it rather than fixing it unasked.

## Commands

```bash
npm install
npm run dev      # Vite dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build
npm run lint     # ESLint over the whole project
```

No test framework is configured.

## Architecture

A client-only React 19 + Vite app in plain JavaScript (JSX, no TypeScript). There is no backend, router, state library, or persistence: transactions live in `useState`, so a page reload resets them to the hardcoded sample data.

`src/App.jsx` owns the transaction list and renders three child components, all in `src/`:

- `Summary.jsx` computes the totals. It always gets the full, unfiltered list from `App`.
- `TransactionForm.jsx` owns the form state, builds the new transaction (including `id` and `date`), and hands it to `App` through `onAdd`. It converts `amount` to a number, which the totals rely on.
- `TransactionList.jsx` renders the table and owns the filter state, so the type and category filters affect only the table.

Totals and the filtered list are derived on each render rather than stored.

A transaction is `{ id, description, amount, type, category, date }`, where `amount` is a number, `type` is `"income"` or `"expense"`, `category` comes from the shared array in `src/categories.js`, and `date` is a `YYYY-MM-DD` string.

Styles are plain CSS: design tokens (CSS variables) and global resets in `src/index.css`, everything else in `src/App.css`.

## Linting

`no-unused-vars` is an error, except for variables whose names start with a capital letter or underscore.
