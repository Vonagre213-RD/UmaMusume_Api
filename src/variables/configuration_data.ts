import type { Config } from "../types/config.js";

export const FRANCHISE_MEDIA = ["Anime-exclusive", "Cinderella_Gray", "Star_Blossom", "Umamusume", "Supporting"] as const;

export const CONFIGURATION_DATA: Config = {
	customSectionsConfig: {
		detailedSupportBonusesData: false
	},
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
		franchiseMedia: { scrape: true, maxPages: 3 },
		partyDash: { scrape: true, maxPages: 3 },
		supports: { scrape: true, maxPages: 3 },
		trainees: { scrape: true, maxPages: 3 },
		items: { scrape: true, maxPages: 3 },
		races: { scrape: true, maxPages: 3 },
		scenarios: { scrape: true, maxPages: 3 },
		epithets: { scrape: true, maxPages: 3 },
		skills: { scrape: true, maxPages: 3 }
	},
	dataParser: {
		enabled: true
	},
	imagesDownloader: {
		enabled: true,
		maxTasks: 5
	},
	databaseCreator: {
		enabled: true,
		franchiseMedia: { enabled: true },
		partyDash: { enabled: true },
		supports: { enabled: true },
		trainees: { enabled: true },
		items: { enabled: true },
		races: { enabled: true },
		scenarios: { enabled: true },
		epithets: { enabled: true },
		skills: { enabled: true }
	}
};
