import type { ErrorLevel } from "../variables/report.js";
import type { ImageQualities } from "./image_qualities.js";

export type WebInformationScrapperSectionConfig = {
	scrape: boolean;
	asyncronously: boolean;
	maxPages: number;
};

export type Config = {
	config: {
		bestQualityImages: boolean;
		imageQuality: ImageQualities;
		headless: boolean;
		defaultTimeoutTime: number;
		errorsPrintLevels: ErrorLevel[] | "All";
	};
	webInformationScraper: {
		enabled: boolean;
		maxTasks: number;
		franchiseMedia: WebInformationScrapperSectionConfig;
		partyDash: WebInformationScrapperSectionConfig;
		supports: WebInformationScrapperSectionConfig;
		trainees: WebInformationScrapperSectionConfig;
		items: WebInformationScrapperSectionConfig;
		races: WebInformationScrapperSectionConfig;
		scenarios: WebInformationScrapperSectionConfig;
		epithets: WebInformationScrapperSectionConfig;
		skills: WebInformationScrapperSectionConfig;
	};
};
