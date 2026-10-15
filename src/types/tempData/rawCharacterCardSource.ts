export interface RawCharacterCardSource {
    card_id:      number;
    story_reward: RawStoryReward;
}

export interface RawStoryReward {
    act:               number;
    alternateEpisode?: boolean;
    chapter:           RawChapter;
    chapterNumber:     number;
    episode:           RawChapter;
    episodeId:         number;
    episodeNumber?:    number;
    part:              number;
    title:             RawChapter;
    distance?:         number;
    race?:             RawRace;
    raceNumber?:       number;
    surface?:          string;
    track?:            RawChapter;
}

export interface RawChapter {
    name_en?:   string;
    name_ja:    string;
    name_ko:    string;
    name_zh_tw: string;
    id?:        number;
}

export interface RawRace {
    id:         number;
    name_ja:    string;
    name_ko:    string;
    name_zh_tw: string;
    raceId:     number;
}
