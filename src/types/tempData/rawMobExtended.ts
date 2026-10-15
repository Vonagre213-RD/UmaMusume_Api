export interface RawMobExtended {
    mobs:   RawMob[];
    races:  { [key: string]: RawRaceValue };
    skills: { [key: string]: RawSkill };
    songs:  { [key: string]: RawSong };
}

export interface RawMob {
    appearances: RawAppearance;
    height:      number;
    memberships: RawMembership;
    mob_id:      number;
    servers:     RawServer[];
    status:      RawStatus;
}

export interface RawAppearance {
    career_rival:     RawCareerRival[];
    daily_race:       RawRace[];
    legend_race:      RawRace[];
    main_story:       RawMainStory[];
    master_challenge: RawMasterChallenge[];
    story_live:       RawStoryLive[];
}

export interface RawCareerRival {
    char_id:          number;
    configuration:    RawConfiguration;
    race_instance_id: number;
    servers:          RawServer[];
    turn:             number;
}

export interface RawConfiguration {
    aptitudes:      number[];
    skill_ids?:     number[];
    stats:          number[];
    running_style?: number;
}

export type RawServer = "ja" | "ko" | "zh_tw" | "en";

export interface RawRace {
    configuration:    RawConfiguration;
    difficulty:       number;
    race_instance_id: number;
    roster_type?:     RawDailyRaceRosterType;
    servers:          RawServer[];
    source?:          RawSource;
}

export type RawDailyRaceRosterType = "fixed" | "candidate";

export type RawSource = "event" | "daily";

export interface RawMainStory {
    configuration:    RawConfiguration;
    gate:             number;
    race_instance_id: number;
    servers:          RawServer[];
}

export interface RawMasterChallenge {
    configuration:      RawConfiguration;
    difficulty:         number;
    event_id:           number;
    race_instance_id:   number;
    roster_type:        RawMasterChallengeRosterType;
    servers:            RawServer[];
    replacement_roles?: RawReplacementRole[];
}

export type RawReplacementRole = "entrant";

export type RawMasterChallengeRosterType = "regular" | "conditional_replacement";

export interface RawStoryLive {
    dress_color: number;
    dress_id:    number;
    music_id:    number;
    position:    number;
    servers:     RawServer[];
    set_id:      number;
}

export interface RawMembership {
    beyond_dreams:   RawBeyondDream[];
    project_larc:    RawProjectLarc[];
    standard_career: RawStandardCareer[];
    strongest_team:  RawStrongestTeam[];
    uaf:             RawUaf[];
}

export interface RawBeyondDream {
    configuration:     RawConfiguration;
    group:             number;
    race_instance_ids: number[];
    servers:           RawServer[];
}

export interface RawProjectLarc {
    configuration: RawConfiguration;
    servers:       RawServer[];
}

export interface RawStandardCareer {
    configuration: RawConfiguration;
    group:         number;
    servers:       RawServer[];
}

export interface RawStrongestTeam {
    configuration: RawConfiguration;
    servers:       RawServer[];
    team_id:       number;
}

export interface RawUaf {
    servers: RawServer[];
}

export interface RawStatus {
    en?:    RawEn;
    ja:     RawEn;
    ko?:    RawEn;
    zh_tw?: RawEn;
}

export type RawEn = "catalogue" | "special" | "definition_only";

export interface RawRaceValue {
    base_names?: RawSong;
    id:          number;
    name_en?:    string;
    name_ja:     string;
    name_ko?:    string;
    name_zh_tw?: string;
    race_id:     number;
    url_name?:   string;
}

export interface RawSong {
    name_en?:   string;
    name_ja:    string;
    name_ko:    string;
    name_zh_tw: string;
    id?:        number;
}

export interface RawSkill {
    enname:   string;
    iconid:   number;
    id:       number;
    jpname:   string;
    name_en?: string;
    name_ko:  string;
    name_tw?: string;
}
