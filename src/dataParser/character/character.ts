import * as fs from "node:fs";
import type { TCharacter } from "../../types/dataParser/character/character.js";
import type { FranchiseMedia } from "../../types/misc_types.js";
import type { Character } from "../../types/models/character.js";
import { FRANCHISE_MEDIA } from "../../variables/configuration_data.js";
import { PATHS } from "../../variables/globals.js";
import { basicImagesTable } from "../basicImages.js";
import { charactersIdReference } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { characterTables } from "../../variables/dataParserTables/character/characterTables.js";
import { galleryPageTables } from "../../variables/dataParserTables/character/galleryPageTables.js";
import { parseGallery } from "./galleryPage/parseGallery.js";
import { irlPageTables } from "../../variables/dataParserTables/character/irlPageTables.js";
import { parseIrlPage } from "./irlPage/parseIrlPage.js";
import { mainPageTables } from "../../variables/dataParserTables/character/mainPageTables.js";
import { parseMainPage } from "./mainPage/parseMainPage.js";

export const savedFranchisesData: {
    franchise: FranchiseMedia;
    characters: Character[];
}[] = [];

export default function parseCharacter() {
    for (const media of FRANCHISE_MEDIA) {
        const dataPath = `${PATHS.webScrapper.umasData}/${media}.json`;
        if (!fs.existsSync(dataPath)) {
            continue;
        }
        const rawCharactersData = fs.readFileSync(dataPath, "utf8");

        const characters = JSON.parse(rawCharactersData);

        savedFranchisesData.push({ franchise: media, characters });
    }

    for (const franchise of savedFranchisesData) {
        for (const character of franchise.characters) {
            const characterId = charactersIdReference.get(character.name) ?? `character-${characterTables.tables.characters.rows.length}`;

            const parsedCharacter: TCharacter = {
                id: characterId,
                name: character.name,
                franchise: franchise.franchise,
                mainPageId: parseMainPage(character) ?? null,
                galleryPageId: parseGallery(character) ?? null,
                irlPageId: parseIrlPage(character, characterId) ?? null,
                partyDashCharacterId: null
            };

            insertToTable(characterTables.tables.characters, characterId, parsedCharacter);
        }
    }

    fs.writeFileSync(`${PATHS.parsedPaths.characters}/mainPage.json`, JSON.stringify(mainPageTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.basicImages}/basicImages.json`, JSON.stringify(basicImagesTable, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.characters}/galleryPage.json`, JSON.stringify(galleryPageTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.characters}/irlPage.json`, JSON.stringify(irlPageTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.characters}/characters.json`, JSON.stringify(characterTables, null, 2));
}
