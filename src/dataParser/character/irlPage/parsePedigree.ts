import type { Horse } from "../../../types/models/irl_page/horse.js";
import { horsesIdIndexes } from "../character.js";

export function parsePedigree(pedigree: Horse): string | null {
    return horsesIdIndexes.get(pedigree.name) ?? null
}
