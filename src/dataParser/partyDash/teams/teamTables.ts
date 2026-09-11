import type { TTeam, TTeamMember, TTeamMemberSkill, TTeamMemberStat } from "../../../types/dataParser/partyDash/teams/team.js";
import type { TTable, TTablesContainer } from "../../character/mainPage/tables.js";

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
		teams: { rows: [], index: new Map(), sqlTableName: "teams", order: 0 },
		teamMembers: { rows: [], index: new Map(), sqlTableName: "team_members", order: 1 },
		teamMemberStats: { rows: [], index: new Map(), sqlTableName: "team_member_stats", order: 2 },
		teamMemberSkills: { rows: [], index: new Map(), sqlTableName: "team_member_skills", order: 2 }
	}
};
