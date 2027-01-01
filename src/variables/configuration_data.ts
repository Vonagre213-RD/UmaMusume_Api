import type { Config } from "../types/config.js";

export const FRANCHISE_MEDIA = ["Anime-exclusive", "Cinderella_Gray", "Star_Blossom", "Umamusume", "Supporting"] as const;

export const CONFIGURATION_DATA: Config = {
	customSectionsConfig: {
		detailedSupportBonusesData: true,
		forceTypesDictionaryCreation: false,
		serverPort: 4208
	},
	config: {
		onlyServer: false,
		updateGametoraData: false,
		bestQualityImages: true,
		convertImagesToWebp: true,
		imageQuality: "max",
		headless: true,
		defaultTimeoutTime: 60000,
		fileDownloadingAttempts: 3,
		errorsPrintLevels: "All"
	},
	webInformationScraper: {
		enabled: true,
		maxTasks: 4,
		franchiseMedia: { scrape: false, maxPages: 3 },
		partyDash: { scrape: false, maxPages: 3 },
		supports: { scrape: true, maxPages: 3 },
		trainees: { scrape: false, maxPages: 3 },
		items: { scrape: false, maxPages: 3 },
		races: { scrape: false, maxPages: 3 },
		scenarios: { scrape: false, maxPages: 3 },
		epithets: { scrape: false, maxPages: 3 },
		skills: { scrape: false, maxPages: 3 }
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
