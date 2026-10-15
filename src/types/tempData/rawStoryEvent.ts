export interface RawStoryEvent {
    banners:            number[];
    bingo:              RawBingo[];
    bonusCharacters:    RawBonusCharacter[];
    bonusSupportCards:  RawBonusSupportCard[];
    endDate:            number;
    event_id:           number;
    pointRewards:       RawPointReward[];
    startDate:          number;
    storyEventEn:       RawStoryEventEn;
    storyEventOriginal: string;
}

export interface RawBingo {
    canLoop:        number;
    lineRewards:    RawLineReward[];
    linesToReset:   number;
    pityNumber:     number;
    sheetNumber:    number;
    usesItemId:     number;
    usesItemNumber: number;
}

export interface RawLineReward {
    itemId:     number;
    itemNumber: number;
}

export interface RawBonusCharacter {
    bonus:   number[];
    cardId:  number;
    charaId: number;
}

export interface RawBonusSupportCard {
    bonus:         number[];
    charaId:       number;
    rarity:        number | null;
    supportCardId: number;
}

export interface RawPointReward {
    itemId:     number;
    itemNumber: number;
    points:     number;
}

export type RawStoryEventEn = {}
