import type { TBackground } from "../../../types/dataParser/character/irlPage/background.js";
import type { TBreedingCareer } from "../../../types/dataParser/character/irlPage/breedingCareer.js";
import type { TBreedingRecord, TBreedingRecord_Owner, TBreedingRecord_Trainer, TBreedingRecordEntry, TBreedingRecordReference } from "../../../types/dataParser/character/irlPage/breedingRecord.js";
import type { TDeathAndRetirement } from "../../../types/dataParser/character/irlPage/deathAndRetirement.js";
import type { TExternalReference } from "../../../types/dataParser/character/irlPage/externalReferences.js";
import type { THonor } from "../../../types/dataParser/character/irlPage/honors.js";
import type { THorseIrlRelationship, THorseRelationshipEntry } from "../../../types/dataParser/character/irlPage/horseRelationship.js";
import type {
	TOwner,
	TRacehorseEarnings,
	TRacehorseExternal,
	TRacehorseExternalOther,
	TRacehorseInfoBox,
	TRacehorseInfoBox_Owner,
	TRacehorseInfoBox_Trainer,
	TRacehorseInfoBoxImage,
	TRacehorseInfoBoxNames,
	TRacehorseMayorWin,
	TRacehorseProfileInformation,
	TRacehorseRaceRecord,
	TTrainer
} from "../../../types/dataParser/character/irlPage/infobox.js";
import type { TIrlHorseQuote } from "../../../types/dataParser/character/irlPage/irlHorseQuote.js";
import type { TIrlPage } from "../../../types/dataParser/character/irlPage/irlPage.js";
import type { TIrlPageCategory } from "../../../types/dataParser/character/irlPage/irlPageCategory.js";
import type { TIrlTriviaEntry } from "../../../types/dataParser/character/irlPage/irlTrivia.js";
import type { TNote } from "../../../types/dataParser/character/irlPage/notes.js";
import type { THorse } from "../../../types/dataParser/character/irlPage/pedigree.js";
import type { TRaceRecordEntry, TRaceRecordEntry_Character } from "../../../types/dataParser/character/irlPage/raceRecord.js";
import type { TRacingCareer, TRacingCareerMedia, TRacingCareerParagraph, TRacingCareerParagraphLine, TRacingCareerQuote } from "../../../types/dataParser/character/irlPage/racingCareer.js";
import type { TRetirement } from "../../../types/dataParser/character/irlPage/retirement.js";
import type { TRetirementAndBreedingCareer } from "../../../types/dataParser/character/irlPage/retirementAndBreedingCareer.js";
import type { TTable, TTablesContainer } from "../mainPage/tables.js";

export interface IIrlPageTables extends TTablesContainer {
	tables: {
		irlPages: TTable<TIrlPage>;
		irlHorseQuotes: TTable<TIrlHorseQuote>;
		racingCareers: TTable<TRacingCareer>;
		racingCareerParagraphs: TTable<TRacingCareerParagraph>;
		racingCareerParagraphLines: TTable<TRacingCareerParagraphLine>;
		racingCareerQuotes: TTable<TRacingCareerQuote>;
		racingCareerMedia: TTable<TRacingCareerMedia>;
		horseIrlRelationships: TTable<THorseIrlRelationship>;
		horseRelationshipEntries: TTable<THorseRelationshipEntry>;
		raceRecordEntries: TTable<TRaceRecordEntry>;
		raceRecordEntry_Characters: TTable<TRaceRecordEntry_Character>;
		horses: TTable<THorse>;
		breedingRecords: TTable<TBreedingRecord>;
		breedingRecordEntries: TTable<TBreedingRecordEntry>;
		breedingRecordOwners: TTable<TBreedingRecord_Owner>;
		breedingRecordTrainers: TTable<TBreedingRecord_Trainer>;
		breedingRecordReferences: TTable<TBreedingRecordReference>;
		deathAndRetirements: TTable<TDeathAndRetirement>;
		retirementAndBreedingCareers: TTable<TRetirementAndBreedingCareer>;
		retirements: TTable<TRetirement>;
		backgrounds: TTable<TBackground>;
		breedingCareers: TTable<TBreedingCareer>;
		honors: TTable<THonor>;
		externalReferences: TTable<TExternalReference>;
		notes: TTable<TNote>;
		racehorseInfoBoxes: TTable<TRacehorseInfoBox>;
		racehorseInfoBoxNames: TTable<TRacehorseInfoBoxNames>;
		racehorseInfoBoxImages: TTable<TRacehorseInfoBoxImage>;
		racehorseProfileInformations: TTable<TRacehorseProfileInformation>;
		racehorseRaceRecords: TTable<TRacehorseRaceRecord>;
		racehorseEarnings: TTable<TRacehorseEarnings>;
		racehorseMayorWins: TTable<TRacehorseMayorWin>;
		racehorseExternals: TTable<TRacehorseExternal>;
		racehorseExternalOthers: TTable<TRacehorseExternalOther>;
		owners: TTable<TOwner>;
		trainers: TTable<TTrainer>;
		racehorseInfoBox_Owners: TTable<TRacehorseInfoBox_Owner>;
		racehorseInfoBox_Trainers: TTable<TRacehorseInfoBox_Trainer>;
		irlTriviaEntries: TTable<TIrlTriviaEntry>;
		irlPageCategories: TTable<TIrlPageCategory>;
	};
}

