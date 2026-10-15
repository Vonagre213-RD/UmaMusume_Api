export interface RawCharacterProfile {
    char_id: number;
    en:      RawEn;
    ja:      RawEn;
    ko:      RawEn;
    zh_tw:   RawEn;
}

export interface RawEn {
    class?:      RawClass;
    dorm?:       RawDorm;
    ears?:       string;
    family?:     string;
    secrets:     RawSecret[];
    self_intro?: string;
    shoes?:      string;
    strong?:     string;
    tagline?:    string;
    tail?:       string;
    weak?:       string;
    weight?:     string;
}

export type RawClass = "Junior Division" | "Senior Division" | "???" | "中等部" | "高等部" | "？？？" | "중등부" | "고등부" | "國中部" | "高中部";

export type RawDorm = "Ritto Dormitory" | "Lives alone" | "Miho Dormitory" | "栗東寮" | "一人暮らし" | "美浦寮" | "릿토 생활관" | "자취" | "미호 생활관" | "栗東宿舍" | "獨居" | "美浦宿舍";

export interface RawSecret {
    id:   number;
    text: string;
}
