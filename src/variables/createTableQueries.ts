import { basicImagesQueries, basicImagesQueriesIndexes } from "./createTableQueries/basicImagesQueries.js";
import { characterQueries, characterQueriesIndexes } from "./createTableQueries/character/characterQueries.js";
import { galleryPageQueries, galleryPageQueriesIndexes } from "./createTableQueries/character/galleryPageQueries.js";
import { irlPageQueries, irlPageQueriesIndexes } from "./createTableQueries/character/irlPageQueries.js";
import { characterMainPageQueries, characterMainPageQueriesIndexes } from "./createTableQueries/character/mainPageQueries.js";
import { epithetsQueries, epithetsQueriesIndexes } from "./createTableQueries/epithetsQueries.js";
import { itemsQueries, itemsQueriesIndexes } from "./createTableQueries/itemsQueries.js";
import { gamemodesQueries, gamemodesQueriesIndexes } from "./createTableQueries/partyDash/gamemodesQueries.js";
import { partyDashMainPageQueries, partyDashMainPageQueriesIndexes } from "./createTableQueries/partyDash/mainPageQueries.js";
import { storyQueries, storyQueriesIndexes } from "./createTableQueries/partyDash/storyQueries.js";
import { teamQueries, teamQueriesIndexes } from "./createTableQueries/partyDash/teamQueries.js";
import { racesQueries, racesQueriesIndexes } from "./createTableQueries/racesQueries.js";
import { scenariosQueries, scenariosQueriesIndexes } from "./createTableQueries/scenariosQueries.js";
import { skillsQueries, skillsQueriesIndexes } from "./createTableQueries/skillsQueries.js";
import { supportsQueries, supportsQueriesIndexes } from "./createTableQueries/supportsQueries.js";
import { traineeQueries, traineeQueriesIndexes } from "./createTableQueries/traineeQueries.js";

export const createTableQueries: string[] = [
    ...basicImagesQueries,
    ...characterQueries,
    ...galleryPageQueries,
    ...irlPageQueries,
    ...characterMainPageQueries,
    ...epithetsQueries,
    ...itemsQueries,
    ...gamemodesQueries,
    ...partyDashMainPageQueries,
    ...storyQueries,
    ...teamQueries,
    ...racesQueries,
    ...scenariosQueries,
    ...skillsQueries,
    ...supportsQueries,
    ...traineeQueries
];

export const createIndexQueries: string[] = [
    ...basicImagesQueriesIndexes,
    ...characterQueriesIndexes,
    ...galleryPageQueriesIndexes,
    ...irlPageQueriesIndexes,
    ...characterMainPageQueriesIndexes,
    ...epithetsQueriesIndexes,
    ...itemsQueriesIndexes,
    ...gamemodesQueriesIndexes,
    ...partyDashMainPageQueriesIndexes,
    ...storyQueriesIndexes,
    ...teamQueriesIndexes,
    ...racesQueriesIndexes,
    ...scenariosQueriesIndexes,
    ...skillsQueriesIndexes,
    ...supportsQueriesIndexes,
    ...traineeQueriesIndexes
];
