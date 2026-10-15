export interface RawCharacter {
    active?:         boolean;
    active_en?:      boolean;
    active_ko?:      boolean;
    active_zh_tw?:   boolean;
    birth_day:       number;
    birth_month:     number;
    birth_year?:     number;
    char_id:         number;
    en_name:         string;
    height:          number;
    jp_name:         string;
    name_ko?:        string;
    name_tw?:        string;
    playable?:       boolean;
    playable_en?:    boolean;
    playable_ko?:    boolean;
    playable_zh_tw?: boolean;
    race?:           boolean | RawRaceEnum;
    rl:              RawRl;
    sex:             number;
    three_sizes?:    RawThreeSize;
    tid:             string;
    url_name:        string;
    va_en?:          string;
    va_ja:           string;
    va_ko?:          string;
    va_link?:        string;
    va_zh_tw?:       string;
    jp_name_real?:   string;
}

export type RawRaceEnum = "uma" | "unknown" | "human";

export interface RawRl {
    active?:         string;
    country?:        RawCountry;
    death?:          Date | null;
    earnings?:       number;
    races?:          number;
    record?:         string;
    wins?:           number;
    earnings_other?: Array<Array<number | string>>;
}

export type RawCountry = "jp" | "us" | "ie" | "ca";

export interface RawThreeSize {
    b: number;
    h: number;
    w: number;
}
