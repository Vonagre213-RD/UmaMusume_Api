import type { BasicImageType } from "../party_dash/shared_types.js";
import type { RawDomImgData } from "../../../scraper/helpers/get_image.js";

export type SkillTableEntry = {
    icon: BasicImageType[];
    type: string;
    effectWhenActivated: string;
};

export type SkillTableEntryRawExtractedData = {
    icon: RawDomImgData[];
    type: string;
    effectWhenActivated: string;
};

export interface SkillTypeSection {
    title: string;
    tables: SkillTableEntry[][];
    description: string | null;
}

export interface SkillsPage {
    introduction: string;
    howToObtain: string;
    skillTypes: SkillTypeSection[];
}
