import { parseMainPage } from "./mainPage/parseMainPage.js";
import * as fs from "fs";
import { PATHS } from "../../variables/globals.js";
import { FRANCHISE_MEDIA } from "../../variables/configuration_data.js";
import type { Character } from "../../types/models/character.js";
import type { FranchiseMedia } from "../../types/misc_types.js";
import { mainPageTables } from "./mainPage/mainPageTables.js";
import { parseGallery } from "./galleryPage/parseGallery.js";
import { basicImages } from "../basicImages.js";
import { parseIrlPage } from "./irlPage/parseIrlPage.js";
import { irlPageTables } from "./irlPage/irlPageTables.js";
import { galleryPageTables } from "./galleryPage/galleryPageTables.js";
import { dataIndexing } from "../dataIndexing/dataIndexing.js";

export const savedFranchisesData: {
    franchise: FranchiseMedia;
    characters: Character[];
}[] = [];

export default function parseCharacter() {
    for (const media of FRANCHISE_MEDIA) {
        const rawCharactersData = fs.readFileSync(`${PATHS.webScrapper.umasData}/${media}.json`, "utf8");

        const characters = JSON.parse(rawCharactersData);

        savedFranchisesData.push({ franchise: media, characters });
    }


    for (const franchise of savedFranchisesData) {
        for (const character of franchise.characters) {
            parseMainPage(character);
            parseGallery(character);
            parseIrlPage(character);
        }
    }

    fs.writeFileSync(`${PATHS.parsedPaths.characters}/mainPage.json`, JSON.stringify(mainPageTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.imagesTable}/imagesTable.json`, JSON.stringify(basicImages, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.characters}/galleryPage.json`, JSON.stringify(galleryPageTables, null, 2));
    fs.writeFileSync(`${PATHS.parsedPaths.characters}/irlPage.json`, JSON.stringify(irlPageTables, null, 2));
}
