export interface RawLayoutData {
    right_nav_newest: RawRightNavNewest;
}

export interface RawRightNavNewest {
    chars:    RawChar;
    supports: RawChar;
}

export interface RawChar {
    list:  RawList[];
    rerun: boolean;
}

export interface RawList {
    id:         number;
    name_en:    string;
    name_jp:    string;
    name_ko:    string;
    name_zh_tw: string;
    url_name:   string;
}
