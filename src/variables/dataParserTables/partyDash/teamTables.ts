import type { TTeam, TTeamMember, TTeamMemberSkill, TTeamMemberStat } from "../../../types/dataParser/partyDash/teams/team.js";
import type { TTable, TTablesContainer } from "../tableTypes.js";

export interface ITeamTables extends TTablesContainer {
	tables: {
		teams: TTable<TTeam>;
		teamMembers: TTable<TTeamMember>;
		teamMemberStats: TTable<TTeamMemberStat>;
		teamMemberSkills: TTable<TTeamMemberSkill>;
	};
}

export const partyDashTeamTables: ITeamTables = {
	sectionName: "partyDash",
	tables: {
		teams: { rows: [], index: new Map(), sqlTableName: "teams", order: 1 },
		teamMembers: { rows: [], index: new Map(), sqlTableName: "team_members", order: 2 },
		teamMemberStats: { rows: [], index: new Map(), sqlTableName: "team_member_stats", order: 3 },
		teamMemberSkills: { rows: [], index: new Map(), sqlTableName: "team_member_skills", order: 3 }
	}
};

