import type { TTable } from "../../character/mainPage/tables.js";
import type { TTeam, TTeamMember, TTeamMemberStat, TTeamMemberSkill } from "../../../types/dataParser/partyDash/teams/team.js";

export interface ITeamTables {
	teams: TTable<TTeam>;
	teamMembers: TTable<TTeamMember>;
	teamMemberStats: TTable<TTeamMemberStat>;
	teamMemberSkills: TTable<TTeamMemberSkill>;
}

export const partyDashTeamTables: ITeamTables = {
	teams: { rows: [], index: new Map(), sqlTableName: "teams" },
	teamMembers: { rows: [], index: new Map(), sqlTableName: "team_members" },
	teamMemberStats: { rows: [], index: new Map(), sqlTableName: "team_member_stats" },
	teamMemberSkills: { rows: [], index: new Map(), sqlTableName: "team_member_skills" }
};