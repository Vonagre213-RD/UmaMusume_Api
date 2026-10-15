export interface RawFactor {
    blue:     RawBlue[];
    other:    RawBlue[];
    pink:     RawBlue[];
    race:     RawBlue[];
    scenario: RawBlue[];
    skill:    RawBlue[];
}

export interface RawBlue {
    effects:           RawEffect[];
    id:                string;
    name_en?:          string;
    name_en_gl?:       string;
    name_ja:           string;
    name_ko?:          string;
    name_zh_tw?:       string;
    tid:               string;
    type:              number;
    missing_rarities?: number[];
    race_id?:          string;
}

export interface RawEffect {
    type:    number;
    value_1: number[];
    value_2: number[];
}
