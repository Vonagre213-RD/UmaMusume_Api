import * as fs from "fs/promises"
import { PATHS } from "../../variables/globals.js"

export async function initialize() {
    await fs.mkdir(PATHS.data, { recursive: true })
    await fs.mkdir(PATHS.reports, { recursive: true })
    await fs.mkdir(PATHS.umas_data, { recursive: true })
}
