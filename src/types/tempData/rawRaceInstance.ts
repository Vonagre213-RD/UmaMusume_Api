export interface RawRaceInstance {
    description?:   string[];
    details:        RawDetail;
    half:           number;
    id:             string;
    month:          number;
    special_race?:  boolean;
    tid:            string;
    year:           number;
    drops?:         number;
    fans_gain?:     number;
    fans_needed?:   number;
    instance?:      number;
    did_not_exist?: string;
}

export interface RawDetail {
    banner_id:           number;
    course:              number;
    direction:           number;
    distance:            number;
    grade:               number;
    group:               number;
    name_en:             string;
    name_ja:             string;
    name_ko:             string;
    name_zh_tw:          string;
    terrain:             number;
    track:               number;
    course_id?:          number;
    entries?:            number;
    id?:                 number;
    list_ura?:           string[];
    race_id?:            number;
    season?:             number;
    tid?:                string;
    time?:               number;
    url_name?:           string;
    factor?:             RawFactor;
    did_not_exist?:      RawDidNotExist;
    unreleased_servers?: string[];
    alts?:               RawAlt[];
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

export type RawEffect2 = "guts" | "power" | "stamina" | "speed" | "int" | "wisdom";
