import * as fs from "node:fs";
import type { DatabaseSync } from "node:sqlite";
import type { TTeamMember } from "../../types/dataParser/partyDash/teams/team.js";
import type { ICharacterTables } from "../../variables/dataParserTables/character/characterTables.js";
import { PATHS } from "../../variables/globals.js";

export function updateCharactersData(database: DatabaseSync): void {
    const charactersPath = `${PATHS.parsedPaths.characters}/characters.json`;
    if (!fs.existsSync(charactersPath)) {
        return;
    }

    const characters: ICharacterTables = JSON.parse(fs.readFileSync(charactersPath, "utf8"));

    for (const character of characters.tables.characters.rows) {
        const query = `SELECT * FROM team_members where name = ?`;

        const partyDashCharacter = database.prepare(query).get(character.name) as TTeamMember;

        if (!partyDashCharacter) {
            continue;
        }
        database.prepare(`UPDATE characters set partyDashCharacterId = ? where id = ?`).run(partyDashCharacter.id, character.id);
    }
}

