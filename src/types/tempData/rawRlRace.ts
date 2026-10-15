export interface RawRlRace {
    date:            Date;
    details:         RawDetail;
    gid?:            number;
    participants:    RawParticipant[];
    winner?:         number[] | number | null;
    nk_slug?:        string;
    grade_override?: RawGradeOverride;
    jbis_slug?:      string;
    class?:          RawClass;
}

export type RawClass = "1勝クラス" | "3勝クラス" | "2勝クラス" | "500万下" | "1000万下" | "1600万下" | "900万下" | "400万下" | "1500万下" | "1400万下" | "800万下" | "300万下";

export interface RawDetail {
    distance: number;
    grade:    number;
    group:    number;
    name_en?: string;
    name_jp?: string;
    name_ko?: string;
    name_tw?: string;
    terrain:  number;
    track:    number;
}

export type RawGradeOverride = "Jpn2" | "Jpn1" | "Jpn3" | "L";

export interface RawParticipant {
    char_id: number;
    result:  RawResultEnum | number;
}

export type RawResultEnum = "dnf" | "dns" | "excluded" | "disqualified";
