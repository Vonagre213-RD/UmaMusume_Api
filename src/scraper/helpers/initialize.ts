import * as fs from "fs/promises"
import { PATHS } from "../../variables/globals.js"
import * as sf from "fs"
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js"
import { defineConfig } from "playwright/test"


export async function initialize(): Promise<void> {
    await fs.mkdir(PATHS.data, { recursive: true })
    await fs.mkdir(PATHS.reports, { recursive: true })
    await fs.mkdir(PATHS.umasData, { recursive: true })

    if (sf.existsSync('./config.json')) {
        const raw = await fs.readFile('./config.json', { encoding: 'utf-8' })
        CONFIGURATION_DATA.config = JSON.parse(raw)
    }

    defineConfig({
        expect: {
            timeout: CONFIGURATION_DATA.config.defaultTimeoutTime
        }
    })
}

