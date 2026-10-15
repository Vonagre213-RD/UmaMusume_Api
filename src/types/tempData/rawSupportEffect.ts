export interface RawSupportEffect {
    calc?:        string;
    desc_en?:     string;
    desc_en_eon?: string;
    desc_ja?:     string;
    desc_ko?:     string;
    desc_tw?:     string;
    id:           number;
    name_en?:     string;
    name_en_eon?: string;
    name_ja:      string;
    name_ko:      string;
    name_tw:      string;
    symbol?:      RawSymbol;
    inactive?:    boolean;
    _note?:       string;
    no_value?:    boolean;
}

export type RawSymbol = "percent" | "none" | "level";
