# Google Sheets Structure

## Spreadsheet Configuration

1. Create a new Google Spreadsheet
2. Share it with the service account email from your Google Cloud Console
3. Copy the Spreadsheet ID from the URL:
   `https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit`

## Sheet: "Sheet1" (default, can be renamed to "Leads" etc.)

| Column | Header | Example |
|--------|--------|---------|
| A | Timestamp | 2026-04-25T10:30:00.000Z |
| B | Nombre | Juan Pérez |
| C | Email | juan@email.com |
| D | Servicio | Automatización + Chatbot |
| E | Enfoque | Atención al cliente 24/7 |
| F | Idea del proyecto | Quiero automatizar respuestas... |
| G | Referencias/Assets | https://ejemplo.com/imagen.png |

**Nota:** El archivo puede tener cualquier nombre. La hoja (tab) por defecto es "Sheet1" - puedes renombrarla a "Leads" o dejar el nombre por defecto, el código no depende del nombre de la hoja.

## Setup

```bash
cp .env.example .env
# Edit .env with your values
```

## Env Variables

```env
PORT=3008
GOOGLE_SHEETS_ID=your_spreadsheet_id_here
GOOGLE_SERVICE_ACCOUNT_FILE=/path/to/your/service-account-file.json
```

**Opcional:** Tambien puedes usar `GOOGLE_SERVICE_ACCOUNT` con el JSON completo inline.