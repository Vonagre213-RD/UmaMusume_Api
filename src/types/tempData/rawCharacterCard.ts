export interface RawCharacterCardEvoSkill {
    new?: number;
    old?: number;
    [key: string]: any;
}

export interface RawCharacterCard {
    card_id?: number;
    char_id?: number;
    tid?: string;
    costume?: number;
    name_en?: string;
    name_jp?: string;
    name_ko?: string;
    name_tw?: string;
    title?: string;
    title_jp?: string;
    title_ko?: string;
    title_tw?: string;
    title_en_gl?: string;
    url_name?: string;
    obtained?: string;
    rarity?: number;
    version?: number;
    release?: string;
    release_en?: string;
    release_ko?: string;
    release_zh_tw?: string;
    aptitude?: string[];
    base_stats?: number[];
    two_star_stats?: number[];
    three_star_stats?: number[];
    four_star_stats?: number[];
    five_star_stats?: number[];
    skills_awakening?: number[];
    skills_awakening_en?: number[];
    skills_awakening_ko?: number[];
    skills_awakening_zh_tw?: number[];
    skills_event?: Array<number | string>;
    skills_innate?: number[];
    skills_unique?: number[];
    skills_evo?: RawCharacterCardEvoSkill[];
    stat_bonus?: number[];
    talent_group?: number;
    [key: string]: any;
}
