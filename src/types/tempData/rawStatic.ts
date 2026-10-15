export interface RawStaticCharacterProfileTranslation {
	char_id: number;
	en: unknown;
	ko: unknown;
	zh_tw: unknown;
	untranslated: boolean;
}

export interface RawStaticCharacterRlDetail {
	char_id: number;
	jbis_slug: string;
	nk_slug: string;
	offspring: number;
	siblings: number;
	pedigree: unknown;
	race_history: unknown[];
}

export interface RawStaticCommonCharEvent {
	id: number;
	ja: string;
	en: string;
	ko: string;
	zh_tw: string;
}

export interface RawStaticCommonOtherEvent {
	id: number;
	ja: string;
	en: string;
	ko: string;
	zh_tw: string;
}

export interface RawStaticEvoString {
	card_id: number;
	skills: unknown;
}

export interface RawStaticScenarioFactor {
	id: number;
	str: string;
	order: number;
	did_not_exist: string;
	factors: unknown[];
}

export interface RawStaticScenario {
	id: number;
	str: string;
	order: number;
	url_name: string;
	did_not_exist: string;
	factors: unknown[];
}

export interface RawStaticSkillCondition {
	name: string;
	desc: string;
	example: string;
	example_meaning: string;
	note: string;
	values: string;
}

export interface RawStaticSkillConditionValue {
	op: string[];
	val: (string | number)[];
}

export type RawStaticSkillConditionValues = Record<string, RawStaticSkillConditionValue>;

export type RawStaticSkillEffectValue = Record<string, number[]>;
