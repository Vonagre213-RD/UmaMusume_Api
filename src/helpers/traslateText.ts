import { gameTemporalData } from "../variables/gameTemporalData.js";

export type ConditionTypes = "race" | "character" | "nickname" | "skill" | "medal";

export interface SanitizedCondition {
	type: ConditionTypes;
	valueId: number[];
	extra: string | null;
	originalString: string;
}

const RACE_YEAR: Record<number, "Junior" | "Classic" | "Senior"> = {
	1: "Junior",
	2: "Classic",
	3: "Senior"
};

export function traslateText(condition: SanitizedCondition) {
	switch (condition.type) {
		case "race": {
			const rawData = gameTemporalData.races;
			const raceName = rawData.find((race) => race.id === condition.valueId[0])?.name_en ?? "";
			const year = condition.extra !== null ? `(${RACE_YEAR[Number(condition.extra)]} Year)` : "";
			return `${raceName}${year}`;
		}
		case "character": {
			const rawData = gameTemporalData.characters;
			return rawData.find((character) => character.char_id === condition.valueId[0])?.name_en ?? "";
		}
		case "nickname": {
			const rawData = gameTemporalData.nicknames;
			const nickname = rawData.find((entry) => entry.id === condition.valueId[0]);
			return nickname?.name_en_gl ?? nickname?.name_en ?? "";
		}
		case "skill": {
			const rawData = gameTemporalData.skills;
			return rawData.find((skill) => skill.id === condition.valueId[0])?.name_en ?? "";
		}
		case "medal": {
			const rawData = gameTemporalData.races;
			const raceNames = condition.valueId.map((id) => rawData.find((race) => race.id === id)?.name_en ?? "");
			return `${condition.extra ?? ""} (${raceNames.join(", ")})`;
		}
	}
}
