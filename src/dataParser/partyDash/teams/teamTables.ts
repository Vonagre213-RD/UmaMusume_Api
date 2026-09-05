import type { TTable } from "../../character/mainPage/tables.js";
import type { TTeam, TTeamMember, TTeamMemberStat, TTeamMemberSkill } from "../../../types/dataParser/partyDash/teams/team.js";

export interface ITeamTables {
	teams: TTable<TTeam>;
	teamMembers: TTable<TTeamMember>;
	teamMemberStats: TTable<TTeamMemberStat>;
	teamMemberSkills: TTable<TTeamMemberSkill>;
}

export const partyDashTeamTables: ITeamTables = {
	teams: { rows: [], index: new Map() },
	teamMembers: { rows: [], index: new Map() },
	teamMemberStats: { rows: [], index: new Map() },
	teamMemberSkills: { rows: [], index: new Map() }
};