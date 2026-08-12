import type { Config } from "../types/config.js";

export const CONFIGURATION_DATA: Config = {
    config: {
        bestQualityImages: false,
        imageQuality: "max",
        headless: false,
        defaultTimeoutTime: 5000,
        errorsPrintLevels: "All",
        maxFranchiseScrapperTasks: 5
    },
    scrappingSection: {
        franchiseMedia: [
            "Anime-exclusive",
            "Cinderella_Gray",
            "Star_Blossom",
            "Umamusume",
            "Supporting"
        ],
        partyDash: true

    }
}
