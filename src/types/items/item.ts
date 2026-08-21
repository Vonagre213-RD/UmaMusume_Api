import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Item {
    icon: BasicImageType
    names: {
        en: string;
        jp: string;
    },
    description: string,
    id: number,
    cap: number
    uses: string[] | null
    howToGet: string[] | null
}
