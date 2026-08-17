import type { Config } from "../types/config.js";

export const CONFIGURATION_DATA: Config = {
    config: {
        bestQualityImages: false,
        imageQuality: "max",
        headless: true,
        defaultTimeoutTime: 60000,
        errorsPrintLevels: "All",
        maxFranchiseScrapperTasks: 4
    },
    scrappingSection: {
        franchiseMedia: ["Anime-exclusive", "Cinderella_Gray", "Star_Blossom", "Umamusume", "Supporting"],
        partyDash: true,
        skills: true
    }
};
