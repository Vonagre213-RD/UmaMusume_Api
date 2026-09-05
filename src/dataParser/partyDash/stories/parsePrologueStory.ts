import type { TStory } from "../../../types/dataParser/partyDash/stories/story.js";
import type { PrologueStory } from "../../../types/models/party_dash/story.js";
import { parseStoryTranscript } from "./parseStoryTranscript.js";
import { parseStoryTranscriptLines } from "./parseStoryTranscriptLines.js";
import { parsePrologueCharacters } from "./parsePrologueCharacters.js";
import { parsePrologueCategories } from "./parsePrologueCategories.js";

export function parsePrologueStory(prologue: PrologueStory): void {
    parseStoryTranscript([{ title: "prologue", chapter: 0, transcript: prologue.transcript }]);
    parseStoryTranscriptLines(prologue.lines);
    parsePrologueCharacters(prologue.characters);
    parsePrologueCategories(prologue.categories);
}
