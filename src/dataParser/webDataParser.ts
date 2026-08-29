import type { Character } from "../types/models/character.js";
import parseCharacter from "./character/character.js";
import { parseMainPage } from "./character/mainPage/parseMainPage.js";

export function webDataParser(): void {
    parseCharacter();
}
