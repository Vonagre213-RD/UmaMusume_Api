export interface RawCareerRivalDash {
    char_id: number;
    races:   RawRace[];
}

export interface RawRace {
    names:            RawRaceName;
    race_id:          number;
    race_instance_id: number;
    race_program_id:  number;
    rivals:           RawRival[];
    turn:             number;
    url_name?:        string;
}

export interface RawRaceName {
    name_en?:     string;
    name_ja:      string;
    name_ko:      string;
    name_zh_tw?:  string;
    name_en_old?: string;
}

export interface RawRival {
    id:           number;
    npc_id:       number;
    servers:      RawServer[];
    type:         RawType;
    condition?:   RawCondition;
    frame_order?: number;
    names?:       RawRivalName;
}

export interface RawCondition {
    flag_id: number;
    type:    number;
}

export interface RawRivalName {
    name_ja: RawNameJa;
    name_ko: RawNameKo;
}

export type RawNameJa = "ルーラーシップ" | "ローズキングダム";

export type RawNameKo = "룰러쉽" | "로즈 킹덤";

export type RawServer = "ja" | "ko" | "zh_tw" | "en";

export type RawType = "character" | "mob";
