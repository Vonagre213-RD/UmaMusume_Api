import type { ErrorLevel } from "../variables/report.js"
import type { ImageQualities } from "./image_qualities.js"

export type Config = {
    config: {
        bestQualityImages: boolean
        imageQuality: ImageQualities
        headless: boolean
        defaultTimeoutTime: number
        errorsPrintLevels: ErrorLevel[] | "All"
    }
}
