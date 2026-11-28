import type { RawNickname } from "../types/tempData/rawNickname.js";
import { type ConditionTypes, type SanitizedCondition, traslateText } from "./traslateText.js";

export function parseConditions(epithet: RawNickname) {
	return {
		jp: epithet.desc_jp.split(/(?<=し)、/),
		en: [...epithet.desc_en].map((epithet) => parseEnglishConditions(epithet))
	};
}

function parseEnglishConditions(conditionString: string): string {
	const sanitizedParams: SanitizedCondition[] = (conditionString.match(/\[\[.*?\]\]/g) ?? []).map((condition) => {
		const cleanedParam = condition.replaceAll(/\[|\]/g, "");
		const separatedData = cleanedParam.split("|");

		return {
			type: separatedData[0]! as ConditionTypes,
			valueId: separatedData[0] === "medal" ? Array.from(separatedData[2]!.split(","), Number) : [Number(separatedData[1])],
			extra: separatedData[0] === "medal" ? separatedData[1]! : (separatedData[2] ?? null),
			originalString: condition
		};
	});

	const filledParams = sanitizedParams.map((sanitizedCondition) => ({
		originalString: sanitizedCondition.originalString,
		text: traslateText(sanitizedCondition)
	}));

	let traslatedConditions = conditionString;
	filledParams.forEach((param) => {
		traslatedConditions = traslatedConditions.replaceAll(param.originalString, param.text);
	});

	return traslatedConditions;
	//didn't noticed the en_gl undefined meant that they weren't in global at all, but I was too far with this so I had to finish, they will stay as helper functions for people to copy
}
