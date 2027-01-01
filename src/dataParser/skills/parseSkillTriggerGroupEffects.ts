import type { TSkillSpecialScaling, TSkillSpecialScalingTableRow, TSkillTriggerGroupEffect } from "../../types/dataParser/skills/skills.js";
import type { SpecialScaling, TriggerGroup } from "../../types/models/skills/skill.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { skillTables } from "../../variables/dataParserTables/skills/skillTables.js";

function parseSpecialScaling(effectId: string, specialScaling: SpecialScaling): string {
	const row: TSkillSpecialScaling = {
		id: `skill_special_scaling-${skillTables.tables.skillSpecialScalings.rows.length}`,
		effectId,
		baseValue: specialScaling.baseValue,
		description: specialScaling.descripttion
	};

	for (const tableRow of specialScaling.scalingValues) {
		const tableRowRow: TSkillSpecialScalingTableRow = {
			id: `skill_special_scaling_table_row-${skillTables.tables.skillSpecialScalingTableRows.rows.length}`,
			specialScalingId: row.id,
			multiplier: tableRow.multiplier,
			stat: tableRow.stat,
			total: tableRow.total
		};

		insertToTable(skillTables.tables.skillSpecialScalingTableRows, tableRowRow.id, tableRowRow);
	}

	return insertToTable(skillTables.tables.skillSpecialScalings, row.id, row);
}

export function parseSkillTriggerGroupEffects(triggerGroup: TriggerGroup): void {
	for (const effect of triggerGroup.effects) {
		const effectId = `skill_trigger_group_effect-${skillTables.tables.skillTriggerGroupEffects.rows.length}`;
		const specialScalingId = effect.specialScaling ? parseSpecialScaling(effectId, effect.specialScaling) : null;

		const row: TSkillTriggerGroupEffect = {
			id: effectId,
			triggerGroupId: `skill_trigger_group-${skillTables.tables.skillTriggerGroups.rows.length}`,
			effectName: effect.name,
			amount: effect.amount,
			target: effect.target,
			targetDetails: effect.targetDetails,
			specialScalingId
		};

		insertToTable(skillTables.tables.skillTriggerGroupEffects, row.id, row);
	}
}
