export interface RawUraRaceReward {
    id:               number;
    rewards:          RawReward[];
    rewards_combined: RawRewardsCombined[];
}

export interface RawReward {
    chance: number;
    item:   number;
    num:    number;
}

export interface RawRewardsCombined {
    chance:  string;
    item:    number;
    num_max: number;
    num_min: number;
}
