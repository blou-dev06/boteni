# Agents

## Dev commands

- `npm run dev` — lint + nodemon (restarts on file changes)
- `npm run build` — rollup bundling (not tsc)
- `npm start` — runs `dist/app.js` (must build first)
- `npm run lint` — eslint with `--no-ignore`
- `npx tsx ./src/app.ts` — run directly (nodemon may show false crash with Baileys)

No typecheck script. Build output goes to `dist/app.js`.

## Architecture

BuilderBot (WhatsApp chatbot) with Baileys provider. Entry point: `src/app.ts`. Flows registered in `src/flows/index.ts`. Database in-memory via `MemoryDB`.

## Google Sheets Integration

Service: `src/services/googleSheets.service.ts` — exports `appendLead(data)` to write leads to Google Sheets.

**Required env vars:**
- `GOOGLE_SHEETS_ID` — spreadsheet ID from URL
- `GOOGLE_SERVICE_ACCOUNT_FILE` — path to service account JSON file (or use `GOOGLE_SERVICE_ACCOUNT` with inline JSON)

## Quirks

- Port defaults to 3008 (override with `PORT` env var)
- Baileys provider version pinned in `createProvider` call (`src/app.ts:11`)
- Rollup uses `rollup-plugin-typescript2`; ignore UNRESOLVED_IMPORT warnings from that plugin