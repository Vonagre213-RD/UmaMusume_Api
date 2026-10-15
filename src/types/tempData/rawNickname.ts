export interface RawNickname {
    desc_en:     string[] | string;
    desc_en_gl?: string;
    desc_jp:     string;
    desc_ko?:    string;
    desc_zh_tw?: string;
    disp_order:  number;
    id:          number;
    name_en:     string;
    name_en_gl?: string;
    name_jp:     string;
    name_ko?:    string;
    name_zh_tw?: string;
    rank:        number;
    char?:       number;
    scenario?:   number;
    rewards?:    RawReward[];
}

export interface RawReward {
    d: number;
    t: RawT;
    v: string;
}

export type RawT = "sk" | "rs";
