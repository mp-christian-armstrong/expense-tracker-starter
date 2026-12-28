# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project context

This is the starter project for Mosh's Claude Code course. It intentionally ships with a bug, poor UI, and messy code, which are fixed step by step during the course. If you notice one of these problems while doing something else, mention it rather than fixing it unasked.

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

`src/App.jsx` holds all the state: the transaction list, the add-transaction form, and the filters. `src/Summary.jsx` receives the transactions as a prop and computes the totals. Totals and the filtered list are derived on each render rather than stored. The summary always gets the unfiltered transactions; the type and category filters affect only the table.

A transaction is `{ id, description, amount, type, category, date }`, where `type` is `"income"` or `"expense"`, `category` comes from the `categories` array in `App.jsx`, and `date` is a `YYYY-MM-DD` string.

Styles are plain CSS: global resets in `src/index.css`, everything else in `src/App.css`.

## Linting

`no-unused-vars` is an error, except for variables whose names start with a capital letter or underscore.
