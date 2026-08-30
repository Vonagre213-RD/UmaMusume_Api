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
    irlPages: { rows: [], index: new Map() },
    irlHorseQuotes: { rows: [], index: new Map() },
    racingCareers: { rows: [], index: new Map() },
    racingCareerParagraphs: { rows: [], index: new Map() },
    racingCareerParagraphLines: { rows: [], index: new Map() },
    racingCareerQuotes: { rows: [], index: new Map() },
    racingCareerMedia: { rows: [], index: new Map() },
    horseIrlRelationships: { rows: [], index: new Map() },
    horseRelationshipEntries: { rows: [], index: new Map() },
    raceRecordEntries: { rows: [], index: new Map() },
    raceRecordEntry_Characters: { rows: [], index: new Map() },
    horses: { rows: [], index: new Map() },
    breedingRecords: { rows: [], index: new Map() },
    breedingRecordEntries: { rows: [], index: new Map() },
    breedingRecordOwners: { rows: [], index: new Map() },
    breedingRecordTrainers: { rows: [], index: new Map() },
    breedingRecordReferences: { rows: [], index: new Map() },
    deathAndRetirements: { rows: [], index: new Map() },
    retirementAndBreedingCareers: { rows: [], index: new Map() },
    retirements: { rows: [], index: new Map() },
    backgrounds: { rows: [], index: new Map() },
    breedingCareers: { rows: [], index: new Map() },
    honors: { rows: [], index: new Map() },
    externalReferences: { rows: [], index: new Map() },
    notes: { rows: [], index: new Map() },
    racehorseInfoBoxes: { rows: [], index: new Map() },
    racehorseInfoBoxNames: { rows: [], index: new Map() },
    racehorseInfoBoxImages: { rows: [], index: new Map() },
    racehorseProfileInformations: { rows: [], index: new Map() },
    racehorseRaceRecords: { rows: [], index: new Map() },
    racehorseEarnings: { rows: [], index: new Map() },
    racehorseMayorWins: { rows: [], index: new Map() },
    racehorseExternals: { rows: [], index: new Map() },
    racehorseExternalOthers: { rows: [], index: new Map() },
    owners: { rows: [], index: new Map() },
    trainers: { rows: [], index: new Map() },
    racehorseInfoBox_Owners: { rows: [], index: new Map() },
    racehorseInfoBox_Trainers: { rows: [], index: new Map() },
    irlTriviaEntries: { rows: [], index: new Map() },
    irlPageCategories: { rows: [], index: new Map() }
};
