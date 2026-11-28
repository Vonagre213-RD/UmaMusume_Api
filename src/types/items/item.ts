import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Item {
    icon: BasicImageType;
    names: {
        enName: string;
        enGlName: string | null;
        jpName: string;
        koName: string | null;
        twName: string | null;
    };
    description: {
        enDescription: string;
        enGlDescription: string | null;
        jpDescription: string | null;
        koDescription: string | null;
        twDescription: string | null;
    };
    id: number;
    type: number;
    cap: number;
    uses: string[] | null;
    howToGet: string[] | null;
    inactive: boolean;
}
