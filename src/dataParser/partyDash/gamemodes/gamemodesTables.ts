import type { TTable } from "../../character/mainPage/tables.js";
import type {
	TSlapdashGrandPrix,
	TSlapdashGrandPrixGameplay,
	TSlapdashGrandPrixSuccessionOrder,
	TSlapdashGrandPrixScoringSystem,
	TSlapdashGrandPrixIndividualAward,
	TMainEvents,
	THurtlingHurdles,
	TBlazingBaskets,
	TGourmetGauntlet,
	TDodgeballDemolition,
	THowToPlaySection,
	TInstruction,
	THurtlingHurdlesItem,
	THurtlingHurdlesStat,
	TBlazingBasketsFieldEffect,
	TBlazingBasketsBallType,
	TBlazingBasketsStat,
	TGourmetGauntletSpecialDish,
	TGourmetGauntletStatsSection,
	TGourmetGauntletStat,
	TDodgeballDemolitionBallType,
	TDodgeballDemolitionStat,
	TMainEventCameo,
	TMainEventGalleryImage,
} from "../../../types/dataParser/partyDash/gamemodes/gamemodes.js";

export type GamemodeTableType = {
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
	cameos: TTable<TMainEventCameo>;
	galleryImages: TTable<TMainEventGalleryImage>;
};

export const gamemodesTables: GamemodeTableType = {
	grandPrixes: { rows: [], index: new Map(), sqlTableName: "grand_prixes" },
	gameplays: { rows: [], index: new Map(), sqlTableName: "gameplays" },
	successionOrders: { rows: [], index: new Map(), sqlTableName: "succession_orders" },
	scoringSystems: { rows: [], index: new Map(), sqlTableName: "scoring_systems" },
	individualAwards: { rows: [], index: new Map(), sqlTableName: "individual_awards" },
	mainEvents: { rows: [], index: new Map(), sqlTableName: "main_events" },
	hurdles: { rows: [], index: new Map(), sqlTableName: "hurdles" },
	baskets: { rows: [], index: new Map(), sqlTableName: "baskets" },
	gauntlet: { rows: [], index: new Map(), sqlTableName: "gauntlet" },
	dodgeball: { rows: [], index: new Map(), sqlTableName: "dodgeball" },
	howToPlays: { rows: [], index: new Map(), sqlTableName: "how_to_plays" },
	instructions: { rows: [], index: new Map(), sqlTableName: "instructions" },
	hurdleItems: { rows: [], index: new Map(), sqlTableName: "hurdle_items" },
	hurdleStats: { rows: [], index: new Map(), sqlTableName: "hurdle_stats" },
	basketFieldEffects: { rows: [], index: new Map(), sqlTableName: "basket_field_effects" },
	basketBallTypes: { rows: [], index: new Map(), sqlTableName: "basket_ball_types" },
	basketStats: { rows: [], index: new Map(), sqlTableName: "basket_stats" },
	gauntletSpecialDishes: { rows: [], index: new Map(), sqlTableName: "gauntlet_special_dishes" },
	gauntletStatsSections: { rows: [], index: new Map(), sqlTableName: "gauntlet_stats_sections" },
	gauntletStats: { rows: [], index: new Map(), sqlTableName: "gauntlet_stats" },
	dodgeballBallTypes: { rows: [], index: new Map(), sqlTableName: "dodgeball_ball_types" },
	dodgeballStats: { rows: [], index: new Map(), sqlTableName: "dodgeball_stats" },
	cameos: { rows: [], index: new Map(), sqlTableName: "cameos" },
	galleryImages: { rows: [], index: new Map(), sqlTableName: "gallery_images" },
};
