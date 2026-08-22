import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Race {
    icon: BasicImageType;
    names: {
        en: string;
        jp: string;
    };
    year: string;
    turn: string;
    surface: string;
    track: string;
    type: string;
    distance: number | "varies";
    gradeImage: BasicImageType;
    grade: string;
    direction: "left" | "right"
}
