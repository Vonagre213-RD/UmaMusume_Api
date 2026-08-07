import { type Horse } from "../../types/models/irl_page/irl_page.js"
import { REGEX } from "../../variables/globals.js";

export function findHorse(horse: Horse, name: string): boolean {
    if (!horse) return false;

    if (horse.name === name) {
        return true;
    }

    if (horse.sire && findHorse(horse.sire, name)) {
        return true;
    }

    if (horse.dam && findHorse(horse.dam, name)) {
        return true;
    }

    return false;
}

export function addHorseParent(
    baseHorse: Horse,
    name: string,
    horseData: Horse,
    parentGender: string
): boolean {
    if (!baseHorse) return false;

    if (baseHorse.name === name) {
        baseHorse[parentGender] = horseData;
        return true;
    }

    if (baseHorse.sire && addHorseParent(baseHorse.sire, name, horseData, parentGender)) {
        return true;
    }

    if (baseHorse.dam && addHorseParent(baseHorse.dam, name, horseData, parentGender)) {
        return true;
    }

    return false;
}

export function createHorse(name: string, country: string, family: string | null): Horse {
    return {
        name: name,
        country: country.replace(REGEX.selectEmptyParentheses, ""),
        family: family,
        sire: null,
        dam: null,
    };
}
