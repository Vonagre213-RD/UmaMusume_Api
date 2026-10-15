import * as fs from "node:fs/promises";
import type { RawCharacterCard } from "../../types/tempData/rawCharacterCard.js";
import type { RawSkill } from "../../types/tempData/rawSkill.js";
import type { RawSupportCard } from "../../types/tempData/rawSupportCard.js";
import { PATHS } from "../../variables/globals.js";
//to-do: load al the skills and then put them in a centralized object, since i'm going to use all of them anyways, it will make the indexation at the start, making code less dirty
export default async function loadSkillsJsons() {
    const skills: RawSkill[] = JSON.parse(await fs.readFile(`${PATHS.databasePaths.tempData}/skills.json`, "utf-8"));
    const characterCards: RawCharacterCard[] = JSON.parse(await fs.readFile(`${PATHS.databasePaths.tempData}/character-cards.json`, "utf-8"));
    const supportCards: RawSupportCard[] = JSON.parse(await fs.readFile(`${PATHS.databasePaths.tempData}/support-cards.json`, "utf-8"));
    //    const scenarios: RawS[] = JSON.parse(await fs.readFile(`${PATHS.databasePaths.tempData}/support-cards.json`, "utf-8"));

    return { skills, characterCards, supportCards };
}
