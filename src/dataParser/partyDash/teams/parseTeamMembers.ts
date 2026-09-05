import type { TTeamMember, TTeamMemberStat, TTeamMemberSkill } from "../../../types/dataParser/partyDash/teams/team.js";
import type { PartyDashCharacter } from "../../../types/models/party_dash/character.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashTeamTables } from "./teamTables.js";

export function parseTeamMembers(members: PartyDashCharacter[]): void {
    const teamId = `party_dash_team-${partyDashTeamTables.teams.rows.length}`;

    for (const member of members) {
        const parsedMember: TTeamMember = {
            id: `team_member-${partyDashTeamTables.teamMembers.rows.length}`,
            teamId,
            characterSpriteImageId: InsertImage(null, member.characterSprite.name, member.characterSprite.path, member.characterSprite.url),
            biography: member.biography
        };

        insertToTable(partyDashTeamTables.teamMembers, parsedMember.id, parsedMember);

        for (const stat of member.stats) {
            const parsedStat: TTeamMemberStat = {
                id: `team_member_stat-${partyDashTeamTables.teamMemberStats.rows.length}`,
                teamMemberId: parsedMember.id,
                name: stat.name,
                rank: stat.rank,
                statImageId: InsertImage(null, stat.statImage.name, stat.statImage.path, stat.statImage.url)
            };

            insertToTable(partyDashTeamTables.teamMemberStats, parsedStat.id, parsedStat);
        }

        for (const skill of member.skills) {
            const parsedSkill: TTeamMemberSkill = {
                id: `team_member_skill-${partyDashTeamTables.teamMemberSkills.rows.length}`,
                teamMemberId: parsedMember.id,
                mainEvent: skill.mainEvent,
                name: skill.name,
                type: skill.type ?? null,
                description: skill.description,
                skillIconId: InsertImage(null, skill.skillIcon.name, skill.skillIcon.path, skill.skillIcon.url)
            };

            insertToTable(partyDashTeamTables.teamMemberSkills, parsedSkill.id, parsedSkill);
        }
    }
}

