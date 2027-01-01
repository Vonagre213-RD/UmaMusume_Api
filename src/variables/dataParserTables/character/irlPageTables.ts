import type { TBackground } from "../../../types/dataParser/character/irlPage/background.js";
import type { TBreedingCareer } from "../../../types/dataParser/character/irlPage/breedingCareer.js";
import type { TBreedingRecord, TBreedingRecord_Owner, TBreedingRecord_Trainer, TBreedingRecordEntry, TBreedingRecordReference } from "../../../types/dataParser/character/irlPage/breedingRecord.js";
import type { TDeathAndRetirement } from "../../../types/dataParser/character/irlPage/deathAndRetirement.js";
import type { TExternalReference } from "../../../types/dataParser/character/irlPage/externalReferences.js";
import type { THonor } from "../../../types/dataParser/character/irlPage/honors.js";
import type { THorseIrlRelationship, THorseRelationshipEntry } from "../../../types/dataParser/character/irlPage/horseRelationship.js";
import type {
	TRacehorseEarnings,
	TRacehorseExternalLinks,
	TRacehorseExternalOther,
	TRacehorseInfoBox,
	TRacehorseInfoBoxImage,
	TRacehorseInfoBoxNames,
	TRacehorseMayorWin,
	TRacehorseOwner,
	TRacehorseProfileInformation,
	TRacehorseRaceRecord,
	TRacehorseTrainer
} from "../../../types/dataParser/character/irlPage/infobox.js";
import type { TIrlHorseQuote } from "../../../types/dataParser/character/irlPage/irlHorseQuote.js";
import type { TIrlPage } from "../../../types/dataParser/character/irlPage/irlPage.js";
import type { TIrlPageCategory } from "../../../types/dataParser/character/irlPage/irlPageCategory.js";
import type { TIrlTriviaEntry } from "../../../types/dataParser/character/irlPage/irlTrivia.js";
import type { TNote, TNoteFact } from "../../../types/dataParser/character/irlPage/notes.js";
import type { THorse } from "../../../types/dataParser/character/irlPage/pedigree.js";
import type { TRaceRecordEntry, TRaceRecordEntry_OtherUmamusume } from "../../../types/dataParser/character/irlPage/raceRecord.js";
import type { TRacingCareer, TRacingCareerMedia, TRacingCareerParagraph, TRacingCareerParagraphLine, TRacingCareerQuote } from "../../../types/dataParser/character/irlPage/racingCareer.js";
import type { TRetirement } from "../../../types/dataParser/character/irlPage/retirement.js";
import type { TRetirementAndBreedingCareer } from "../../../types/dataParser/character/irlPage/retirementAndBreedingCareer.js";
import type { TTable, TTablesContainer } from "../tableTypes.js";

export type IrlPageTableType = TTablesContainer & {
	tables: {
		irlHorseQuotes: TTable<TIrlHorseQuote>;
		horses: TTable<THorse>;
		breedingRecords: TTable<TBreedingRecord>;
		irlPages: TTable<TIrlPage>;
		racingCareers: TTable<TRacingCareer>;
		raceRecordEntries: TTable<TRaceRecordEntry>;
		horseIrlRelationships: TTable<THorseIrlRelationship>;
		deathAndRetirements: TTable<TDeathAndRetirement>;
		retirementAndBreedingCareers: TTable<TRetirementAndBreedingCareer>;
		retirements: TTable<TRetirement>;
		backgrounds: TTable<TBackground>;
		breedingCareers: TTable<TBreedingCareer>;
		honors: TTable<THonor>;
		externalReferences: TTable<TExternalReference>;
		notes: TTable<TNote>;
		racehorseInfoBoxes: TTable<TRacehorseInfoBox>;
		irlTriviaEntries: TTable<TIrlTriviaEntry>;
		irlPageCategories: TTable<TIrlPageCategory>;
		breedingRecordEntries: TTable<TBreedingRecordEntry>;
		racingCareerParagraphs: TTable<TRacingCareerParagraph>;
		racingCareerQuotes: TTable<TRacingCareerQuote>;
		racingCareerMedia: TTable<TRacingCareerMedia>;
		raceRecordEntry_OtherUmamusume: TTable<TRaceRecordEntry_OtherUmamusume>;
		horseRelationshipEntries: TTable<THorseRelationshipEntry>;
		noteFacts: TTable<TNoteFact>;
		racehorseInfoBoxNames: TTable<TRacehorseInfoBoxNames>;
		racehorseInfoBoxImages: TTable<TRacehorseInfoBoxImage>;
		racehorseProfileInformations: TTable<TRacehorseProfileInformation>;
		racehorseExternalLinks: TTable<TRacehorseExternalLinks>;
		breedingRecordOwners: TTable<TBreedingRecord_Owner>;
		breedingRecordTrainers: TTable<TBreedingRecord_Trainer>;
		breedingRecordReferences: TTable<TBreedingRecordReference>;
		racingCareerParagraphLines: TTable<TRacingCareerParagraphLine>;
		racehorseRaceRecords: TTable<TRacehorseRaceRecord>;
		racehorseEarnings: TTable<TRacehorseEarnings>;
		racehorseMayorWins: TTable<TRacehorseMayorWin>;
		racehorseOwners: TTable<TRacehorseOwner>;
		racehorseTrainers: TTable<TRacehorseTrainer>;
		racehorseExternalOthers: TTable<TRacehorseExternalOther>;
	};
};

