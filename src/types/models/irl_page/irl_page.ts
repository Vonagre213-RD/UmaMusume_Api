import type { TriviaEntry } from "../uma_main_page/trivia.js";
import type { BreedingRecord } from "./breeding_record.js";
import type { Horse } from "./horse.js";
import type { HorseIrlRelationship } from "./horse_irl_relationship.js";
import type { IrlHorseQuote } from "./irl_horse_quote.js";
import type { RaceRecordEntry } from "./race_record.js";
import type { RacehorseInfobox } from "./racehorse_infobox.js";
import type { RacingCareer } from "./racing_career.js";

export type {
    BreedingRecord,
    BreedingRecordEntry,
    CompactRacingRecord
} from "./breeding_record.js";
export { createBreedingRecordPlaceholder } from "./breeding_record.js";
export type { Horse, Pedigree } from "./horse.js";
export type { IrlHorseQuote } from "./irl_horse_quote.js";
export type { Notes } from "./notes.js";
export type { RaceRecordEntry } from "./race_record.js";
export { createRaceRecordEntryPlaceHolder } from "./race_record.js";
export type {
    IrlExternalTypes,
    IrlHorseProfileInformation,
    RacehorseInfobox,
    RacehorseInfoboxImageEntry
} from "./racehorse_infobox.js";
export type {
    RacingCareer,
    RacingCareerMedia,
    RacingCareerParagraph,
    RacingCareerQuotes
} from "./racing_career.js";

export interface IrlPage {
    irlHorseQuote?: IrlHorseQuote;
    introduction?: string;
    nameOrigin?: string;
    racingCareer?: RacingCareer;
    deathAndRetirement?: string[];
    retirementAndBreedingCareer?: string[];
    retirement?: string[];
    background?: string[];
    breedingCareer?: string[];
    honors?: string[];
    relationships?: HorseIrlRelationship[];
    raceRecord?: RaceRecordEntry[];
    pedigree?: Horse;
    trivia?: TriviaEntry[];
    breedingRecord?: BreedingRecord;
    externalReferences?: string[];
    notes?: string[];
    categories?: string[];
    infobox?: RacehorseInfobox;
}
