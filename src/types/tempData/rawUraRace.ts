export interface RawUraRace {
    drops?:         number;
    fans_gain?:     number;
    fans_needed?:   number;
    half:           number;
    id:             string;
    instance?:      number;
    month:          number;
    tid:            string;
    year:           number;
    description?:   string[];
    details?:       RawDetail;
    special_race?:  boolean;
    did_not_exist?: string;
}

export interface RawDetail {
    banner_id: number;
    course:    number;
    direction: number;
    distance:  number;
    grade:     number;
    group:     number;
    name_en:   string;
    name_jp:   string;
    name_ko:   string;
    name_tw:   string;
    terrain:   number;
    track:     number;
    factor?:   RawFactor;
}

export interface RawFactor {
    effect_1: string;
    effect_2: string;
}
