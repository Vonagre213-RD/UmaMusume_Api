import * as fs from "node:fs";
import type { Gamemodes } from "../../types/models/party_dash/gamemodes.js";
import type { PrologueStory, Story } from "../../types/models/party_dash/story.js";
import type { Team } from "../../types/models/party_dash/team.js";
import { PATHS } from "../../variables/globals.js";
import { basicImagesTable } from "../basicImages.js";
import { gamemodesTables } from "../../variables/dataParserTables/partyDash/gamemodesTables.js";
import { parseGrandPrix } from "./gamemodes/parseGrandPrix.js";
import { partyDashMainPageTables } from "../../variables/dataParserTables/partyDash/mainPageTables.js";
import { parsePartyDashMainPage } from "./mainPage/parseMainPage.js";
import { parsePartyDashStories } from "./stories/parseStories.js";
import { storyTables } from "../../variables/dataParserTables/partyDash/storyTables.js";
import { parsePartyDashTeams } from "./teams/parseTeams.js";
import { partyDashTeamTables } from "../../variables/dataParserTables/partyDash/teamTables.js";
import { insertToTable } from "../helpers/insertToTable.js";
import type { TPartyDash } from "../../types/dataParser/partyDash/mainPage/mainPage.js";

export function parsePartyDash(): void {
    if (
        !fs.existsSync(`${PATHS.webScrapper.partyDash}/mainPage.json`) ||
        !fs.existsSync(`${PATHS.webScrapper.partyDash}/stories.json`) ||
        !fs.existsSync(`${PATHS.webScrapper.partyDash}/teams.json`) ||
        !fs.existsSync(`${PATHS.webScrapper.partyDash}/gamemodes.json`)
    ) {
        return;
    }

    const mainPage = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.partyDash}/mainPage.json`, "utf-8"));
    const stories: (Story | PrologueStory)[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.partyDash}/stories.json`, "utf-8"));
    const teams: Team[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.partyDash}/teams.json`, "utf-8"));
    const slapdashGrandPrix: Gamemodes = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.partyDash}/gamemodes.json`, "utf-8"));

    const partyDashId = `party_dash-${partyDashMainPageTables.tables.partyDashes.rows.length}`;
    const mainPageId = parsePartyDashMainPage(mainPage, partyDashId);
    const prologueStoryId = parsePartyDashStories(stories, partyDashId);
    parsePartyDashTeams(teams, partyDashId);
    if (slapdashGrandPrix.slapDashGrandPrix) {
        parseGrandPrix(slapdashGrandPrix.slapDashGrandPrix, partyDashId);
    }

    const parsedPartyDash: TPartyDash = {
        id: partyDashId,
        mainPageId,
        prologueStoryId
    };
    insertToTable(partyDashMainPageTables.tables.partyDashes, parsedPartyDash.id, parsedPartyDash);

    fs.writeFileSync(`${PATHS.parsedPaths.partyDash}/mainPage.json`, JSON.stringify(partyDashMainPageTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.partyDash}/stories.json`, JSON.stringify(storyTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.partyDash}/teams.json`, JSON.stringify(partyDashTeamTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.partyDash}/gamemodes.json`, JSON.stringify(gamemodesTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.basicImages}/basicImages.json`, JSON.stringify(basicImagesTable, null, 2));
}
