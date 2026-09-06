import type { TTable } from "../mainPage/tables.js";
import type { TIrlPage } from "../../../types/dataParser/character/irlPage/irlPage.js";
import type { TIrlHorseQuote } from "../../../types/dataParser/character/irlPage/irlHorseQuote.js";
import type { TRacingCareer, TRacingCareerParagraph, TRacingCareerParagraphLine, TRacingCareerQuote, TRacingCareerMedia } from "../../../types/dataParser/character/irlPage/racingCareer.js";
import type { THorseIrlRelationship, THorseRelationshipEntry } from "../../../types/dataParser/character/irlPage/horseRelationship.js";
import type { TRaceRecordEntry, TRaceRecordEntry_Character } from "../../../types/dataParser/character/irlPage/raceRecord.js";
import type { THorse } from "../../../types/dataParser/character/irlPage/pedigree.js";
import type { TBreedingRecord, TBreedingRecordEntry, TBreedingRecord_Owner, TBreedingRecord_Trainer, TBreedingRecordReference } from "../../../types/dataParser/character/irlPage/breedingRecord.js";
import type { TDeathAndRetirement } from "../../../types/dataParser/character/irlPage/deathAndRetirement.js";
import type { TRetirementAndBreedingCareer } from "../../../types/dataParser/character/irlPage/retirementAndBreedingCareer.js";
import type { TRetirement } from "../../../types/dataParser/character/irlPage/retirement.js";
import type { TBackground } from "../../../types/dataParser/character/irlPage/background.js";
import type { TBreedingCareer } from "../../../types/dataParser/character/irlPage/breedingCareer.js";
import type { THonor } from "../../../types/dataParser/character/irlPage/honors.js";
import type { TExternalReference } from "../../../types/dataParser/character/irlPage/externalReferences.js";
import type { TNote } from "../../../types/dataParser/character/irlPage/notes.js";
import type { TIrlTriviaEntry } from "../../../types/dataParser/character/irlPage/irlTrivia.js";
import type { TIrlPageCategory } from "../../../types/dataParser/character/irlPage/irlPageCategory.js";
import type {
    TRacehorseInfoBox,
    TRacehorseInfoBoxNames,
    TRacehorseInfoBoxImage,
    TRacehorseProfileInformation,
    TRacehorseRaceRecord,
    TRacehorseEarnings,
    TRacehorseMayorWin,
    TRacehorseExternal,
    TRacehorseExternalOther,
    TOwner,
    TTrainer,
    TRacehorseInfoBox_Owner,
    TRacehorseInfoBox_Trainer
} from "../../../types/dataParser/character/irlPage/infobox.js";

export interface IIrlPageTables {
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
}

export const irlPageTables: IIrlPageTables = {
    irlPages: { rows: [], index: new Map(), sqlTableName: "irl_pages" },
    irlHorseQuotes: { rows: [], index: new Map(), sqlTableName: "irl_horse_quotes" },
    racingCareers: { rows: [], index: new Map(), sqlTableName: "racing_careers" },
    racingCareerParagraphs: { rows: [], index: new Map(), sqlTableName: "racing_career_paragraphs" },
    racingCareerParagraphLines: { rows: [], index: new Map(), sqlTableName: "racing_career_paragraph_lines" },
    racingCareerQuotes: { rows: [], index: new Map(), sqlTableName: "racing_career_quotes" },
    racingCareerMedia: { rows: [], index: new Map(), sqlTableName: "racing_career_media" },
    horseIrlRelationships: { rows: [], index: new Map(), sqlTableName: "horse_irl_relationships" },
    horseRelationshipEntries: { rows: [], index: new Map(), sqlTableName: "horse_relationship_entries" },
    raceRecordEntries: { rows: [], index: new Map(), sqlTableName: "race_record_entries" },
    raceRecordEntry_Characters: { rows: [], index: new Map(), sqlTableName: "race_record_entry_characters" },
    horses: { rows: [], index: new Map(), sqlTableName: "horses" },
    breedingRecords: { rows: [], index: new Map(), sqlTableName: "breeding_records" },
    breedingRecordEntries: { rows: [], index: new Map(), sqlTableName: "breeding_record_entries" },
    breedingRecordOwners: { rows: [], index: new Map(), sqlTableName: "breeding_record_owners" },
    breedingRecordTrainers: { rows: [], index: new Map(), sqlTableName: "breeding_record_trainers" },
    breedingRecordReferences: { rows: [], index: new Map(), sqlTableName: "breeding_record_references" },
    deathAndRetirements: { rows: [], index: new Map(), sqlTableName: "death_and_retirements" },
    retirementAndBreedingCareers: { rows: [], index: new Map(), sqlTableName: "retirement_and_breeding_careers" },
    retirements: { rows: [], index: new Map(), sqlTableName: "retirements" },
    backgrounds: { rows: [], index: new Map(), sqlTableName: "backgrounds" },
    breedingCareers: { rows: [], index: new Map(), sqlTableName: "breeding_careers" },
    honors: { rows: [], index: new Map(), sqlTableName: "honors" },
    externalReferences: { rows: [], index: new Map(), sqlTableName: "external_references" },
    notes: { rows: [], index: new Map(), sqlTableName: "notes" },
    racehorseInfoBoxes: { rows: [], index: new Map(), sqlTableName: "racehorse_info_boxes" },
    racehorseInfoBoxNames: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_names" },
    racehorseInfoBoxImages: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_images" },
    racehorseProfileInformations: { rows: [], index: new Map(), sqlTableName: "racehorse_profile_informations" },
    racehorseRaceRecords: { rows: [], index: new Map(), sqlTableName: "racehorse_race_records" },
    racehorseEarnings: { rows: [], index: new Map(), sqlTableName: "racehorse_earnings" },
    racehorseMayorWins: { rows: [], index: new Map(), sqlTableName: "racehorse_mayor_wins" },
    racehorseExternals: { rows: [], index: new Map(), sqlTableName: "racehorse_externals" },
    racehorseExternalOthers: { rows: [], index: new Map(), sqlTableName: "racehorse_external_others" },
    owners: { rows: [], index: new Map(), sqlTableName: "owners" },
    trainers: { rows: [], index: new Map(), sqlTableName: "trainers" },
    racehorseInfoBox_Owners: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_owners" },
    racehorseInfoBox_Trainers: { rows: [], index: new Map(), sqlTableName: "racehorse_info_box_trainers" },
    irlTriviaEntries: { rows: [], index: new Map(), sqlTableName: "irl_trivia_entries" },
    irlPageCategories: { rows: [], index: new Map(), sqlTableName: "irl_page_categories" }
};
