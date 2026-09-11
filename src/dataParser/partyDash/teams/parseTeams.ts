import type { TTeam } from "../../../types/dataParser/partyDash/teams/team.js";
import type { Team } from "../../../types/models/party_dash/team.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { parseTeamMembers } from "./parseTeamMembers.js";
import { partyDashTeamTables } from "./teamTables.js";

export function parsePartyDashTeams(teams: Team[]): void {
	for (const team of teams) {
		//looks like fnaf crying child
		const TTeam: TTeam = {
			id: `party_dash_team-${partyDashTeamTables.tables.teams.rows.length}`,
			name: team.name,
			teamStory: team.teamStory,
			description: team.description
		};

		if (team.members) {
			parseTeamMembers(team.members);
		}

		insertToTable(partyDashTeamTables.tables.teams, TTeam.id, TTeam);
	}
}
