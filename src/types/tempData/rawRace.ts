export interface RawRace {
    banner_id:           number;
    course:              number;
    course_id:           number;
    direction:           number;
    distance:            number;
    entries:             number;
    factor?:             RawFactor;
    grade:               number;
    group:               number;
    id:                  number;
    list_ura:            string[];
    name_en:             string;
    name_jp:             string;
    name_ko:             string;
    name_tw:             string;
    race_id:             number;
    season:              number;
    terrain:             number;
    tid:                 string;
    time:                number;
    track:               number;
    url_name:            string;
    unreleased_servers?: RawUnreleasedServer[];
    alts?:               RawAlt[];
    did_not_exist?:      RawDidNotExist;
}

export interface RawAlt {
    course_id:     number;
    did_not_exist: RawDidNotExist;
    direction:     number;
    distance?:     number;
    entries?:      number;
    id:            number;
    race_id:       number;
    tid:           string;
    track:         number;
}

export type RawDidNotExist = "pre_nar" | "pre_2_5th_anni";

export interface RawFactor {
    effect_1: string;
    effect_2: RawEffect2;
}

export type RawEffect2 = "power" | "speed" | "guts" | "stamina" | "int" | "ロンシャンレース場○" | "サンタアニタパークレース場○";

export type RawUnreleasedServer = "en";
