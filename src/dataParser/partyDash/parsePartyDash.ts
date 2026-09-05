import { parsePartyDashMainPage } from "./mainPage/parseMainPage.js";
import { parsePartyDashStories } from "./stories/parseStories.js";
import { parsePartyDashTeams } from "./teams/parseTeams.js";
import * as fs from "fs";
import { PATHS } from "../../variables/globals.js";
import type { PrologueStory, Story } from "../../types/models/party_dash/story.js";
import type { Team } from "../../types/models/party_dash/team.js";
import type { Gamemodes, SlapdashGrandPrix } from "../../types/models/party_dash/gamemodes.js";
import { parseGrandPrix } from "./gamemodes/parseGrandPrix.js";
import { partyDashMainPageTables } from "./mainPage/mainPageTables.js";
import { storyTables } from "./stories/storyTables.js";
import { partyDashTeamTables } from "./teams/teamTables.js";
import { gamemodesTables } from "./gamemodes/gamemodesTables.js";
import { basicImages } from "../basicImages.js";

export function parsePartyDash(): void {
    const mainPage = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.partyDash}/mainPage.json`, "utf-8"));
    const stories: (Story | PrologueStory)[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.partyDash}/stories.json`, "utf-8"));
    const teams: Team[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.partyDash}/teams.json`, "utf-8"));
    const slapdashGrandPrix: Gamemodes = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.partyDash}/gamemodes.json`, "utf-8"));

    parsePartyDashMainPage(mainPage);
    parsePartyDashStories(stories);
    parsePartyDashTeams(teams);
    parseGrandPrix(slapdashGrandPrix.slapDashGrandPrix!);

    fs.writeFileSync(`${PATHS.parsedPaths.partyDash}/mainPage.json`, JSON.stringify(partyDashMainPageTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.partyDash}/stories.json`, JSON.stringify(storyTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.partyDash}/teams.json`, JSON.stringify(partyDashTeamTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.partyDash}/gamemodes.json`, JSON.stringify(gamemodesTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.imagesTable}/imagesTable.json`, JSON.stringify(basicImages, null, 2));
}
