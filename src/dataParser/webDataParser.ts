import type { Character } from "../types/models/character.js";
import parseCharacter from "./character/character.js";
import { parseMainPage } from "./character/mainPage/parseMainPage.js";
import { dataIndexing } from "./dataIndexing/dataIndexing.js";
import { parseEpithets } from "./epithets/parseEpithets.js";
import { parseItems } from "./items/parseItems.js";
import { parsePartyDashMainPage } from "./partyDash/mainPage/parseMainPage.js";
import { parsePartyDash } from "./partyDash/parsePartyDash.js";
import { parseRaces } from "./races/parseRaces.js";
import { parseScenarios } from "./scenarios/parseScenarios.js";
import { parseSkills } from "./skills/parseSkills.js";
import { parseSupports } from "./supports/parseSupports.js";

export function webDataParser(): void {
    dataIndexing();
    parseCharacter();
    parsePartyDash();
    parseSupports();
    parseItems();
    parseRaces();
    parseScenarios();
    parseEpithets();
    parseSkills();
}
