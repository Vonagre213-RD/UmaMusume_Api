import type { InfoboxImageEntry } from "../uma_main_page/infobox.js"
import type { RelationshipEntry } from "../uma_main_page/relationship.js"
import type { TriviaEntry } from "../uma_main_page/trivia.js"
import type { BasicMediaData } from "../basic_media_data.js"
import type { HorseIrlRelationship } from "../../../scraper/irl_page/scrape_horse_relationships.js"

import type { RacehorseInfoboxImageEntry, IrlExternalTypes, IrlHorseProfileInformation, RacehorseInfobox } from "./racehorse_infobox.js"
import type { RacingCareerMedia, RacingCareerQuotes, RacingCareerParagraph, RacingCareer } from "./racing_career.js"
import type { RaceRecordEntry } from "./race_record.js"
import { createRaceRecordEntryPlaceHolder } from "./race_record.js"
import type { Horse, Pedigree } from "./horse.js"
import type { CompactRacingRecord, BreedingRecordEntry, BreedingRecord } from "./breeding_record.js"
import { createBreedingRecordPlaceholder } from "./breeding_record.js"
import type { IrlHorseQuote } from "./irl_horse_quote.js"
import type { Notes } from "./notes.js"

export type { RacehorseInfoboxImageEntry, IrlExternalTypes, IrlHorseProfileInformation, RacehorseInfobox } from "./racehorse_infobox.js"
export type { RacingCareerMedia, RacingCareerQuotes, RacingCareerParagraph, RacingCareer } from "./racing_career.js"
export type { RaceRecordEntry } from "./race_record.js"
export { createRaceRecordEntryPlaceHolder } from "./race_record.js"
export type { Horse, Pedigree } from "./horse.js"
export type { CompactRacingRecord, BreedingRecordEntry, BreedingRecord } from "./breeding_record.js"
export { createBreedingRecordPlaceholder } from "./breeding_record.js"
export type { IrlHorseQuote } from "./irl_horse_quote.js"
export type { Notes } from "./notes.js"


export interface IrlPage {
    irlHorseQuote?: IrlHorseQuote;
    introduction?: string;
    nameOrigin?: string;
    racingCareer?: RacingCareer;
    deathAndRetirement?: string[];
    retirementAndBreedingCareer?:string[];
    retirement?: string[]
    background?: string[];
    breedingCareer?: string[];
    honors?: string[];
    relationships?: HorseIrlRelationship[];
    raceRecord?: RaceRecordEntry[];
    pedigree?: Horse;
    trivia?: TriviaEntry[]
    breedingRecord?: BreedingRecord
    externalReferences?: string[];
    notes?: string[];
    categories?: string[];
    infobox?: RacehorseInfobox
}