export const irlPageTables: IrlPageTableType = {
	sectionName: "characters",
	tables: {
		irlHorseQuotes: { rows: [], index: new Map(), sqlTableName: "irl_horse_quotes", order: 0 },
		horses: { rows: [], index: new Map(), sqlTableName: "horses", order: 0 },
		breedingRecords: { rows: [], index: new Map(), sqlTableName: "breeding_records", order: 0 },
		irlPages: { rows: [], index: new Map(), sqlTableName: "irl_pages", order: 1 },
		racingCareers: { rows: [], index: new Map(), sqlTableName: "racing_careers", order: 2 },
		raceRecordEntries: { rows: [], index: new Map(), sqlTableName: "race_record_entries", order: 2 },
		horseIrlRelationships: { rows: [], index: new Map(), sqlTableName: "horse_irl_relationships", order: 2 },
		deathAndRetirements: { rows: [], index: new Map(), sqlTableName: "death_and_retirements", order: 2 },
		retirementAndBreedingCareers: { rows: [], index: new Map(), sqlTableName: "retirement_and_breeding_careers", order: 2 },
		retirements: { rows: [], index: new Map(), sqlTableName: "retirements", order: 2 },
		backgrounds: { rows: [], index: new Map(), sqlTableName: "backgrounds", order: 2 },
		breedingCareers: { rows: [], index: new Map(), sqlTableName: "breeding_careers", order: 2 },
		honors: { rows: [], index: new Map(), sqlTableName: "honors", order: 2 },
		externalReferences: { rows: [], index: new Map(), sqlTableName: "external_references", order: 2 },
		notes: { rows: [], index: new Map(), sqlTableName: "notes", order: 2 },
		racehorseInfoBoxes: { rows: [], index: new Map(), sqlTableName: "racehorse_info_boxes", order: 2 },
		irlTriviaEntries: { rows: [], index: new Map(), sqlTableName: "irl_trivia_entries", order: 2 },
		irlPageCategories: { rows: [], index: new Map(), sqlTableName: "irl_page_categories", order: 2 },
		breedingRecordEntries: { rows: [], index: new Map(), sqlTableName: "breeding_record_entries", order: 2 },
		racingCareerParagraphs: { rows: [], index: new Map(), sqlTableName: "racing_career_paragraphs", order: 3 },
		racingCareerQuotes: { rows: [], index: new Map(), sqlTableName: "racing_career_quotes", order: 3 },
		racingCareerMedia: { rows: [], index: new Map(), sqlTableName: "racing_career_media", order: 3 },
		raceRecordEntry_OtherUmamusume: { rows: [], index: new Map(), sqlTableName: "race_record_entry_other_umamusume", order: 3 },
		horseRelationshipEntries: { rows: [], index: new Map(), sqlTableName: "horse_relationship_entries", order: 3 },
		noteFacts: { rows: [], index: new Map(), sqlTableName: "note_facts", order: 3 },
		racehorseInfoBoxNames: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_names", order: 3 },
		racehorseInfoBoxImages: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_images", order: 3 },
		racehorseProfileInformations: { rows: [], index: new Map(), sqlTableName: "racehorse_profile_informations", order: 3 },
		racehorseExternalLinks: { rows: [], index: new Map(), sqlTableName: "racehorse_external_links", order: 3 },
		breedingRecordOwners: { rows: [], index: new Map(), sqlTableName: "breeding_record_owners", order: 5 },
		breedingRecordTrainers: { rows: [], index: new Map(), sqlTableName: "breeding_record_trainers", order: 5 },
		breedingRecordReferences: { rows: [], index: new Map(), sqlTableName: "breeding_record_references", order: 3 },
		racingCareerParagraphLines: { rows: [], index: new Map(), sqlTableName: "racing_career_paragraph_lines", order: 4 },
		racehorseRaceRecords: { rows: [], index: new Map(), sqlTableName: "racehorse_race_records", order: 4 },
		racehorseEarnings: { rows: [], index: new Map(), sqlTableName: "racehorse_earnings", order: 4 },
		racehorseMayorWins: { rows: [], index: new Map(), sqlTableName: "racehorse_mayor_wins", order: 4 },
		racehorseOwners: { rows: [], index: new Map(), sqlTableName: "racehorse_owners", order: 4 },
		racehorseTrainers: { rows: [], index: new Map(), sqlTableName: "racehorse_trainers", order: 4 },
		racehorseExternalOthers: { rows: [], index: new Map(), sqlTableName: "racehorse_external_others", order: 4 }
	}
};