export const irlPageTables: IIrlPageTables = {
	sectionName: "characters",
	tables: {
		irlPages: { rows: [], index: new Map(), sqlTableName: "irl_pages", order: 1 },
		irlHorseQuotes: { rows: [], index: new Map(), sqlTableName: "irl_horse_quotes", order: 0 },
		racingCareers: { rows: [], index: new Map(), sqlTableName: "racing_careers", order: 0 },
		racingCareerParagraphs: { rows: [], index: new Map(), sqlTableName: "racing_career_paragraphs", order: 1 },
		racingCareerParagraphLines: { rows: [], index: new Map(), sqlTableName: "racing_career_paragraph_lines", order: 2 },
		racingCareerQuotes: { rows: [], index: new Map(), sqlTableName: "racing_career_quotes", order: 1 },
		racingCareerMedia: { rows: [], index: new Map(), sqlTableName: "racing_career_media", order: 1 },
		horseIrlRelationships: { rows: [], index: new Map(), sqlTableName: "horse_irl_relationships", order: 2 },
		horseRelationshipEntries: { rows: [], index: new Map(), sqlTableName: "horse_relationship_entries", order: 3 },
		raceRecordEntries: { rows: [], index: new Map(), sqlTableName: "race_record_entries", order: 2 },
		raceRecordEntry_Characters: { rows: [], index: new Map(), sqlTableName: "race_record_entry_characters", order: 3 },
		horses: { rows: [], index: new Map(), sqlTableName: "horses", order: 0 },
		breedingRecords: { rows: [], index: new Map(), sqlTableName: "breeding_records", order: 0 },
		breedingRecordEntries: { rows: [], index: new Map(), sqlTableName: "breeding_record_entries", order: 1 },
		breedingRecordOwners: { rows: [], index: new Map(), sqlTableName: "breeding_record_owners", order: 2 },
		breedingRecordTrainers: { rows: [], index: new Map(), sqlTableName: "breeding_record_trainers", order: 2 },
		breedingRecordReferences: { rows: [], index: new Map(), sqlTableName: "breeding_record_references", order: 2 },
		deathAndRetirements: { rows: [], index: new Map(), sqlTableName: "death_and_retirements", order: 2 },
		retirementAndBreedingCareers: { rows: [], index: new Map(), sqlTableName: "retirement_and_breeding_careers", order: 2 },
		retirements: { rows: [], index: new Map(), sqlTableName: "retirements", order: 2 },
		backgrounds: { rows: [], index: new Map(), sqlTableName: "backgrounds", order: 2 },
		breedingCareers: { rows: [], index: new Map(), sqlTableName: "breeding_careers", order: 2 },
		honors: { rows: [], index: new Map(), sqlTableName: "honors", order: 2 },
		externalReferences: { rows: [], index: new Map(), sqlTableName: "external_references", order: 2 },
		notes: { rows: [], index: new Map(), sqlTableName: "notes", order: 2 },
		racehorseInfoBoxes: { rows: [], index: new Map(), sqlTableName: "racehorse_info_boxes", order: 1 },
		racehorseInfoBoxNames: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_names", order: 0 },
		racehorseInfoBoxImages: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_images", order: 2 },
		racehorseProfileInformations: { rows: [], index: new Map(), sqlTableName: "racehorse_profile_informations", order: 0 },
		racehorseRaceRecords: { rows: [], index: new Map(), sqlTableName: "racehorse_race_records", order: 2 },
		racehorseEarnings: { rows: [], index: new Map(), sqlTableName: "racehorse_earnings", order: 2 },
		racehorseMayorWins: { rows: [], index: new Map(), sqlTableName: "racehorse_mayor_wins", order: 2 },
		racehorseExternals: { rows: [], index: new Map(), sqlTableName: "racehorse_externals", order: 2 },
		racehorseExternalOthers: { rows: [], index: new Map(), sqlTableName: "racehorse_external_others", order: 3 },
		owners: { rows: [], index: new Map(), sqlTableName: "owners", order: 0 },
		trainers: { rows: [], index: new Map(), sqlTableName: "trainers", order: 0 },
		racehorseInfoBox_Owners: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_owners", order: 2 },
		racehorseInfoBox_Trainers: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_trainers", order: 2 },
		irlTriviaEntries: { rows: [], index: new Map(), sqlTableName: "irl_trivia_entries", order: 2 },
		irlPageCategories: { rows: [], index: new Map(), sqlTableName: "irl_page_categories", order: 2 }
	}
};
