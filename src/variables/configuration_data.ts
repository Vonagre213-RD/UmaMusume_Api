import type { Config } from "../types/config.js";

export const FRANCHISE_MEDIA = ["Anime-exclusive", "Cinderella_Gray", "Star_Blossom", "Umamusume", "Supporting"] as const;

export const CONFIGURATION_DATA: Config = {
	config: {
		bestQualityImages: false,
		imageQuality: "max",
		headless: true,
		defaultTimeoutTime: 60000,
		errorsPrintLevels: "All"
	},
	webInformationScraper: {
		enabled: true,
		maxTasks: 4,
		franchiseMedia: { scrape: true, asyncronously: true, maxPages: 3 },
		partyDash: { scrape: true, asyncronously: true, maxPages: 3 },
		supports: { scrape: true, asyncronously: true, maxPages: 3 },
		trainees: { scrape: true, asyncronously: true, maxPages: 3 },
		items: { scrape: true, asyncronously: true, maxPages: 3 },
		races: { scrape: true, asyncronously: true, maxPages: 3 },
		scenarios: { scrape: true, asyncronously: true, maxPages: 3 },
		epithets: { scrape: true, asyncronously: true, maxPages: 3 },
		skills: { scrape: true, asyncronously: true, maxPages: 3 }
	}
};
