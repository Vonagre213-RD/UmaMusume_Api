import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Epithet {
    icon: BasicImageType;
    rank: "bronze" | "silver" | "gold"
    names: {
        en: string;
        jp: string;
    };
    conditions: string[];
}

