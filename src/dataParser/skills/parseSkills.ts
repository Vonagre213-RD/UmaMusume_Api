import * as fs from "node:fs";
import type { Skill } from "../../types/models/skills/skill.js";
import { PATHS } from "../../variables/globals.js";
import { parseSkill } from "./parseSkill.js";
import { skillTables } from "./skillTables.js";

export function parseSkills(): void {
	const skills: Skill[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.skills}/skills.json`, "utf-8"));

	for (const skill of skills) {
		parseSkill(skill);
	}

	fs.writeFileSync(`${PATHS.parsedPaths.skills}/skills.json`, JSON.stringify(skillTables, null, 2));
}
