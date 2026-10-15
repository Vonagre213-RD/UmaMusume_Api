export interface RawSupportCardSource {
    story_event_ids?: number[];
    support_id:       number;
    distribution?:    RawDistribution;
    shop_exchanges?:  RawShopExchange[];
    main_story?:      RawMainStory;
}

export interface RawDistribution {
    name_en?:           string;
    name_ja:            string;
    name_ko?:           string;
    name_zh_tw?:        string;
    login_bonus_ids?:   number[];
    mission_event_ids?: number[];
    source_url?:        string;
}

export interface RawMainStory {
    act:           number;
    chapter:       RawChapter;
    chapterNumber: number;
    episode:       RawChapter;
    episodeId:     number;
    episodeNumber: number;
    part:          number;
    title:         RawChapter;
}

export interface RawChapter {
    name_en?:   string;
    name_ja:    string;
    name_ko:    string;
    name_zh_tw: string;
}

export interface RawShopExchange {
    currency_id:        number;
    exchange_id:        number;
    name_en?:           string;
    name_ja:            RawNameJa;
    name_ko?:           RawNameKo;
    name_zh_tw?:        RawNameZhTw;
    price?:             number;
    purchase_limit?:    number;
    shop_id:            number;
    prices?:            number[];
    unlock_episode_id?: number;
    servers?:           RawServer[];
}

export type RawNameJa = "フレンドPt交換" | "トレーナーメダル交換";

export type RawNameKo = "친구 Pt 교환" | "트레이너 메달 교환";

export type RawNameZhTw = "好友Pt兌換" | "訓練員獎章兌換";

export type RawServer = "ja" | "ko" | "zh_tw";
