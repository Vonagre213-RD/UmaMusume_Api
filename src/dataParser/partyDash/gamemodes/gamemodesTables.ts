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
	grandPrixes: { rows: [], index: new Map() },
	gameplays: { rows: [], index: new Map() },
	successionOrders: { rows: [], index: new Map() },
	scoringSystems: { rows: [], index: new Map() },
	individualAwards: { rows: [], index: new Map() },
	mainEvents: { rows: [], index: new Map() },
	hurdles: { rows: [], index: new Map() },
	baskets: { rows: [], index: new Map() },
	gauntlet: { rows: [], index: new Map() },
	dodgeball: { rows: [], index: new Map() },
	howToPlays: { rows: [], index: new Map() },
	instructions: { rows: [], index: new Map() },
	hurdleItems: { rows: [], index: new Map() },
	hurdleStats: { rows: [], index: new Map() },
	basketFieldEffects: { rows: [], index: new Map() },
	basketBallTypes: { rows: [], index: new Map() },
	basketStats: { rows: [], index: new Map() },
	gauntletSpecialDishes: { rows: [], index: new Map() },
	gauntletStatsSections: { rows: [], index: new Map() },
	gauntletStats: { rows: [], index: new Map() },
	dodgeballBallTypes: { rows: [], index: new Map() },
	dodgeballStats: { rows: [], index: new Map() },
	cameos: { rows: [], index: new Map() },
	galleryImages: { rows: [], index: new Map() },
};
