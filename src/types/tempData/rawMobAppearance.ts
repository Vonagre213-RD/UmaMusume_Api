export interface RawMobAppearance {
    career?:        string;
    distance?:      RawDistanceEnum | number;
    key:            string;
    kind:           RawKind;
    regions:        RawRegion;
    scenario?:      number;
    surface?:       RawSurface;
    years?:         number[];
    owner?:         number;
    race?:          RawRace;
    turn?:          number;
    act?:           number;
    chapter?:       RawChapter;
    chapterNumber?: number;
    episode?:       RawChapter;
    episodeId?:     number;
    part?:          number;
    raceNumber?:    number;
    title?:         RawChapter;
    track?:         RawChapter;
    difficulty?:    number;
    group?:         number;
    ambiguous?:     boolean;
    card?:          number;
    event?:         number;
}

export interface RawChapter {
    name_en?:   string;
    name_ja:    string;
    name_ko:    string;
    name_zh_tw: string;
    id?:        number;
}

export type RawDistanceEnum = "short" | "mile" | "medium" | "long";

export type RawKind = "career" | "career_rival" | "main_story" | "daily" | "daily_legend" | "legend" | "masters";

export interface RawRace {
    id:          number;
    name_en?:    string;
    name_ja:     string;
    name_ko?:    string;
    name_zh_tw?: string;
    raceId:      number;
}

export interface RawRegion {
    en?:    RawEn;
    ja:     RawJa;
    ko?:    RawJa;
    zh_tw?: RawJa;
}

export interface RawEn {
    mobs:  number[];
    start: number;
    end?:  number;
}

export interface RawJa {
    mobs:           number[];
    start:          number;
    end?:           number;
    archive?:       number;
    availableFrom?: number;
    ambiguous?:     boolean;
}

export type RawSurface = "turf" | "dirt";
