export interface RawItem {
    desc:        string;
    desc_en_gl?: string;
    desc_jp?:    string;
    desc_ko?:    string;
    desc_tw?:    string;
    id:          number;
    limit:       number;
    name_en:     string;
    name_en_gl?: string;
    name_jp:     string;
    name_ko?:    string;
    name_tw?:    string;
    obtain?:     string[] | null;
    type:        number;
    uses:        string[] | null;
    inactive?:   boolean;
}
