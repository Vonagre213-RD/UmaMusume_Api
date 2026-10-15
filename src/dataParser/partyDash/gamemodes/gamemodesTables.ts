import type {
    TBlazingBaskets,
    TBlazingBasketsBallType,
    TBlazingBasketsFieldEffect,
    TBlazingBasketsStat,
    TDodgeballDemolition,
    TDodgeballDemolitionBallType,
    TDodgeballDemolitionStat,
    TGourmetGauntlet,
    TGourmetGauntletSpecialDish,
    TGourmetGauntletStat,
    TGourmetGauntletStatsSection,
    THowToPlaySection,
    THurtlingHurdles,
    THurtlingHurdlesItem,
    THurtlingHurdlesStat,
    TInstruction,
    TMainEventCameo,
    TMainEventGallery,
    TMainEventGalleryImage,
    TMainEvents,
    TSlapdashGrandPrix,
    TSlapdashGrandPrixGameplay,
    TSlapdashGrandPrixIndividualAward,
    TSlapdashGrandPrixScoringSystem,
    TSlapdashGrandPrixSuccessionOrder
} from "../../../types/dataParser/partyDash/gamemodes/gamemodes.js";
import type { TTable, TTablesContainer } from "../../character/mainPage/tables.js";

export type GamemodeTableType = TTablesContainer & {
    tables: {
        grandPrixes: TTable<TSlapdashGrandPrix>;
        gameplays: TTable<TSlapdashGrandPrixGameplay>;
        successionOrders: TTable<TSlapdashGrandPrixSuccessionOrder>;
        scoringSystems: TTable<TSlapdashGrandPrixScoringSystem>;
        individualAwards: TTable<TSlapdashGrandPrixIndividualAward>;
        mainEvents: TTable<TMainEvents>;
        hurdles: TTable<THurtlingHurdles>;
        baskets: TTable<TBlazingBaskets>;
        gauntlet: TTable<TGourmetGauntlet>;
        dodgeball: TTable<TDodgeballDemolition>;
        howToPlays: TTable<THowToPlaySection>;
        instructions: TTable<TInstruction>;
        hurdleItems: TTable<THurtlingHurdlesItem>;
        hurdleStats: TTable<THurtlingHurdlesStat>;
        basketFieldEffects: TTable<TBlazingBasketsFieldEffect>;
        basketBallTypes: TTable<TBlazingBasketsBallType>;
        basketStats: TTable<TBlazingBasketsStat>;
        gauntletSpecialDishes: TTable<TGourmetGauntletSpecialDish>;
        gauntletStatsSections: TTable<TGourmetGauntletStatsSection>;
        gauntletStats: TTable<TGourmetGauntletStat>;
        dodgeballBallTypes: TTable<TDodgeballDemolitionBallType>;
        dodgeballStats: TTable<TDodgeballDemolitionStat>;
        galleries: TTable<TMainEventGallery>;
        cameos: TTable<TMainEventCameo>;
        galleryImages: TTable<TMainEventGalleryImage>;
    };
};

export const gamemodesTables: GamemodeTableType = {
    sectionName: "partyDash",
    tables: {
        grandPrixes: { rows: [], index: new Map(), sqlTableName: "grand_prixes", order: 1 },
        gameplays: { rows: [], index: new Map(), sqlTableName: "gameplays", order: 0 },
        successionOrders: { rows: [], index: new Map(), sqlTableName: "succession_orders", order: 1 },
        scoringSystems: { rows: [], index: new Map(), sqlTableName: "scoring_systems", order: 1 },
        individualAwards: { rows: [], index: new Map(), sqlTableName: "individual_awards", order: 1 },
        mainEvents: { rows: [], index: new Map(), sqlTableName: "main_events", order: 0 },
        hurdles: { rows: [], index: new Map(), sqlTableName: "hurdles", order: 1 },
        baskets: { rows: [], index: new Map(), sqlTableName: "baskets", order: 1 },
        gauntlet: { rows: [], index: new Map(), sqlTableName: "gauntlet", order: 1 },
        dodgeball: { rows: [], index: new Map(), sqlTableName: "dodgeball", order: 1 },
        howToPlays: { rows: [], index: new Map(), sqlTableName: "how_to_plays", order: 0 },
        instructions: { rows: [], index: new Map(), sqlTableName: "instructions", order: 1 },
        hurdleItems: { rows: [], index: new Map(), sqlTableName: "hurdle_items", order: 2 },
        hurdleStats: { rows: [], index: new Map(), sqlTableName: "hurdle_stats", order: 2 },
        basketFieldEffects: { rows: [], index: new Map(), sqlTableName: "basket_field_effects", order: 2 },
        basketBallTypes: { rows: [], index: new Map(), sqlTableName: "basket_ball_types", order: 2 },
        basketStats: { rows: [], index: new Map(), sqlTableName: "basket_stats", order: 2 },
        gauntletSpecialDishes: { rows: [], index: new Map(), sqlTableName: "gauntlet_special_dishes", order: 2 },
        gauntletStatsSections: { rows: [], index: new Map(), sqlTableName: "gauntlet_stats_sections", order: 2 },
        gauntletStats: { rows: [], index: new Map(), sqlTableName: "gauntlet_stats", order: 3 },
        dodgeballBallTypes: { rows: [], index: new Map(), sqlTableName: "dodgeball_ball_types", order: 2 },
        dodgeballStats: { rows: [], index: new Map(), sqlTableName: "dodgeball_stats", order: 2 },
        cameos: { rows: [], index: new Map(), sqlTableName: "cameos", order: 2 },
        galleries: { rows: [], index: new Map(), sqlTableName: "galleries", order: 0 },
        galleryImages: { rows: [], index: new Map(), sqlTableName: "gallery_images", order: 2 }
    }
};
