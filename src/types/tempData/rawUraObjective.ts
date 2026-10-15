export interface RawUraObjective {
    char_id:    number;
    obj_id:     number;
    objectives: RawObjective[];
}

export interface RawObjective {
    cond_id:             number;
    cond_type:           number;
    cond_value:          number;
    cond_value_2:        number;
    order:               number;
    race_choice:         number;
    race_choice_details: number;
    race_type:           number;
    races?:              RawRace[];
    target_type:         number;
    turn:                number;
}

export interface RawRace {
    distance:            number;
    fans_gained:         number;
    fans_needed:         number;
    grade:               number;
    group:               number;
    icon_id:             number;
    id:                  number;
    name_en:             string;
    name_jp:             string;
    name_ko:             string;
    name_tw:             string;
    terrain:             number;
    track:               number;
    url_name?:           string;
    nar?:                boolean;
    unreleased_servers?: RawUnreleasedServer[];
}

export type RawUnreleasedServer = "en";
