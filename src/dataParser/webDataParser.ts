import * as fs from "node:fs";
import chalk from "chalk";
import { PATHS } from "../variables/globals.js";
import { basicImagesTable } from "./basicImages.js";
import parseCharacter from "./character/character.js";
import { dataIndexing } from "./dataIndexing/dataIndexing.js";
import { parseEpithets } from "./epithets/parseEpithets.js";
import { parseItems } from "./items/parseItems.js";
import { parsePartyDash } from "./partyDash/parsePartyDash.js";
import { parseRaces } from "./races/parseRaces.js";
import { parseScenarios } from "./scenarios/parseScenarios.js";
import { parseSkills } from "./skills/parseSkills.js";
import { parseSupports } from "./supports/parseSupports.js";
import { parseTrainees } from "./trainee/parseTrainees.js";

export function webDataParser(): void {
    console.log(chalk.cyan("[Start] Parsing data..."));

    console.log(chalk.cyan("[Indexing] Data indexing..."));
    dataIndexing();

    console.log(chalk.cyan("[Characters] Parsing characters..."));
    parseCharacter();

    console.log(chalk.cyan("[Party Dash] Parsing party dash..."));
    parsePartyDash();

    console.log(chalk.cyan("[Supports] Parsing supports..."));
    parseSupports();

    console.log(chalk.cyan("[Items] Parsing items..."));
    parseItems();

    console.log(chalk.cyan("[Races] Parsing races..."));
    parseRaces();

    console.log(chalk.cyan("[Scenarios] Parsing scenarios..."));
    parseScenarios();

    console.log(chalk.cyan("[Epithets] Parsing epithets..."));
    parseEpithets();

    console.log(chalk.cyan("[Skills] Parsing skills..."));
    parseSkills();

    console.log(chalk.cyan("[Trainees] Parsing trainees..."));
    parseTrainees();

    console.log(chalk.cyan("[Images] Parsing images..."));
    fs.writeFileSync(`${PATHS.parsedPaths.basicImages}/basicImages.json`, JSON.stringify(basicImagesTable, null, 2));

    console.log(chalk.green("[Done] Parsing data complete."));
}
