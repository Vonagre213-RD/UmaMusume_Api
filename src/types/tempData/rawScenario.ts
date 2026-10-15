export interface RawScenario {
    bg_color:                   string;
    hard_caps:                  number[];
    id:                         number;
    name_en?:                   string;
    name_en_full?:              string;
    name_en_old:                string;
    name_ja:                    string;
    name_ko?:                   string;
    name_zh_tw?:                string;
    order:                      number;
    scenario_linked_characters: RawScenarioLinkedCharacter[];
    special_program:            number;
    start_en?:                  number;
    start_ja:                   number;
    start_ko?:                  number;
    start_zh_tw?:               number;
    stats:                      number[];
    url_name:                   string;
}

export interface RawScenarioLinkedCharacter {
    char_id:     number;
    id:          number;
    name_en:     string;
    name_ja:     string;
    name_ko:     string;
    name_zh_tw?: string;
    url_name:    string;
}
