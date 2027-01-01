import type { ErrorLevel } from "../variables/report.js";
import type { ImageQualities } from "./image_qualities.js";

export type WebInformationScrapperSectionConfig = {
	scrape: boolean;
	maxPages: number;
};

export type DatabaseCreatorSectionConfig = {
	enabled: boolean;
};

export type ImagesDownloaderConfig = {
	enabled: boolean;
	maxTasks: number;
};

export type Config = {
	customSectionsConfig: {
		detailedSupportBonusesData: boolean;
		forceTypesDictionaryCreation: boolean;
		serverPort: number;
	};
	config: {
		onlyServer: boolean;
		updateGametoraData: boolean;
		bestQualityImages: boolean;
		convertImagesToWebp: boolean;
		imageQuality: ImageQualities;
		headless: boolean;
		defaultTimeoutTime: number;
		fileDownloadingAttempts: number;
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
	dataParser: {
		enabled: boolean;
	};
	imagesDownloader: ImagesDownloaderConfig;
	databaseCreator: {
		enabled: boolean;
		franchiseMedia: DatabaseCreatorSectionConfig;
		partyDash: DatabaseCreatorSectionConfig;
		supports: DatabaseCreatorSectionConfig;
		trainees: DatabaseCreatorSectionConfig;
		items: DatabaseCreatorSectionConfig;
		races: DatabaseCreatorSectionConfig;
		scenarios: DatabaseCreatorSectionConfig;
		epithets: DatabaseCreatorSectionConfig;
		skills: DatabaseCreatorSectionConfig;

		[key: string]: boolean | DatabaseCreatorSectionConfig;
	};

	[key: string]: object;
};
