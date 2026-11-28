import type { BasicImageType } from "../models/party_dash/shared_types.js";
import type { RawReward } from "../tempData/rawNickname.js";

export interface Epithet {
	id: number;
	icon: BasicImageType;
	rank: "bronze" | "silver" | "gold";
	dispOrder: number;
	names: {
		en: string;
		enGl: string | null;
		jp: string;
		ko: string | null;
		tw: string | null;
	};
	char?: number | undefined;
	scenario?: number | undefined;
	rewards?: RawReward[] | undefined;
	conditions: {
		en: string[];
		enGl: string | null;
		jp: string;
		ko: string | null;
		tw: string | null;
	};
}
