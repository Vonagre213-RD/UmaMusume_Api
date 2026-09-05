import type { Character } from "../types/models/character.js";
import parseCharacter from "./character/character.js";
import { parseMainPage } from "./character/mainPage/parseMainPage.js";
import { parsePartyDashMainPage } from "./partyDash/mainPage/parseMainPage.js";
import { parsePartyDash } from "./partyDash/parsePartyDash.js";

export function webDataParser(): void {
    parseCharacter();
    parsePartyDash()
    
}
