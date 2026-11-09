import type { Rarities } from "../../types/models/game/support.js";

const raritiesByNumber: Record<number, Rarities> = {
    1: "R",
    2: "SR",
    3: "SSR"
};

export function getSupportRarity(rawRarity: number | string | undefined): Rarities {
    const rarityNumber = Number(String(rawRarity ?? "").replace(/\D/g, ""));

    return raritiesByNumber[rarityNumber] ?? "R";
}
