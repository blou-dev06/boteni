import { google } from 'googleapis'
import { GoogleAuth } from 'google-auth-library'
import { readFileSync } from 'fs'

const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_ID

const getCredentials = () => {
    const credPath = process.env.GOOGLE_SERVICE_ACCOUNT_FILE || process.env.GOOGLE_SERVICE_ACCOUNT
    if (!credPath) return null
    if (credPath.startsWith('{')) return JSON.parse(credPath)
    return JSON.parse(readFileSync(credPath, 'utf-8'))
}

let sheets: ReturnType<typeof google.sheets> | null = null

function getSheets() {
    if (!sheets) {
        const creds = getCredentials()
        if (!creds) return null
        const client = new GoogleAuth({ credentials: creds, scopes: ['https://www.googleapis.com/auth/spreadsheets'] })
        sheets = google.sheets({ version: 'v4', auth: client })
    }
    return sheets
}

export interface LeadData {
    name: string
    email: string
    service: string
    approach: string
    projectIdea: string
    assets: string
}

export async function appendLead(data: LeadData): Promise<void> {
    if (!SPREADSHEET_ID) {
        console.warn('Google Sheets not configured, skipping sheet write')
        return
    }

    const sheetsClient = getSheets()
    if (!sheetsClient) {
        console.warn('Google Sheets credentials not found, skipping sheet write')
        return
    }

    const row = [
        new Date().toISOString(),
        data.name,
        data.email,
        data.service,
        data.approach,
        data.projectIdea,
        data.assets || '',
    ]

    await sheetsClient.spreadsheets.values.append({
        spreadsheetId: SPREADSHEET_ID,
        range: 'A1:G1',
        valueInputOption: 'USER_ENTERED',
        requestBody: { values: [row] },
    })
}