import type { TTeamMember, TTeamMemberSkill, TTeamMemberStat } from "../../../types/dataParser/partyDash/teams/team.js";
import type { PartyDashCharacter } from "../../../types/models/party_dash/character.js";
import { partyDashCharactersIdIndexes } from "../../dataIndexing/dataIndexing.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashTeamTables } from "../../../variables/dataParserTables/partyDash/teamTables.js";

export function parseTeamMembers(members: PartyDashCharacter[]): void {
	const teamId = `party_dash_team-${partyDashTeamTables.tables.teams.rows.length}`;

	for (const member of members) {
		const parsedMember: TTeamMember = {
			id: partyDashCharactersIdIndexes.get(member.name)!,
			teamId,
			name: member.name,
			characterSpriteImageId: InsertImage(null, member.characterSprite.name, member.characterSprite.path, member.characterSprite.url),
			biography: member.biography
		};

		insertToTable(partyDashTeamTables.tables.teamMembers, parsedMember.id, parsedMember);

		for (const stat of member.stats) {
			const parsedStat: TTeamMemberStat = {
				id: `team_member_stat-${partyDashTeamTables.tables.teamMemberStats.rows.length}`,
				teamMemberId: parsedMember.id,
				name: stat.name,
				rank: stat.rank,
				statImageId: InsertImage(null, stat.statImage.name, stat.statImage.path, stat.statImage.url)
			};

			insertToTable(partyDashTeamTables.tables.teamMemberStats, parsedStat.id, parsedStat);
		}

		for (const skill of member.skills) {
			const parsedSkill: TTeamMemberSkill = {
				id: `team_member_skill-${partyDashTeamTables.tables.teamMemberSkills.rows.length}`,
				teamMemberId: parsedMember.id,
				mainEvent: skill.mainEvent,
				name: skill.name,
				type: skill.type ?? null,
				description: skill.description,
				skillIconId: InsertImage(null, skill.skillIcon.name, skill.skillIcon.path, skill.skillIcon.url)
			};

			insertToTable(partyDashTeamTables.tables.teamMemberSkills, parsedSkill.id, parsedSkill);
		}
	}
}
