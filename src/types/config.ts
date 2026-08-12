import type { ErrorLevel } from "../variables/report.js"
import type { ImageQualities } from "./image_qualities.js"
import type { FranchiseMedia } from "./misc_types.js"

export type Config = {
    config: {
        bestQualityImages: boolean
        imageQuality: ImageQualities
        headless: boolean
        defaultTimeoutTime: number
        errorsPrintLevels: ErrorLevel[] | "All"
        maxFranchiseScrapperTasks: number
    },
    scrappingSection: {
        franchiseMedia: FranchiseMedia[]
        partyDash: boolean
    }
}
