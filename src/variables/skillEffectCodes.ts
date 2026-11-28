export const SKILL_EFFECT_VALUE_DIVISOR = 10000;

export const SKILL_EFFECT_TYPE_NAMES = new Map<number, string>([
	[1, "Speed"],
	[2, "Stamina"],
	[3, "Power"],
	[4, "Guts"],
	[5, "Wit"],
	[6, "Change Strategy"],
	[8, "Field of View"],
	[9, "Stamina Recovery"],
	[10, "Improve Start Reaction Time"],
	[13, "Rush Time"],
	[14, "Add Start Delay"],
	[21, "Current Speed"],
	[22, "Current Speed"],
	[27, "Target Speed"],
	[28, "Lane Movement Speed"],
	[29, "Increased Rush Chance"],
	[31, "Acceleration"],
	[32, "All Stats Up"],
	[35, "Change Lane"],
	[37, "Use Random Rare Skills"],
	[38, "Debuff Immunity"],
	[41, "Unknown Effect"],
	[42, "Unknown Effect"],
	[48, "Zenkai Spurt Acceleration"],
	[49, "Reactivate Unique Skill"],
	[50, "Unknown Effect"],
	[501, "Carnival Point Gain"],
	[502, "All Stats Increased During Carnival"],
	[503, "Mood Maxed During Carnival"]
]);

export const SKILL_EFFECT_NEGATIVE_TYPE_NAMES = new Map<number, string>([
	[9, "Stamina Drain"],
	[29, "Decreased Rush Chance"],
	[32, "All Stats Down"]
]);

// key: "{target}|{target_details}"
export const SKILL_EFFECT_TARGET_NAMES = new Map<string, string>([
	["2|0", "Unknown"],
	["4|18", "All enemies within the field of view"],
	["7|5", "Unknown"],
	["9|1", "Closest girl ahead of you"],
	["9|2", "Unknown"],
	["9|3", "Unknown"],
	["9|5", "Five closest girls ahead of you"],
	["9|18", "All enemy girls ahead of you"],
	["10|1", "Closest girl behind you"],
	["10|2", "Unknown"],
	["10|3", "Unknown"],
	["10|5", "Five closest girls behind you"],
	["10|18", "All enemy girls behind you"],
	["11|0", "All teammates and you"],
	["18|1", "All enemy Front Runners"],
	["18|2", "All enemy Pace Chasers"],
	["18|3", "All enemy Late Surgers"],
	["18|4", "All enemy End Closers"],
	["19|10", "Rushing enemies ahead of you"],
	["20|10", "Rushing enemies behind you"],
	["21|1", "Rushing enemy Front Runners"],
	["21|2", "Rushing enemy Pace Chasers"],
	["21|3", "Rushing enemy Late Surgers"],
	["21|4", "Rushing enemy End Closers"],
	["22|1002", "Silence Suzuka"],
	["23|1", "Girl who triggered this skill"],
	["24|0", "Unknown"]
]);

export function getStartReactionTimeEffectName(enDescription: string, jpDescription: string): string {
	if (/worsen/i.test(enDescription) || /出遅れる時間.{0,10}増える/.test(jpDescription)) {
		return "Worsen Start Reaction Time";
	}

	return SKILL_EFFECT_TYPE_NAMES.get(10)!;
}
